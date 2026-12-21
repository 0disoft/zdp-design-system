<script lang="ts">
  import { onDestroy } from 'svelte';
  import Button from '../../../src/lib/components/Button.svelte';
  import IconButton from '../../../src/lib/components/IconButton.svelte';
  import { createZdpAction } from '../../../src/lib/action';

  let allowed = false;
  let count = 0;
  let value = '';
  let complete: (() => void) | undefined;
  const action = createZdpAction({ eligible: () => allowed, effect: 'write' });
  onDestroy(action.dispose);

  function submit(event: SubmitEvent & { currentTarget: HTMLFormElement }) {
    event.preventDefault();
    const data = new FormData(event.currentTarget, event.submitter);
    void action.run(async () => {
      count++;
      value = String(data.get('intent'));
      await new Promise<void>(resolve => { complete = resolve; });
      return 'redirecting';
    });
  }
</script>

<section data-testid="action-form">
  <button type="button" onclick={() => { allowed = true; action.refresh(); }}>Enable action</button>
  <form onsubmit={submit}>
    <input aria-label="Action value" required />
    <Button type="submit" name="intent" value="save" disabled={$action.disabled} loading={$action.busy}>Save action</Button>
    <IconButton type="submit" name="intent" value="icon" ariaLabel="Save with icon" disabled={$action.disabled} loading={$action.busy}>+</IconButton>
  </form>
  <button type="button" onclick={() => complete?.()}>Start redirect</button>
  <button type="button" onclick={action.returned}>Return to form</button>
  <output>{count}:{$action.state}:{value}</output>
</section>
