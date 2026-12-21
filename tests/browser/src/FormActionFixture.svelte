<script lang="ts">
  import { createZdpForm } from '../../../src/lib/form';
  import Button from '../../../src/lib/components/Button.svelte';
  import Input from '../../../src/lib/components/Input.svelte';
  import ErrorText from '../../../src/lib/components/ErrorText.svelte';

  let count = 0;
  let last = '';
  let finishCheck: (() => void) | undefined;
  let finishSave: (() => void) | undefined;
  const profile = createZdpForm({
    effect: 'write',
    changesOnly: true,
    warnOnLeave: true,
    async validate(data) {
      const issues: Record<string, string> = {};
      if (data.get('username') === 'slow') {
        await new Promise<void>(resolve => { finishCheck = resolve; });
        issues.username = 'Old result';
      }
      if (data.get('username') === 'taken') {
        issues.region = 'Check region';
        issues.username = 'Name already taken';
      }
      return issues;
    },
    async submit(data) {
      count++;
      last = String(data.get('username'));
      if (last === 'delay') await new Promise<void>(resolve => { finishSave = resolve; });
      if (last === 'lost') throw new Error('Missing receipt');
      return 'success';
    },
    onError() { last = 'failed'; }
  });
  const attach = profile.attach;
</script>

<section data-testid="profile-action">
  <form id="profile-form" use:attach>
    <Input name="username" ariaLabel="Profile name" autocomplete="username" required
      invalid={!!$profile.errors.username} errorMessageId="profile-name-error" />
    {#if $profile.errors.username}
      <ErrorText id="profile-name-error">{$profile.errors.username}</ErrorText>
    {/if}
    <select name="region" aria-label="Profile region" required>
      <option value="">Choose region</option>
      <option value="east">East</option>
    </select>
    <Button type="submit" disabled={$profile.disabled} loading={$profile.busy}>Save profile</Button>
    <button type="reset">Reset profile</button>
  </form>
  <Input name="external" form="profile-form" ariaLabel="External profile field" />
  <button type="button" onclick={() => finishCheck?.()}>Finish validation</button>
  <button type="button" onclick={() => finishSave?.()}>Finish save</button>
  <button type="button" onclick={() => profile.resolve('confirmed')}>Verify result</button>
  <output>{count}:{$profile.validating ? 'checking' : $profile.state}:{last}</output>
</section>
