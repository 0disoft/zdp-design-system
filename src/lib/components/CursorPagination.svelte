<script lang="ts">
  interface Props {
    ariaLabel?: string;
    previousLabel?: string;
    nextLabel?: string;
    busyLabel?: string;
    hasPrevious?: boolean;
    hasNext?: boolean;
    busy?: boolean;
    onPrevious?: (event: MouseEvent) => void;
    onNext?: (event: MouseEvent) => void;
  }

  let {
    ariaLabel = 'List navigation',
    previousLabel = 'Previous',
    nextLabel = 'Next',
    busyLabel = 'Loading',
    hasPrevious = false,
    hasNext = false,
    busy = false,
    onPrevious,
    onNext
  }: Props = $props();

  let dispatched = false;

  function navigate(event: MouseEvent, available: boolean, action: Props['onNext']) {
    if (!available || busy || dispatched || !action) return;

    dispatched = true;
    queueMicrotask(() => { dispatched = false; });
    action(event);
  }
</script>

<nav class="zdp-cursor-pagination" aria-label={ariaLabel}>
  {#if onPrevious}
    <button
      class="zdp-cursor-pagination__button"
      type="button"
      aria-disabled={!hasPrevious || busy}
      tabindex={hasPrevious ? undefined : -1}
      onclick={(event) => navigate(event, hasPrevious, onPrevious)}
    >{previousLabel}</button>
  {/if}
  {#if onNext}
    <button
      class="zdp-cursor-pagination__button"
      type="button"
      aria-disabled={!hasNext || busy}
      tabindex={hasNext ? undefined : -1}
      onclick={(event) => navigate(event, hasNext, onNext)}
    >{nextLabel}</button>
  {/if}
  <span class="zdp-cursor-pagination__status" role="status">{busy ? busyLabel : ''}</span>
</nav>

<style>
  .zdp-cursor-pagination {
    align-items: center;
    display: flex;
    flex-wrap: wrap;
    gap: var(--zdp-space-2);
  }

  .zdp-cursor-pagination__button {
    background: var(--zdp-color-surface-panel);
    border: var(--zdp-control-border-width) solid var(--zdp-color-line-strong);
    border-radius: var(--zdp-control-radius);
    color: var(--zdp-color-ink-strong);
    cursor: pointer;
    font: inherit;
    min-block-size: var(--zdp-control-height-md);
    max-inline-size: 100%;
    overflow-wrap: anywhere;
    padding-inline: var(--zdp-control-padding-md);
    user-select: none;
  }

  .zdp-cursor-pagination__button:hover:not([aria-disabled='true']) {
    background: var(--zdp-color-surface-raised);
  }

  .zdp-cursor-pagination__button[aria-disabled='true'] {
    color: var(--zdp-color-ink-muted);
    cursor: default;
  }

  .zdp-cursor-pagination__button:focus-visible {
    outline: var(--zdp-control-focus-outline-width) solid var(--zdp-color-focus-surface);
    outline-offset: var(--zdp-control-focus-outline-offset);
  }

  .zdp-cursor-pagination__status {
    color: var(--zdp-color-ink-muted);
    overflow-wrap: anywhere;
  }

  .zdp-cursor-pagination__status:empty {
    position: absolute;
  }
</style>
