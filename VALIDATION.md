# VALIDATION.md

이 문서는 `zdp-design-system` 변경 후 확인할 기준을 모은다. 관련 package scripts와 저장소 명령을 직접 실행한다.

## Direct Validation Commands

| Change scope | Check |
| --- | --- |
| tokens, CSS, components, stories, preview, fixtures, package readiness | `bun run check` |
| browser accessibility semantics, responsive geometry, forced colors, and keyboard focus order | `bun run browser:check` |
| WebKit Menu, nested Menu/Popover, Dialog/Sheet, and Combobox focus and keyboard behavior | `node node_modules/playwright-core/cli.js install webkit` once, then `bun run browser:webkit:check` (also in the existing browser CI job) |
| Release artifact in generated Astro and SvelteKit starters | `bun run package:build`, then `bun run release:starters:check -- <path-to-zdp-web-starters>` |
| shared field/action geometry, indicator source and inset, nested light/dark themes, LTR/RTL, form/Combobox behavior, viewport flip/shift, long lists, resize and scroll anchoring | `bun run browser:controls:check` |
| field focus rings at clipping boundaries, four painted edges, light/dark themes, LTR/RTL, desktop/mobile, and Windows forced colors | `bun run browser:field-focus:check` |
| Menu browser keyboard, dismissal, focus, viewport flip/shift, transformed/paint clipping ancestors, logical alignment, long menus, resize, and scroll anchoring | `bun run browser:menu:check` |
| Popover browser dismissal/opt-out, focus, viewport flip/shift, transformed/paint clipping ancestors, LTR/RTL placement×align, long content, resize, scroll anchoring, open shadow root, iframe, Tab/Shift+Tab, IME Escape (panel-outside 포함), and nested Menu+Popover top-only dismiss regression | `bun run browser:popover:check` |
| Astro consumer tarball install, build, static CSS and split-pane controller, and Menu/Popover/Combobox hydration with viewport positioning | `bun run consumer:astro:check` |
| packed tarball declaration resolution for every component subpath and the root and helper subpaths under TypeScript 5 and 6 with `bundler` and `NodeNext` | `bun run types:consumer:check` (the same pass already runs inside `bun run fixtures:check`) |
| high-risk component geometry and theme rendering | GitHub Actions advisory gate backed by `scripts/check-visual-regressions.mjs` |
| Storybook static build or bundle evidence | `bun run storybook:build` |
| npm package contents or release readiness | `npm.cmd pack --dry-run --json` |
| repository architecture contract | `bun src/cli.ts validate --architecture ../../docs/zdp-architecture --repository ../../client-surfaces/zdp-design-system` (cwd: `projects/zdp-platforms/architecture-tools/zdp-architecture-linter`) |
| architecture catalog or linter rule changes | `bun run validate:architecture` (cwd: `projects/zdp-platforms/architecture-tools/zdp-architecture-linter`) |
| docs-router-only changes outside packaged `docs/**` | `docs_validate_fast` |

`zdp_design_system_install_frozen` is needed only when dependencies are missing or package metadata changes require dependency installation. Publish dry-run and public publish intents remain gated by explicit release approval and network access.

Package-size enforcement is a CI guard that runs after package verification has already built `dist`. `scripts/check-package-size.ts` packs that exact working-tree surface, enforces `.github/package-size-budget.json`, and emits Markdown plus JSON evidence. It first compares with the published package at the same version and falls back to the latest published version. Registry or baseline failure never disables the absolute limits unless `baseline.required` is explicitly enabled.

## Release Artifact In Web Starters

Before tagging a release, run `release:starters:check` with a trusted local checkout of
`zdp-web-starters`, Node.js 24, npm, Bun compatible with the starter lockfile (verified with 1.4.5), and Chrome. The check uses the same artifact
builder as npm publishing. It generates both starter apps in a temporary directory,
installs that tarball through npm for Astro and Bun for SvelteKit, then runs their
production builds (including type checks) and browser smoke tests. The starter
checkout keeps its original manifests and lockfiles. This preflight needs the private
starter checkout. The design system's standard CI jobs need only this repository.

## Source Of Truth Checks

Runtime Storybook accessibility checks run every story in desktop/mobile and
light/dark scenarios, including the long-label form story and label overflow
checks. Automated axe results do not replace manual assistive-technology review.

- Service boundary: `service.yaml`
- Package metadata: `package.json`
- Public package surface manifest: `scripts/public-surface.ts`
- Generated public surface: `src/lib/index.ts`, the `package.json` `exports` field, and `docs/PUBLIC_SURFACE.md`; `bun run surface:check` rejects drift
- Token source: `tokens/zdp.tokens.json`
- Web token CSS: `src/styles/tokens.css`
- Package build/check scripts: `scripts/build-package.ts`, `scripts/check-package.ts`, `scripts/check-publish-readiness.ts`
- Package type build: `svelte.config.js` (`vitePreprocess({ script: true })`), `tsconfig.package.json`, `@sveltejs/package` 3; `scripts/build-package.ts` compiles `src/lib` inside the atomic staging tree and rejects raw `.ts` output, requiring `index.js`/`index.d.ts`, per-component `.svelte.d.ts`, and `.js` plus `.d.ts` for every public helper module.
- Package declaration export contract: `scripts/package-exports.ts` requires typed export maps to place `types` first and point at a generated `.d.ts`.
- Package-size budget and reporting: `.github/package-size-budget.json`, `scripts/check-package-size.ts`, `scripts/package-size/**`, `.github/workflows/design-system.yml`
- Atomic package-build regression: `scripts/check-package-build.ts` verifies rollback after promotion failure, interrupted-swap recovery, cleanup, and shared component style ordering.
- Packed declaration consumers: `scripts/consumer-type-contract.ts` compiles a generated `type-contract.ts` against the installed tarball for every public component subpath plus the root barrel, `brand-assets`, `credit-assets`, `split-pane`, and `share`, using the aliased `typescript-previous@npm:typescript@5` install and the repository TypeScript 6 under both `bundler` and `NodeNext` resolution, with `strict`, `skipLibCheck: false`, `exactOptionalPropertyTypes: true`, `noUncheckedIndexedAccess: true`, `isolatedModules: true`, and `verbatimModuleSyntax: true`.
- Type gate wiring: `bun run fixtures:check` packs the package and installs the tarball once, then runs the declaration consumers and a strict `svelte-check` pass over the packed Svelte fixture. `bun run types:consumer:check` repeats that install with `--types-only` for declaration resolution alone and is not a separate step in `bun run check`.
- Release preparation: `.changes/**`, `.github/workflows/release-pr.yml`, `scripts/release-changes.ts`
- Release publishing: `.github/workflows/publish-npm.yml`, `scripts/check-release-workflow.ts`
- Token/share generators: `scripts/generate-tokens.ts`, `scripts/generate-share.ts`
- Consumer contract docs: `docs/CONSUMER_CONTRACT.md`
- External UI rules: `docs/EXTERNAL_UI_ADOPTION.md`, `docs/INTERACTIVE_PRIMITIVE_AUDIT.md`, `THIRD_PARTY_NOTICES.md`
- Storybook and preview surfaces: `.storybook/**`, `stories/**`, `preview/**`
- Targeted visual regression surface: `scripts/check-visual-regressions.mjs`, `.github/workflows/design-system.yml`, `tests/visual/README.md`
- Consumer fixtures: `fixtures/**`

## Targeted Visual Regression

The visual gate deliberately covers only surfaces where CSS drift is expensive to spot manually: light and dark form controls, an open Combobox, an open Menu, Dialog, Sheet, and the mobile light Theme / Locale Stress fixture. It does not capture every Storybook story.

For each pull request, GitHub Actions checks out the exact base SHA in a temporary worktree and builds both base and head Storybooks on the same hosted runner. The checker captures ephemeral expected images from the base build and immediately compares the head build against them. PNG baselines are not committed, so approved visual changes do not create snapshot-update churn in the repository.

The capture context fixes the viewport, device scale factor, locale, timezone, color scheme, and reduced-motion preference. Animation, transitions, smooth scrolling, and caret rendering are disabled. A pinned Noto Sans KR stylesheet is loaded before capture so Korean text does not depend on the runner image. External browser requests are blocked except for the pinned jsDelivr font host.

A pixel is considered changed only when a channel differs by more than 20. A case reports a mismatch when more than 0.1% of pixels change or its dimensions change. Each mismatched case records `failure.txt` and, where available, `expected.png`, `actual.png`, and `diff.png` under `reports/visual-regression/`.

The GitHub Actions step starts as advisory through `continue-on-error`. A mismatch uploads the `targeted-visual-regression-report` artifact and emits a workflow warning without blocking unrelated delivery. Promote the step to blocking only after repeated stable runs on the hosted runner.

For local diagnosis, build Storybook and capture temporary expected images with `node scripts/check-visual-regressions.mjs --update`. Rebuild after the candidate change, then run `node scripts/check-visual-regressions.mjs` to compare it. The local images are written to `tests/visual/__snapshots__/`; that directory is ignored and must not be committed.

## Forbidden Drift Checks

- Public component names, root-barrel exports, package subpaths, and generated public-surface documentation must agree with `scripts/public-surface.ts`.
- Brand and credit asset package subpaths must derive from the `packagePath` values in `src/lib/brand-assets.ts` and `src/lib/credit-assets.ts`.
- Public package exports must not point at `src/**`.
- Generated `dist/**` must not contain raw TypeScript: helper modules ship `.js` with `.d.ts`, Svelte components ship `.svelte` with `.svelte.d.ts`, and every export leaf keeps `types` first.
- Component CSS must not introduce raw product-specific colors, raw spacing, unreviewed z-index numbers, or unmanaged viewport units.
- `preview:check` runs `styles:check` before `check-preview`. `src/styles/components.css` is generated from the Svelte component `<style>` blocks in the order declared by `scripts/component-style-order.ts`, so a hand-edited or stale generated file fails instead of drifting from the components. Shared utility-only selectors that do not overlap a component live in `src/styles/component-utilities.css`, together with the forced-colors overrides; the former component-parity parser and its script are removed.
- UI primitives must not own authorization, billing, identity, consent, admin, routing, data fetching, search execution, ads policy, or locale fallback truth.
- External UI dependency types, Tailwind/shadcn class contracts, or copied proprietary snippets must not leak into public API.
- Storybook, preview, fixtures, package metadata, and docs must not contradict the same token or component contract.
- Generated release pull requests must not publish packages, create tags, request OIDC, or bypass the explicit human review gate.
- Published-package deltas are informational and must not become an automatic regression threshold. Only reviewed absolute limits block CI.
- Do not raise package-size limits merely to silence a failure. Explain the new public surface or asset growth in the pull request before changing a limit.

## Version Impact

`package.json` version is the package version source. `docs/**`, `README.md`, `CHANGELOG.md`, `SECURITY.md`, `THIRD_PARTY_NOTICES.md`, `dist/**`, and package metadata are included in the package surface. Changes to those files require package version impact review. Source-only agent docs under `.agents/**`, `CHECKLIST.md`, `VALIDATION.md`, and `AGENTS.md` are not part of the current package `files` allowlist.

Consumer-visible package changes and release-tooling changes add one validated `.changes/*.md` fragment. The generated release pull request applies the highest requested bump and consumes those fragments; it cannot replace explicit review of the resulting version and changelog.

Source-text checks may protect public exports, semantic markup, stable CSS hooks, token names, generated assets, and package metadata. They must not require a particular private function name or event implementation when a configured Chromium, SSR, hydration, or type contract already verifies the behavior. Focus movement, pointer capture, dismissal, controlled-state transitions, and focus restoration belong in runtime regression checks.
