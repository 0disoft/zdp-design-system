import assert from 'node:assert/strict';
import { spawn } from 'node:child_process';
import { once } from 'node:events';
import { createHash } from 'node:crypto';
import { readFile, writeFile } from 'node:fs/promises';
import { join, relative } from 'node:path';
import { npmCommand } from './npm-command';

const starters = [
  { template: 'public-site', manager: 'npm' },
  { template: 'web-tool', manager: 'bun' }
] as const;

async function run(executable: string, args: readonly string[], cwd: string): Promise<void> {
  const child = spawn(executable, args, {
    cwd,
    stdio: 'inherit',
    windowsHide: true,
    env: { ...process.env, ASTRO_TELEMETRY_DISABLED: '1' }
  });
  const [status] = await once(child, 'close');
  assert.equal(status, 0, `Failed in ${cwd}: ${executable} ${args.join(' ')}`);
}

export async function checkReleaseStarters(
  repository: string, workspace: string, tarball: string, releaseManifest: string
): Promise<void> {
  const release = JSON.parse(await readFile(releaseManifest, 'utf8'));
  const integrity = `sha512-${createHash('sha512').update(await readFile(tarball)).digest('base64')}`;
  assert.equal(integrity, release.integrity, 'The consumer tarball must match the release manifest.');

  for (const { template, manager } of starters) {
    const name = `release-${template}`;
    const consumer = join(workspace, name);
    await run('node', ['scripts/create-project.mjs', '--template', template, '--name', name, '--dir', consumer], repository);

    const dependency = `file:${relative(consumer, tarball).replaceAll('\\', '/')}`;
    const runPackage = async (args: string[]) => {
      const command = manager === 'npm' ? npmCommand(args) : { executable: 'bun', args };
      await run(command.executable, command.args, consumer);
    };

    const manifestPath = join(consumer, 'package.json');
    const manifest = JSON.parse(await readFile(manifestPath, 'utf8'));
    assert.ok(manifest.dependencies?.[release.package], `${template} must declare the design system dependency.`);
    manifest.dependencies[release.package] = dependency;
    await writeFile(manifestPath, `${JSON.stringify(manifest, null, 2)}\n`);
    await runPackage(['install']);
    const installed = JSON.parse(await readFile(join(consumer, 'node_modules', release.package, 'package.json'), 'utf8'));
    assert.equal(installed.version, release.version, `${template} installed the wrong version.`);
    assert.equal(installed.gitHead, release.gitHead, `${template} did not install the release artifact.`);

    // Both production build scripts already run their framework's type checks.
    await runPackage(['run', 'build']);
    await runPackage(['run', 'browser:check']);
    console.log(`${template} passed with ${release.package}@${release.version} (${manager}).`);
  }
}
