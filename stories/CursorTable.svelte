<script lang="ts">
  import Button from '../src/lib/components/Button.svelte';
  import Checkbox from '../src/lib/components/Checkbox.svelte';
  import CursorPagination from '../src/lib/components/CursorPagination.svelte';
  import SortHeader from '../src/lib/components/SortHeader.svelte';
  import Stack from '../src/lib/components/Stack.svelte';
  import Table from '../src/lib/components/Table.svelte';
  import TableToolbar from '../src/lib/components/TableToolbar.svelte';

  type Direction = 'ascending' | 'descending';
  const pageSize = 50;
  const examples = Array.from({ length: 120 }, (_, index) => ({
    id: index + 1,
    name: `점검 항목 ${index + 1}`
  }));

  // The example service returns a single ordered page.
  async function readPage(offset: number, direction: Direction, fail: boolean) {
    await new Promise(resolve => setTimeout(resolve, 300));
    if (fail) throw new Error('목록을 불러오지 못했습니다.');
    const ordered = direction === 'ascending' ? examples : [...examples].reverse();
    return ordered.slice(offset, offset + pageSize);
  }

  let offset = $state(0);
  let direction = $state<Direction>('ascending');
  let rows = $state(examples.slice(0, pageSize));
  let selected = $state<Record<number, boolean>>({});
  let busy = $state(false);
  let failNext = $state(false);
  let failedRequest = $state<{ offset: number; direction: Direction } | null>(null);
  let selectedCount = $derived(rows.filter(row => selected[row.id]).length);

  async function load(nextOffset: number, nextDirection: Direction) {
    if (busy) return;
    busy = true;
    failedRequest = null;
    const fail = failNext;
    failNext = false;
    try {
      rows = await readPage(nextOffset, nextDirection, fail);
      offset = nextOffset;
      direction = nextDirection;
      selected = {};
    } catch {
      failedRequest = { offset: nextOffset, direction: nextDirection };
    } finally {
      busy = false;
    }
  }
</script>

<section class="cursor-table-demo" aria-labelledby="cursor-table-title">
  <Stack gap="md">
    <h2 id="cursor-table-title">서버 페이지 목록</h2>
    <TableToolbar
      title="검토 목록"
      summary="선택은 현재 페이지에만 적용됩니다."
      {selectedCount}
      selectedLabel={`${selectedCount}개 선택됨`}
    >
      <svelte:fragment slot="actions">
        <Button variant="secondary" disabled={busy} ariaPressed={failNext}
          onclick={() => (failNext = !failNext)}>다음 조회 실패 시뮬레이션</Button>
      </svelte:fragment>
    </TableToolbar>

    {#if failedRequest}
      <p role="alert">목록을 불러오지 못했습니다. 같은 조회를 다시 시도할 수 있습니다.</p>
      <Button variant="secondary" onclick={() => {
        if (failedRequest) void load(failedRequest.offset, failedRequest.direction);
      }}>조회 다시 시도</Button>
    {/if}

    <Table caption="검토 항목" captionMode="hidden">
      <thead>
        <tr>
          <th scope="col">선택</th>
          <th scope="col" aria-sort={direction}>
            <SortHeader
              label="항목 번호"
              {direction}
              ascendingLabel="오름차순"
              descendingLabel="내림차순"
              disabled={busy}
              onSort={(_, next) => void load(0, next)}
            />
          </th>
          <th scope="col">이름</th>
        </tr>
      </thead>
      <tbody>
        {#each rows as row (row.id)}
          <tr>
            <td>
              <Checkbox disabled={busy}
                bind:checked={() => selected[row.id] ?? false, (checked) => (selected[row.id] = checked)}>
                {row.name} 선택
              </Checkbox>
            </td>
            <td>{row.id}</td>
            <th scope="row">{row.name}</th>
          </tr>
        {/each}
      </tbody>
    </Table>

    <CursorPagination
      ariaLabel="검토 목록 페이지"
      previousLabel="이전"
      nextLabel="다음"
      busyLabel="목록을 불러오는 중"
      hasPrevious={offset > 0}
      hasNext={offset + rows.length < examples.length}
      {busy}
      onPrevious={() => void load(offset - pageSize, direction)}
      onNext={() => void load(offset + pageSize, direction)}
    />
  </Stack>
</section>

<style>
  .cursor-table-demo {
    padding: var(--zdp-space-4);
  }
</style>
