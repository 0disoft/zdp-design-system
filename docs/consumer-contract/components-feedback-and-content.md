# 피드백과 콘텐츠 컴포넌트 계약

Accordion과 Disclosure는 접힌 안내, 설정 묶음, FAQ형 설명의 trigger/panel/`aria-expanded`/`aria-controls` 구조만 제공하며 실제 FAQ 문구, 설정 값, 항목 노출, 권한, 데이터 fetch 판단은 소비 앱이 계속 소유한다. Accordion은 단일 또는 복수 열린 상태를 관리하지만 항목 visibility, 필터 의미, 서버 상태 판단으로 확장하지 않는다.

Accordion의 `item.open`은 초기 항목과 새로 삽입된 항목의 기본 열림 상태다. 이후 항목 metadata 변경은 사용자가 연 패널을 유지하고, 제거되거나 disabled가 된 항목만 열린 목록에서 제외한다. 완전한 외부 제어가 필요한 소비처는 `onOpenChange` receipt를 소유한 별도 controlled flow를 둔다.

Toast와 StatusToast는 저장, 동기화, 실패, 경고처럼 짧은 상태 알림 표면과 dismiss/action/live-region 연결만 제공하며 알림 발생 조건, 큐 순서, 자동 닫힘 타이머, 중복 제거, 재시도 정책, 권한, 서버 상태 판단은 소비 앱이 계속 소유한다. StatusToast의 기본 ID는 SSR과 hydration에서 안정적이며, 소비 앱이 명시적인 `idPrefix`를 전달하는 계약도 유지한다. Toast와 StatusToast는 페이지 안 피드백이나 modal decision을 대체하지 않고, 오래 읽어야 하는 안내는 Callout 또는 소비 앱의 별도 흐름으로 남긴다.
Progress, Spinner, Skeleton은 작업 진행, 응답 대기, 콘텐츠 자리 예약 표면만 제공하며 로딩 조건, 진행률 계산, 완료/실패 전환, 데이터 fetch, 재시도, 권한, 서버 상태 판단은 소비 앱이 계속 소유한다. Skeleton은 최종 레이아웃 크기를 예약하는 용도로 쓰고, 실제 텍스트 의미나 빈 상태 판단은 EmptyState 또는 소비 앱의 상태 흐름에 남긴다.

Progress의 미정 상태는 트랙 일부를 이동시켜 완료 상태와 구분한다. RTL에서는 이동 방향을 반대로 하고, `prefers-reduced-motion: reduce`에서는 가운데의 짧은 정적 막대로 표시한다. 미정 상태에는 `aria-valuenow`를 제공하지 않는다. Svelte와 Astro용 정적 CSS가 같은 표시 규칙을 따른다.

Spinner는 크기와 테마에 관계없이 일정한 속도로 회전한다. `prefers-reduced-motion: reduce`에서는 회전을 멈추며 2px 테두리, 외곽 크기와 접근성 라벨을 유지한다. Svelte와 Astro용 정적 CSS가 같은 동작을 제공한다.

Skeleton의 `animated=true`는 불투명도가 천천히 변하는 로딩 표시다. `animated=false` 또는 `prefers-reduced-motion: reduce`에서는 흐려지지 않는 정적 표시로 유지한다. 애니메이션은 텍스트·블록·아바타의 크기와 접근성 속성을 바꾸지 않으며, Astro에서는 `data-animated`로 같은 동작을 선택한다.

AdSlot은 광고나 후원 자리의 reserved layout, accessible label, placement/state data attribute만 제공한다. `placement`는 `inline`, `banner`, `rail`, `between-sections` 같은 layout hint이고, `state`는 `pending`, `filled`, `empty`, `blocked` 같은 표시 상태다. provider markup은 slot으로 소비 앱이 넣고, provider script, consent, slot id, ads.txt, personalized ads 판단은 소비 앱이 계속 소유한다.
InlineCode와 CodeBlock은 문서, 보안, 아키텍처 페이지의 코드 표시, language label, horizontal overflow, 선택적 복사 버튼만 제공하며 syntax highlighting, 코드 실행, 비밀값 탐지, 보안 분류, command palette는 소비 앱이나 문서 파이프라인이 계속 소유한다. CodeBlock은 `code` prop이 있을 때만 복사 버튼을 노출하므로 slot으로 표시한 코드의 복사 문자열은 소비 앱이 명시적으로 넘긴다. 긴 코드는 기본적으로 horizontal overflow 표면에서 스크롤되고, code body는 선택 가능해야 한다.

CodeBlock의 복사 버튼은 클립보드 쓰기가 시작되면 곧바로 native `disabled`와 `aria-busy="true"`로 잠기지만, 스피너와 `copyingLabel`(기본 `Copying`)은 쓰기가 150ms 넘게 걸릴 때만 나타난다. 그래서 빠르게 끝나는 복사는 대기 표시 없이 바로 체크 아이콘과 `copiedLabel`로 넘어가고, 실패하면 엑스 아이콘과 `copyFailedLabel`을 보여준다. 두 결과 표시는 2200ms 동안 유지되고 그 사이에도 버튼은 계속 눌러 재시도할 수 있다. 스피너는 평소 `display: none`이라 자리나 간격을 미리 차지하지 않고, 표시될 때만 자리를 쓴다. `copyLabel`, `copyingLabel`, `copiedLabel`, `copyFailedLabel`은 소비 앱이 지역화하며, 라벨을 바꾸는 소비처는 대기 문구도 함께 번역한다. 코드가 바뀌거나 `showCopy`가 꺼지거나 컴포넌트가 사라지면 진행 중이던 요청과 늦게 도착한 이전 요청의 결과는 최신 결과를 덮어쓰지 않고, 대기 상태를 되돌리는 타이머도 함께 정리된다.

`prefers-reduced-motion: reduce`에서는 스피너 회전만 멈추고 표시 규칙은 그대로 둔다. 정적 CSS는 `data-copy-state` 값과 `data-copy-progress="true"`로 대기 스피너 표시와 결과 아이콘의 glyph 크기만 다루고, 라벨 텍스트나 결과 SVG는 만들지 않는다. Svelte 컴포넌트는 copied·failed일 때 `.zdp-code-block__copy-result` SVG를 조건부로 넣으므로, Astro 등 정적 마크업 소비처는 같은 SVG와 라벨 텍스트, native `disabled`, `aria-busy` 같은 접근성 속성을 소비 앱이 직접 채운다.

EmptyState는 비어 있는 상태의 surface, 제목 연결, 액션 배치만 제공하며 비어 있는 조건, 다음 액션 가능 여부, 데이터 재시도 판단은 소비 앱이 계속 소유한다.

상위 개요와 금지 경계는 [docs/CONSUMER_CONTRACT.md](../CONSUMER_CONTRACT.md)를 따른다.

## 조회 상태와 4초 알림

기존 컴포넌트는 그대로 사용할 수 있다. 아래 도구를 선택하면 화면마다 조회 상태와 알림 타이머를 다시 작성할 필요가 없다. 전체 동작은 Storybook의 Feedback → States에서 최근 파일 예제로 확인한다.

| 조회 상태 | 화면과 다음 행동 |
|---|---|
| idle | 아직 조회하지 않았다. 최초 조회를 실행할 수 있다. |
| loading | 첫 요청이다. 실제 목록과 비슷한 크기의 Skeleton과 읽기 상태를 표시한다. |
| refreshing | last의 내용을 유지하고 다시 읽기 버튼만 잠근다. 진행률을 알 때만 Progress에 값을 준다. |
| ready | last.value를 표시한다. 숫자 0과 빈 결과를 구분하는 기준은 isEmpty로 전달한다. |
| empty | 성공한 조회의 결과가 비었다. EmptyState와 가능한 첫 행동을 표시한다. |
| error, offline | Callout에 오류와 재조회 방법을 남긴다. stale이면 마지막 결과와 last.updatedAt을 함께 표시한다. 이전 결과가 비어 있더라도 최신 상태로 단정하지 않는다. |

```svelte
<script lang="ts">
  import { onDestroy, onMount } from 'svelte';
  import { Button, Callout, EmptyState, Skeleton, StatusToast,
    createZdpResource, createZdpToastQueue } from 'zdp-design-system';

  const files = createZdpResource<string[]>({
    async read(signal) {
      const response = await fetch('/api/files', { signal });
      if (!response.ok) throw new Error('파일 조회 실패');
      return response.json();
    },
    isEmpty: rows => rows.length === 0,
    isOffline: () => !navigator.onLine
  });
  const notices = createZdpToastQueue();
  onMount(() => { void files.load(); });
  onDestroy(() => { files.dispose(); notices.dispose(); });
</script>

<Button loading={$files.busy} onclick={() => files.load()}>다시 읽기</Button>
{#if $files.state === 'loading'}
  <Skeleton variant="text" lines={3} decorative={false} ariaLabel="파일 조회 중" />
{/if}
{#if $files.state === 'offline' || $files.state === 'error'}
  <Callout tone="warning" semanticRole="status">
    {$files.state === 'offline' ? '인터넷 연결을 확인해 주세요.' : '파일을 읽지 못했어요.'}
    {#if $files.last}마지막 조회 {new Date($files.last.updatedAt).toLocaleString('ko-KR')}{/if}
  </Callout>
{/if}
{#if $files.last?.empty}
  <EmptyState>저장한 파일이 없어요.</EmptyState>
{:else if $files.last}
  <ul>{#each $files.last.value as file}<li>{file}</li>{/each}</ul>
{/if}
<StatusToast ariaLabel="작업 알림" items={$notices} onDismiss={(_, item) => notices.dismiss(item.id)} />
```

- load()는 진행 중인 요청을 공유한다. 읽기 실패는 상태와 선택한 onError로 전달한다. 시간 제한 기본값은 30초다. updatedAt은 조회 완료 시각(밀리초)이다. isOffline은 요청 전과 실패 시 확인한다. 네트워크 복귀 시 재조회 여부는 앱이 정한다.
- 계정·조직·검색 조건 변경이나 접근 권한 상실 때는 즉시 clear()로 이전 자료를 버린다. 새 대상을 불러올 때 기존 대상의 마지막 결과를 노출하지 않는다. 화면을 제거할 때 dispose()로 요청과 타이머를 정리한다.
- 저장 결과 문구는 예를 들어 `const messages = { id: 'profile', success: '저장했어요.', error: '저장하지 못했어요.', dismissLabel: '알림 닫기' }`로 준비한다. 실행 결과는 `notices.notify(await action.run(save), messages)`, 폼 옵션은 `submit: notices.withFeedback(saveForm, messages)`로 연결한다. 하나의 작업에 둘을 동시에 적용하지 않는다.
- 성공과 확정 실패만 토스트로 알린다. 검증 오류는 필드에 연결하고, 결과 미확정은 원래 작업의 확인 버튼과 함께 남긴다. 네트워크 예외를 실패 확정으로 해석하지 않는다. 직접 안내할 때는 push에 id, tone, message, dismissLabel을 전달한다.
- StatusToast는 기본 우측 하단 고정 위치를 사용한다. 같은 id는 제자리에서 갱신하고 마지막 갱신부터 4초 후 제거한다. 다른 id는 순서대로 쌓인다. 4초 후에도 필요한 복구 동작과 중요한 안내는 화면에 유지한다.
