<script lang="ts">
  import { onDestroy } from 'svelte';
  import { createZdpResource, createZdpToastQueue } from '../src/lib/feedback.js';
  import Button from '../src/lib/components/Button.svelte';
  import Callout from '../src/lib/components/Callout.svelte';
  import EmptyState from '../src/lib/components/EmptyState.svelte';
  import Inline from '../src/lib/components/Inline.svelte';
  import Skeleton from '../src/lib/components/Skeleton.svelte';
  import Stack from '../src/lib/components/Stack.svelte';
  import StatusToast from '../src/lib/components/StatusToast.svelte';

  export let label = '파일 조회 예제';
  let mode = 'ready';
  const notices = createZdpToastQueue();
  const resource = createZdpResource<string[]>({
    async read() {
      await new Promise(resolve => setTimeout(resolve, 350));
      if (mode === 'error') throw new Error('Unavailable');
      return mode === 'empty' ? [] : ['회의록.pdf', '정산 내역.csv'];
    },
    isEmpty: files => files.length === 0,
    isOffline: () => mode === 'offline'
  });

  function load(next: string) {
    mode = next;
    void resource.load();
  }

  onDestroy(() => {
    resource.dispose();
    notices.dispose();
  });
</script>

<section aria-label={label}>
  <Stack gap="md">
    <Inline justify="between">
      <h3>최근 파일</h3>
      <Button variant="secondary" loading={$resource.busy} onclick={() => load('ready')}>
        {$resource.state === 'idle' ? '불러오기' : '다시 읽기'}
      </Button>
    </Inline>
    <div aria-busy={$resource.busy}>
      {#if $resource.state === 'loading'}
        <Skeleton variant="text" lines={2} decorative={false} ariaLabel="파일 목록을 읽는 중" />
      {/if}
      {#if $resource.last}
        {#if $resource.last.empty}
          <EmptyState>아직 저장한 파일이 없어요.</EmptyState>
        {:else}
          <ul>
            {#each $resource.last.value as file}
              <li>{file}</li>
            {/each}
          </ul>
        {/if}
      {/if}
    </div>
    {#if $resource.state === 'offline' || $resource.state === 'error'}
      <Callout tone={$resource.stale ? 'warning' : 'danger'} semanticRole="status">
        {#if $resource.state === 'offline'}인터넷 연결을 확인해 주세요.
        {:else if $resource.stale}파일 목록을 갱신하지 못했어요.
        {:else}파일 목록을 불러오지 못했어요.{/if}
        {#if $resource.stale && $resource.last}
          마지막 조회 {new Date($resource.last.updatedAt).toLocaleTimeString('ko-KR')}
        {/if}
      </Callout>
    {/if}
    <Inline gap="sm">
      <Button variant="secondary" disabled={$resource.busy} onclick={() => load('empty')}>빈 목록</Button>
      <Button variant="secondary" disabled={$resource.busy} onclick={() => load('error')}>조회 실패</Button>
      <Button variant="secondary" disabled={$resource.busy} onclick={() => load('offline')}>오프라인</Button>
      <Button variant="secondary" onclick={() => notices.notify('success', {
        id: 'saved', success: '변경사항을 저장했어요.', error: '저장하지 못했어요.', dismissLabel: '저장 알림 닫기'
      })}>저장 알림</Button>
    </Inline>
  </Stack>
  <StatusToast ariaLabel="파일 알림" items={$notices} onDismiss={(_, item) => notices.dismiss(item.id)} />
</section>
