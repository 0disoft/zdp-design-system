<script lang="ts">
  import ResourceFeedback from './ResourceFeedback.svelte';
  import LoadingExamples from './LoadingExamples.svelte';
  import AdSlot from '../src/lib/components/AdSlot.svelte';
  import Badge from '../src/lib/components/Badge.svelte';
  import Button from '../src/lib/components/Button.svelte';
  import Callout from '../src/lib/components/Callout.svelte';
  import Divider from '../src/lib/components/Divider.svelte';
  import Inline from '../src/lib/components/Inline.svelte';
  import Stack from '../src/lib/components/Stack.svelte';
  import StatusToast from '../src/lib/components/StatusToast.svelte';
  import Surface from '../src/lib/components/Surface.svelte';
  import Toast from '../src/lib/components/Toast.svelte';
  import type { ZdpStatusToastItem } from '../src/lib/toast.ts';

  let lightToastStatus = '대기 중';
  let darkToastStatus = '대기 중';
  let lightDraftVisible = true;
  let darkDraftVisible = true;

  function makeToastItems(onAction: (status: string) => void): readonly ZdpStatusToastItem[] {
    const items: readonly ZdpStatusToastItem[] = [
      {
        id: 'saved', tone: 'success', title: '저장됐습니다.',
        message: '변경 내역이 목록에 반영됐습니다.',
        actionLabel: '기록 보기', onclick: () => onAction('최근 기록 · 변경 내역을 저장했어요.')
      },
      {
        id: 'synced', tone: 'info', title: '동기화가 끝났습니다.',
        message: '열려 있는 화면에서 최신 상태를 볼 수 있습니다.'
      },
      {
        id: 'warning', tone: 'warning', title: '확인이 필요합니다.',
        message: '다음 단계 전에 비어 있는 값을 확인하세요.'
      },
      {
        id: 'danger', tone: 'danger', title: '연결이 끊겼습니다.',
        message: '다시 연결한 뒤 작업을 이어가세요.',
        actionLabel: '다시 연결', onclick: () => onAction('다시 연결됐어요.')
      }
    ];
    return items.map(item => ({ ...item, dismissLabel: `${item.title ?? item.message} 알림 닫기` }));
  }

  const initialLightToasts = makeToastItems((status) => {
    lightToastStatus = status;
    if (status === '다시 연결됐어요.') lightToastItems = lightToastItems.filter(item => item.id !== 'danger');
  });
  const initialDarkToasts = makeToastItems((status) => {
    darkToastStatus = status;
    if (status === '다시 연결됐어요.') darkToastItems = darkToastItems.filter(item => item.id !== 'danger');
  });
  let lightToastItems = initialLightToasts;
  let darkToastItems = initialDarkToasts;
</script>

<main class="component-story zdp-surface-reset" lang="ko">
  <header class="component-story__header">
    <p>Feedback</p>
    <h1>Status and surfaces</h1>
  </header>

  <div class="component-story__grid">
    <section class="component-story__panel" data-zdp-theme="light" aria-labelledby="feedback-light-title">
      <h2 id="feedback-light-title">Light</h2>
      <Stack gap="lg">
        <Surface padding="lg">
          <Stack gap="md" align="start">
            <h3>상태</h3>
            <Inline gap="sm" align="center">
              <Badge tone="primary">검토 중</Badge>
              <Badge tone="success">정상</Badge>
              <Badge tone="warning">대기</Badge>
              <Badge tone="danger">주의</Badge>
            </Inline>
          </Stack>
        </Surface>

        <Surface padding="lg">
          <Stack gap="md">
            <Callout tone="info" labelledBy="feedback-light-info" semanticRole="note">
              <strong id="feedback-light-info">다음 단계가 준비됐습니다.</strong>
              <p>필요한 입력을 확인한 뒤 저장하면 변경 내역에 남습니다.</p>
            </Callout>
            <Divider />
            <Callout tone="danger" labelledBy="feedback-light-danger" semanticRole="alert">
              <strong id="feedback-light-danger">삭제 전에 다시 확인하세요.</strong>
              <p>되돌릴 수 없는 작업은 별도 확인 흐름과 함께 사용합니다.</p>
            </Callout>
          </Stack>
        </Surface>

        <Surface padding="lg">
          <Stack gap="md">
            <h3>알림</h3>
            <Inline gap="sm">
              <Button size="sm" variant="secondary" onclick={() => { lightDraftVisible = true; lightToastItems = initialLightToasts; lightToastStatus = '알림을 다시 표시했어요.'; }}>알림 다시 표시</Button>
            </Inline>
            {#if lightDraftVisible}
            <Toast
              tone="info"
              labelledBy="feedback-light-toast-title"
              describedBy="feedback-light-toast-message"
              dismissLabel="초안 알림 닫기"
              onClose={() => { lightDraftVisible = false; lightToastStatus = '초안 알림을 닫았어요.'; }}
            >
              <strong id="feedback-light-toast-title">초안이 준비됐습니다.</strong>
              <p id="feedback-light-toast-message">검토할 수 있는 상태로 바뀌었습니다.</p>
            </Toast>
            {/if}
            <StatusToast
              placement="inline"
              idPrefix="feedback-light-status-toast"
              items={lightToastItems}
              onDismiss={(_, item) => { lightToastItems = lightToastItems.filter(entry => entry.id !== item.id); lightToastStatus = '알림을 닫았어요.'; }}
            />
            <p class="story-status" role="status">{lightToastStatus}</p>
          </Stack>
        </Surface>

        <Surface padding="lg">
          <LoadingExamples idPrefix="feedback-light-progress" />
        </Surface>

        <Surface padding="lg">
          <ResourceFeedback label="밝은 테마 파일 조회 예제" />
        </Surface>

        <Surface padding="lg">
          <Stack gap="md">
            <h3 id="feedback-light-ad-title">광고 자리</h3>
            <AdSlot
              placement="between-sections"
              state="pending"
              label="Light theme advertisement"
              describedBy="feedback-light-ad-desc"
            />
            <p class="story-status" id="feedback-light-ad-desc">
              제공자, 동의, slot id는 소비 앱이 정하고 이 컴포넌트는 자리만 예약합니다.
            </p>
            <AdSlot placement="rail" state="filled" label="Light theme rail advertisement" minHeight="10rem">
              <div class="story-ad-creative" aria-hidden="true">
                <span>Reserved creative</span>
              </div>
            </AdSlot>
            <AdSlot placement="inline" state="blocked" label="Light theme unavailable advertisement" fallbackText="Ad unavailable" />
          </Stack>
        </Surface>

        <div class="surface-pair">
          <Surface padding="lg">
            <span class="surface-kicker">Parchment</span>
            <strong>작업을 펼치는 자리</strong>
            <p>내용과 다음 액션이 차분하게 올라옵니다.</p>
          </Surface>
          <Surface tone="raised" padding="lg">
            <span class="surface-kicker">Banner</span>
            <strong>중요한 조각만 앞으로</strong>
            <p>목록과 작은 알림을 과하게 튀지 않게 구분합니다.</p>
          </Surface>
        </div>
      </Stack>
    </section>

    <section class="component-story__panel" data-zdp-theme="dark" aria-labelledby="feedback-dark-title">
      <h2 id="feedback-dark-title">Dark</h2>
      <Stack gap="lg">
        <Surface padding="lg">
          <Stack gap="md" align="start">
            <h3>상태</h3>
            <Inline gap="sm" align="center">
              <Badge tone="primary">검토 중</Badge>
              <Badge tone="success">정상</Badge>
              <Badge tone="warning">대기</Badge>
              <Badge tone="danger">주의</Badge>
            </Inline>
          </Stack>
        </Surface>

        <Surface padding="lg">
          <Stack gap="md">
            <Callout tone="info" labelledBy="feedback-dark-info" semanticRole="note">
              <strong id="feedback-dark-info">다음 단계가 준비됐습니다.</strong>
              <p>필요한 입력을 확인한 뒤 저장하면 변경 내역에 남습니다.</p>
            </Callout>
            <Divider />
            <Callout tone="danger" labelledBy="feedback-dark-danger" semanticRole="alert">
              <strong id="feedback-dark-danger">삭제 전에 다시 확인하세요.</strong>
              <p>되돌릴 수 없는 작업은 별도 확인 흐름과 함께 사용합니다.</p>
            </Callout>
          </Stack>
        </Surface>

        <Surface padding="lg">
          <Stack gap="md">
            <h3>알림</h3>
            <Inline gap="sm">
              <Button size="sm" variant="secondary" onclick={() => { darkDraftVisible = true; darkToastItems = initialDarkToasts; darkToastStatus = '알림을 다시 표시했어요.'; }}>알림 다시 표시</Button>
            </Inline>
            {#if darkDraftVisible}
            <Toast
              tone="info"
              labelledBy="feedback-dark-toast-title"
              describedBy="feedback-dark-toast-message"
              dismissLabel="초안 알림 닫기"
              onClose={() => { darkDraftVisible = false; darkToastStatus = '초안 알림을 닫았어요.'; }}
            >
              <strong id="feedback-dark-toast-title">초안이 준비됐습니다.</strong>
              <p id="feedback-dark-toast-message">검토할 수 있는 상태로 바뀌었습니다.</p>
            </Toast>
            {/if}
            <StatusToast
              placement="inline"
              idPrefix="feedback-dark-status-toast"
              items={darkToastItems}
              onDismiss={(_, item) => { darkToastItems = darkToastItems.filter(entry => entry.id !== item.id); darkToastStatus = '알림을 닫았어요.'; }}
            />
            <p class="story-status" role="status">{darkToastStatus}</p>
          </Stack>
        </Surface>

        <Surface padding="lg">
          <LoadingExamples idPrefix="feedback-dark-progress" />
        </Surface>

        <Surface padding="lg">
          <ResourceFeedback label="어두운 테마 파일 조회 예제" />
        </Surface>

        <Surface padding="lg">
          <Stack gap="md">
            <h3 id="feedback-dark-ad-title">광고 자리</h3>
            <AdSlot
              placement="between-sections"
              state="pending"
              label="Dark theme advertisement"
              describedBy="feedback-dark-ad-desc"
            />
            <p class="story-status" id="feedback-dark-ad-desc">
              제공자, 동의, slot id는 소비 앱이 정하고 이 컴포넌트는 자리만 예약합니다.
            </p>
            <AdSlot placement="rail" state="filled" label="Dark theme rail advertisement" minHeight="10rem">
              <div class="story-ad-creative" aria-hidden="true">
                <span>Reserved creative</span>
              </div>
            </AdSlot>
            <AdSlot placement="inline" state="blocked" label="Dark theme unavailable advertisement" fallbackText="Ad unavailable" />
          </Stack>
        </Surface>

        <div class="surface-pair">
          <Surface padding="lg">
            <span class="surface-kicker">Parchment</span>
            <strong>작업을 펼치는 자리</strong>
            <p>내용과 다음 액션이 차분하게 올라옵니다.</p>
          </Surface>
          <Surface tone="raised" padding="lg">
            <span class="surface-kicker">Banner</span>
            <strong>중요한 조각만 앞으로</strong>
            <p>목록과 작은 알림을 과하게 튀지 않게 구분합니다.</p>
          </Surface>
        </div>
      </Stack>
    </section>
  </div>
</main>

<style>
  .component-story {
    background: var(--zdp-color-surface-canvas);
    color: var(--zdp-color-ink-normal);
    display: grid;
    gap: var(--zdp-space-8);
    min-height: var(--zdp-viewport-block);
    padding: var(--zdp-space-8);
  }

  .component-story__header {
    display: grid;
    gap: var(--zdp-space-2);
  }

  .component-story__header p {
    color: var(--zdp-color-accent-danger);
    font-size: var(--zdp-type-label-size);
    font-weight: var(--zdp-font-weight-medium);
    line-height: var(--zdp-type-label-line-height);
    margin: 0;
    text-transform: uppercase;
  }

  .component-story__header h1 {
    color: var(--zdp-color-ink-strong);
    font-family: var(--zdp-font-family-display);
    font-size: var(--zdp-type-page-title-size);
    font-weight: var(--zdp-font-weight-medium);
    line-height: var(--zdp-type-page-title-line-height);
    margin: 0;
  }

  .component-story__grid,
  .surface-pair {
    display: grid;
    gap: var(--zdp-space-6);
    grid-template-columns: repeat(2, minmax(0, 1fr));
  }

  .component-story__panel {
    align-content: start;
    background: var(--zdp-color-surface-panel);
    border: var(--zdp-control-border-width) solid transparent;
    border-radius: var(--zdp-control-radius);
    color: var(--zdp-color-ink-normal);
    display: grid;
    gap: var(--zdp-space-5);
    padding: var(--zdp-space-6);
  }

  .component-story__panel h2,
  .component-story__panel h3 {
    color: var(--zdp-color-ink-strong);
    margin: 0;
  }

  .component-story__panel h2 {
    font-size: var(--zdp-type-title-size);
    line-height: var(--zdp-type-title-line-height);
  }

  .component-story__panel h3 {
    font-size: var(--zdp-type-body-size);
    line-height: var(--zdp-type-body-line-height);
  }

  .surface-kicker {
    color: var(--zdp-color-ink-normal);
    display: block;
    font-size: var(--zdp-type-caption-size);
    font-weight: var(--zdp-font-weight-medium);
    line-height: var(--zdp-type-caption-line-height);
    margin-bottom: var(--zdp-space-2);
  }

  .story-status {
    color: var(--zdp-color-ink-muted);
    font-size: var(--zdp-type-caption-size);
    line-height: var(--zdp-type-caption-line-height);
    margin: 0;
  }

  .surface-pair strong {
    color: var(--zdp-color-ink-strong);
    display: block;
    font-size: var(--zdp-type-body-size);
    line-height: var(--zdp-type-body-line-height);
  }

  .surface-pair p {
    color: var(--zdp-color-ink-muted);
    line-height: var(--zdp-type-body-line-height);
    margin: var(--zdp-space-2) 0 0;
  }

  .story-ad-creative {
    align-items: center;
    background: var(--zdp-color-surface-raised);
    border: var(--zdp-control-border-width) solid var(--zdp-color-line-subtle);
    color: var(--zdp-color-ink-muted);
    display: grid;
    font-size: var(--zdp-type-caption-size);
    inline-size: 100%;
    min-block-size: 10rem;
    min-width: 0;
    place-items: center;
  }

  @media (max-width: 860px) {
    .component-story {
      padding: var(--zdp-space-4);
    }

    .component-story__grid,
    .surface-pair {
      grid-template-columns: 1fr;
    }
  }
</style>
