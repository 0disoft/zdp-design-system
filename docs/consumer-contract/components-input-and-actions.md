# 입력과 액션 컴포넌트 계약

## 입력창 포커스 테두리

Input, Textarea, Select, Combobox, CommandField는 포커스 테두리를 입력창 안쪽에 표시한다. 스크롤 영역이나 `overflow: hidden`인 부모에 입력창이 붙어 있어도 네 변이 잘리지 않는다. `zdp-surface-reset`의 일반 입력 요소와 Windows 고대비 모드에도 같은 기준을 적용한다. 소비 앱에서 바깥쪽 `outline-offset`으로 덮어쓰지 않는다.

## 재조회와 입력창 옆 액션

오류 안내의 재조회는 기본 배경이 투명한 ghost IconButton과 새로고침 아이콘을 사용한다. hover·active에서만 배경을 표시하고, `ariaLabel`과 tooltip에 현재 언어의 동작 이름을 제공한다. 재조회 중에는 `disabled` 또는 `loading`으로 중복 실행을 막는다. 데이터를 다시 읽는 액션에 적용하며, 저장·구매를 다시 실행하는 버튼은 동작을 설명하는 텍스트를 유지한다.

문구와 아이콘은 `zdp-action-message`로 묶어 수직 중앙을 맞춘다. 이 클래스는 Svelte 없이 native `<a>`와 `<button>`을 사용하는 화면에서도 동일하게 적용된다. 이동은 실제 `href`를 가진 링크, 현재 화면의 재조회는 `type="button"`으로 연결한다.

```svelte
<p class="zdp-action-message" role="alert">
  <span>{unavailableMessage}</span>
  <IconButton ariaLabel={retryLabel} title={retryLabel} disabled={pending} onclick={reload}>
    <RefreshCw aria-hidden="true" />
  </IconButton>
</p>
```

입력·선택창과 조회 버튼을 나란히 놓을 때는 아래 구조를 쓴다. `zdp-control-row__action`은 라벨을 제외한 입력창 높이를 기준으로 버튼을 가운데 배치한다. 기본 높이는 공통 control 토큰을 사용한다. 소비 앱이 입력창을 48px로 키우는 경우 같은 row에 `--zdp-control-row-height:3rem`을 설정하면 된다. 작은 화면에서 한 줄씩 배치하려면 소비 앱의 breakpoint에서 field·action에 `flex-basis:100%`를 적용한다.

```svelte
<form class="zdp-control-row" onsubmit={apply}>
  <div class="zdp-control-row__field">
    <label for="period">{periodLabel}</label>
    <Select id="period" bind:value={period}><!-- options --></Select>
  </div>
  <div class="zdp-control-row__action"><Button type="submit">{applyLabel}</Button></div>
</form>
```

`foundation.css`만 불러오는 화면에도 텍스트 선택 배경·글자색 토큰이 적용된다. 별도의 surface reset 클래스를 추가할 필요는 없다. Select의 펼친 목록은 테마 색상과 내부 스크롤을 사용하며, 배경 화면을 스크롤해도 목록 높이를 줄이지 않는다.

## 공통 control 규칙

Button과 IconButton은 native button 위의 control 표면이며 `onclick`, `ariaLabel`, `ariaControls`, `ariaExpanded`, `ariaPressed`, `ariaDescribedBy`, `ariaKeyShortcuts` 같은 액션 연결 props를 전달한다. 저장, 삭제, 권한, 결제 판단은 소비 앱이 계속 소유한다.

Button의 md·sm 높이와 모서리는 입력 컴포넌트와 같은 control 토큰을 따른다. 좌우 padding은 md 12 CSS px, sm 8 CSS px이며 text variant는 기존 텍스트 액션 간격을 유지한다. Menu, Select, Combobox, Disclosure·Accordion의 펼침 표시는 같은 20 CSS px SVG와 inline-end 12 CSS px 여백을 공유한다. Disclosure·Accordion은 열린 상태에서 화살표를 위로 돌린다.

Primary·secondary·danger Button과 solid IconButton은 채워진 또는 tonal surface로 우선순위를 구분하고, ghost IconButton은 hover/active에서만 surface를 드러낸다. 기본 상태의 시각적 border는 사용하지 않지만 크기 안정성을 위한 투명 border slot과 keyboard focus outline, Windows forced-colors의 system border는 유지한다.

Secondary Button의 기본 배경은 `interaction-hover`이며, hover에서는 그 배경에 검정 18%, active에서는 28%를 섞어 한 단계씩 어둡게 한다. 밝은 테마와 어두운 테마 모두 같은 규칙을 적용한다. Svelte `<Button variant="secondary">`와 `.zdp-button--secondary` CSS 클래스를 쓰는 다른 프레임워크에도 동일하게 적용된다.

`Button variant="text"`와 framework-neutral `.zdp-button--text`는 콘텐츠·마케팅 화면의 경계 없는 텍스트 액션에 사용한다. 기본·hover·focus 상태는 배경 상자 대신 하단 선으로 구분하고, hover와 focus에서는 밝고 어두운 표면 모두에서 선 두께가 분명히 바뀌어야 하며, 최소 hit target은 그대로 유지한다. 실제 페이지 이동은 `<a class="zdp-button zdp-button--text zdp-button--md">`처럼 링크 의미를 유지하며, 폼 제출이나 상태 변경은 Svelte Button을 사용한다. 이 variant를 모든 버튼의 기본값으로 바꾸거나 파괴적·결제 확인 작업에 사용하지 않는다.

Button의 `loading` prop은 `boolean | undefined`이고 기본값은 `undefined`다. 생략하거나 `loading={false}`일 때는 `.zdp-button__spinner`가 `display: none`이라 아이콘 자리나 간격을 차지하지 않고, 평소 버튼 너비와 가운데 정렬된 문구가 그대로 유지된다. `loading={true}`일 때만 spinner가 `display: block`으로 나타나 문구 앞에 너비를 더하며, 높이와 문구는 바뀌지 않는다. 처리 중에는 `native disabled`, `aria-disabled`, `aria-busy="true"`로 클릭·키보드 재실행과 submit·reset을 막는다. 같은 JavaScript task 안의 연속 클릭도 차단하며 첫 클릭의 기본 동작은 유지한다. 처리 중에는 투명도 1과 `progress` 커서를 쓰고, 명시적으로 `disabled`도 전달했으면 기존 비활성 표현을 유지한다. `prefers-reduced-motion: reduce`에서는 spinner 회전만 멈춘다. 요청 시작·완료와 오류 처리, 상태 안내 문구는 소비 앱이 소유한다.

Astro 등 framework-neutral markup은 `<button class="zdp-button zdp-button--primary zdp-button--md" data-loading="true" disabled aria-disabled="true" aria-busy="true">` 안에서 문구 앞에 `<span class="zdp-button__spinner" aria-hidden="true"></span>`를 둔다. 대기 상태는 `data-loading="false"`로 바꾸고 native `disabled`와 `aria-busy`를 해제하며 `aria-disabled="false"`로 갱신한다. 별도로 비활성화한 버튼은 `data-disabled="true"`로 구분한다. CSS는 모양만 제공하므로 상태 속성 갱신과 동작 차단은 소비 앱에서 함께 처리한다.

IconButton의 `loading`도 `boolean | undefined`이고 기본값은 `undefined`다. 명시적으로 전달하면 같은 JavaScript task 안의 연속 클릭도 차단한다. `true`일 때 원본 glyph를 숨기고 같은 자리에서 2 CSS px spinner를 표시하며, `false`일 때 spinner를 숨기고 아이콘을 복원한다. 정사각 크기와 원본 `ariaLabel`·`title`은 유지한다. 처리 중에는 native `disabled`, `aria-disabled`, `aria-busy="true"`, `data-loading="true"`를 노출하고, 대기 중에는 `data-loading`을 생략한다. 처리 중 투명도는 1, 커서는 `progress`이며 별도로 `disabled`도 전달하면 `data-disabled="true"`와 기존 비활성 표현을 유지한다. `prefers-reduced-motion: reduce`에서는 1초 주기의 회전만 멈춘다. 요청 시작·완료·오류 처리와 상태 안내는 소비 앱이 소유한다.

Framework-neutral markup은 `<button class="zdp-icon-button zdp-icon-button--solid zdp-icon-button--md" data-loading="true" disabled aria-disabled="true" aria-busy="true">` 안에 아이콘을 담은 `<span class="zdp-icon zdp-icon--md zdp-icon-button__glyph" aria-hidden="true">`와 `<span class="zdp-icon zdp-icon--md zdp-icon-button__spinner" aria-hidden="true"></span>`를 둔다. `sm`은 세 요소의 크기 클래스를 모두 `--sm`으로 맞춘다. 완료하면 `data-loading`·`disabled`·`aria-busy`를 제거하고 `aria-disabled="false"`로 갱신한다. CSS는 모양만 제공하므로 상태 갱신과 동작 차단은 소비 앱에서 함께 처리한다.

ConfirmAction은 중요한 액션을 밀기 또는 길게 누르기로 확인하는 표면이며 `onconfirm` 콜백만 전달한다. resting/hover/active/confirmed 상태는 outer border가 아니라 tonal surface, 진행 fill, thumb 색으로 구분하고 keyboard focus와 forced-colors에서만 의미 경계를 복원한다. 결제, 삭제, 권한, 환불 판단과 서버 요청은 소비 앱이 계속 소유한다.

포인터·키 입력 없이 발생한 click도 확인·취소 버튼을 여는 경로로 지원한다. 첫 click은 `onconfirm`을 호출하지 않고 취소 버튼으로 포커스를 옮긴다. 확인 버튼을 활성화하면 한 번만 실행하고, 취소 버튼이나 그룹 안에서 누른 Escape는 실행 없이 원래 버튼으로 포커스를 돌린다. Dialog 같은 오버레이 안에서는 이 Escape가 확인 단계만 닫고, 그룹 밖의 Escape는 오버레이의 닫기 규칙을 따른다. `confirmLabel`(기본 `Confirm`)과 `cancelLabel`(기본 `Cancel`)은 소비 앱의 언어로 전달한다. 길게 누르기·슬라이드 완료 뒤의 포인터 click은 추가 확인 단계를 열지 않으며, `disabled`·`pending`으로 전환되면 열린 단계도 닫힌다. 이 단계는 `aria-expanded`·`aria-controls`로 연결된 인라인 그룹이며 모달이 아니다. Svelte 소비처는 내부 Button을 함께 사용하고, framework-neutral 개별 CSS 소비처는 확인·취소 버튼에 Button CSS도 적용한다.

ConfirmAction의 `pending` prop은 `boolean`이고 기본값은 `false`다. `true`로 바뀌면 진행 중인 밀기·길게 누르기, 확정 상태, progress fill, 예약된 타이머를 즉시 초기화하고 native `disabled`, `aria-disabled="true"`, `aria-busy="true"`, `data-pending="true"`를 노출한다. 이때 thumb의 화살표는 `currentColor` 2 CSS px `.zdp-confirm-action__spinner`로 교체되어 1초 주기로 회전하고 `prefers-reduced-motion: reduce`에서는 회전만 멈추며, progress fill을 채우거나 성공 색·`completeLabel`로 넘어가지 않는다. 처리 중 label·hint는 `pendingLabel`(기본 `Processing`)·`pendingHint`(기본 `Please wait`)로 교체되고 요청 시작·완료·오류 처리는 소비 앱이 계속 소유한다. 이 prop은 Promise를 받지 않고 비동기 흐름을 안에서 처리하지 않으며, `false`로 돌아오면 확정 전 확인 문구로 복원된다. Framework-neutral markup은 `<button class="zdp-confirm-action zdp-confirm-action--primary" data-pending="true" disabled aria-disabled="true" aria-busy="true">` 안에서 thumb 안에 `aria-hidden="true"`인 `<span class="zdp-confirm-action__spinner" aria-hidden="true"></span>`를 두고 label·hint 텍스트를 대기 문구로 함께 바꾼다. 대기가 끝나면 `data-pending`·native `disabled`·`aria-busy`를 제거하고 `aria-disabled="false"`로 갱신하며 문구를 되돌린다. 별도로 비활성화한 버튼만 `data-disabled="true"`로 구분한다.

CommandField는 검색 입력의 label, frame, focus-within, shortcut keycap, help/error id, `ariaKeyShortcuts`, `ariaAutocomplete`, result id 연결, 입력 keydown callback만 제공하며 검색 인덱스, 결과 정렬, command palette, 라우팅, 권한 판단은 소비 앱이 계속 소유한다. `ariaAutocomplete`, `ariaControls`, `ariaExpanded`, `ariaActivedescendant` 중 하나를 전달하면 입력은 `combobox` 역할과 기본 `aria-expanded="false"`를 함께 노출한다. 결과 목록, keyboard dispatcher, command 실행 상태는 소비 앱이 계속 소유한다.
Combobox는 검색 가능한 단일 선택의 label, input frame, listbox, active option, disabled option skip, hidden submitted value만 제공한다. 사용자가 query를 직접 편집하기 전에는 초기 `value`와 비동기로 도착하거나 label이 바뀐 option을 표시 query에 동기화한다. 사용자가 선택 label을 편집하면 hidden submitted value를 즉시 비우고 `onValueChange('', null)`을 호출한다. `required`는 임의 입력 문자열이 아니라 실제 option 선택을 검증하며 기본 문구는 `selectionRequiredText`로 바꿀 수 있다. 검색어를 입력하면 활성 후보를 비우고, 방향키로 후보를 고른 뒤 Enter를 누르거나 직접 클릭할 때 선택한다. 목록이 열려 있어도 Home과 End는 입력 커서를 이동한다. IME 조합 중 Enter와 방향키는 선택이나 이동으로 처리하지 않는다. focus가 root 밖으로 나가거나 root 어디서든 Escape를 누르면 listbox를 닫고, 열린 상태에서 `disabled` 또는 `readonly`로 전환돼도 listbox와 dismiss layer를 즉시 닫는다. 목록 위치 계산은 내부 Floating UI DOM adapter가 담당하며 입력창 폭과 가용 높이에 맞춰 위·아래 배치를 보정한다. 창 크기와 스크롤 변경을 추적하고 닫힘·unmount 때 listener와 observer를 정리한다. 자동 portal을 쓰지 않고 기존 DOM을 유지한다. keyboard active option은 페이지를 움직이지 않고 panel의 보이는 영역으로 스크롤한다. 기본 input/listbox/option ID는 SSR과 hydration에서 안정적이며, 소비 앱이 명시적인 `id`를 전달하는 계약도 유지한다. light DOM과 stylesheet가 설치된 open shadow root에서 composed click path를 기준으로 자체 input/toggle/option 입력과 실제 outside click을 구분한다. 실제 필터링, async search, command 실행, 권한 판단은 소비 앱이 계속 소유한다. 단순 상태 선택은 native `Select`를 유지한다. `appearance: base-select`를 지원하는 브라우저에서는 picker surface, option 사이의 2 CSS px 간격과 각 option 안쪽의 2 CSS px inset, 선택 checkmark의 논리 inline-start 4 CSS px 여백, hover와 selected option, 공통 화살표가 ZDP theme token과 spacing 계약을 따른다. 닫힌 Select와 Combobox는 같은 SVG, 20 CSS px 크기와 inline-end 12 CSS px 여백을 사용하며 브라우저 기본 picker icon은 숨긴다. 지원하지 않거나 forced-colors가 활성화된 환경에서는 native 동작과 사용자 색상 강제를 유지한다. 사용자가 입력으로 후보를 좁히는 단일 선택일 때만 Combobox를 쓴다.

Radio group은 부모의 단일 `string | null` 값을 각 Radio의 `selectedValue`에 bind한다. DOM checked 상태는 `selectedValue === value`로 계산되고 선택 변경이 같은 부모 값으로 전파된다. 개별 `checked` prop은 두 상태 정본을 만들기 때문에 제공하지 않는다.

Radio와 Checkbox의 기본 정렬은 여러 줄 라벨의 첫 줄을 따른다. 배지나 아이콘이 포함된 짧은 선택지는 상위 요소에 `--zdp-choice-align-items: center`와 `--zdp-choice-mark-offset: 0px`를 함께 지정해 원·체크 표시와 라벨을 세로 중앙에 맞춘다. 높이가 다른 배지를 붙여도 픽셀 단위 위치 보정이 필요하지 않다.

Radio의 `invalid`는 개별 선택지의 오류 스타일을 표시한다. 오류 상태는 소비 앱의 `radiogroup`에 `aria-invalid`로 전달하고, 오류 문구는 그룹과 각 Radio의 `describedBy`에 연결한다. 개별 `radio`의 `aria-invalid`와 `aria-errormessage`는 WAI-ARIA 1.2에서 deprecated되었으므로 사용하지 않는다. [WAI-ARIA radio와 radiogroup](https://www.w3.org/TR/wai-aria-1.2/#radio)

```svelte
<div role="radiogroup" aria-label="선택" aria-invalid={invalid ? 'true' : undefined}
  aria-describedby={invalid ? 'selection-error' : undefined}>
  <Radio name="selection" value="a" bind:selectedValue {invalid}
    describedBy={invalid ? 'selection-error' : null}>옵션 A</Radio>
  <Radio name="selection" value="b" bind:selectedValue {invalid}
    describedBy={invalid ? 'selection-error' : null}>옵션 B</Radio>
</div>
{#if invalid}
  <ErrorText id="selection-error">옵션을 선택해 주세요.</ErrorText>
{/if}
```

Kbd와 ShortcutHint는 `/`, `?`, `Enter`, `Esc`, `ArrowUp`, `ArrowDown`, `Ctrl/⌘+Enter` 같은 키캡 힌트만 제공한다. 실제 keydown dispatcher, command palette, 검색 focus 이동, 단축키 안내, 선택, 닫기, 파일 이동은 소비 앱이 소유한다. `ariaKeyShortcuts`와 `aria-keyshortcuts`는 실제 단축키가 동작하는 Button, IconButton, Link, CommandField에만 붙인다. 소비 앱의 전역 단축키 dispatcher는 `shouldZdpIgnoreShortcutEvent`, `isZdpTextEntryTarget`, `isZdpBrowserReservedShortcut`, `zdpShortcutRecommendations`, `zdpShortcutReservedExamples` 같은 shortcut policy helper로 입력창, IME 조합, 브라우저 예약 조합을 먼저 걸러낸다. `input, textarea, select, contenteditable`, `role="textbox"`, `role="searchbox"` 안에서는 전역 단축키를 꺼두고, `event.isComposing` 또는 `keyCode === 229`인 한국어 조합 입력도 무시한다. `Ctrl+K`, `Ctrl+S`처럼 Chrome과 브라우저가 기본 동작으로 가져가는 조합은 소비 앱에서 실제로 가로채고 검증한 경우가 아니면 예시나 UI 힌트로 보여주지 않는다.

Input, Textarea, Select는 `describedBy`에 하나 이상의 id를 연결할 수 있고 invalid 상태에서는 `errorMessageId`로 `aria-errormessage`를 연결한다. Input, Textarea, Select, Combobox, CommandField는 panel 배경, subtle 테두리, control 글자 크기·줄높이·모서리 토큰을 공유한다. 단일 행 기본 높이는 44 CSS px이며 sm을 지원하는 컴포넌트는 36 CSS px이다. focus는 같은 outline을 사용하고 invalid 상태는 danger 테두리와 `aria-invalid`, `aria-errormessage`, 연결된 ErrorText로 전달한다. readonly 표면과 disabled 투명도는 입력 가능 상태와 구분한다. Framework-neutral Select도 `.zdp-select-shell` 안에 native select와 `.zdp-select__arrow` 요소를 함께 배치한다. 에러 메시지 문구, 검증 조건, 제출 차단 여부는 소비 앱이 결정한다.
Switch도 `describedBy` id 배열과 `errorMessageId`를 통해 invalid 상태의 보조 설명과 에러 메시지를 native switch input에 연결한다.
Input과 Textarea의 `readonly` 상태는 제출과 포커스를 유지하는 읽기 전용 값에 사용한다. 권한 때문에 값을 바꾸면 안 되는지, 단순히 고정 식별자를 보여주는지는 소비 앱이 결정한다. Input은 문자열 `value`가 소유하는 text·search·email·password·url·tel·number·date·time·datetime-local·month·week만 허용한다. checked 상태는 Checkbox·Radio, FileList는 native file input, hidden form transport는 native hidden input이 각각 소유한다. CommandField의 type은 search 또는 text만 허용한다.

상위 개요와 금지 경계는 [docs/CONSUMER_CONTRACT.md](../CONSUMER_CONTRACT.md)를 따른다.


## 비동기 버튼과 폼

같은 작업을 시작하는 버튼은 `createZdpAction` 하나를 공유한다. 인스턴스는 화면의 작업 대상마다 만들고 컴포넌트를 제거할 때 해제한다. 폼에서는 클릭과 Enter 모두 제출 처리기를 거친다. 버튼 클릭에서 같은 요청을 다시 보내지 않는다.

```svelte
<script lang="ts">
  import { onDestroy } from 'svelte';
  import { Button, createZdpAction } from 'zdp-design-system';

  let { save, canSave, reportFailure } = $props<{
    save: (data: FormData, signal: AbortSignal) => Promise<'success' | 'error' | 'unknown'>;
    canSave: boolean | undefined;
    reportFailure: (error: unknown) => void;
  }>();
  const action = createZdpAction({ effect: 'write', eligible: () => canSave });
  onDestroy(action.dispose);
  $effect(() => { canSave; action.refresh(); });

  async function submit(event: SubmitEvent & { currentTarget: HTMLFormElement }) {
    event.preventDefault();
    const data = new FormData(event.currentTarget, event.submitter);
    try {
      await action.run(signal => save(data, signal));
    } catch (error) {
      reportFailure(error);
    }
  }
</script>

<form onsubmit={submit}>
  <input name="title" required />
  <Button type="submit" disabled={$action.disabled} loading={$action.busy}>
    {$action.state === 'pending' ? '저장 중…' : '저장'}
  </Button>
</form>
```

- `eligible()`은 동기 함수다. 확인 중은 undefined, 차단은 false, 가능은 true다. 입력값이나 권한이 바뀌면 refresh()를 호출한다. run은 실행 전에 조건을 다시 확인한다. 차단 상태에서 실행하거나 중복 제출하면 콜백을 호출하지 않고 undefined로 끝난다. 독립 버튼은 onclick에서 run을 호출한다.
- 성공은 success, 미실행이 확인된 거절은 error로 반환한다. 기본값은 두 결과 모두 조건을 다시 계산한다. 단발 작업은 autoRefresh를 false로 지정해 명시적인 refresh 전까지 잠근다. 저장 기준값은 success 반환 전 제출 당시 값으로 갱신한다.
- 이동을 시작하면 redirecting을 반환한다. pageshow로 복귀하거나 이동 실패가 확인되면 세션을 다시 확인하고 returned()를 호출한다. 일반 refresh로 이동 잠금은 풀리지 않는다. 제한 요청에는 { retryAt }으로 재시도 가능한 절대 시각을 밀리초로 전달한다. 기한이 지나면 조건만 재평가한다.
- 기본 제한 시간은 30초다. timeoutMs는 1부터 2147483647까지의 정수다. cancel()은 신호를 중단한다. run 호출부는 예외와 취소(AbortError), 시간 초과(TimeoutError)를 처리한다. 읽기 실패는 error, 쓰기 예외는 unknown이다. dispose()는 남은 타이머와 요청을 중단하며 진행 중인 run은 undefined로 끝난다. 외부 작업을 취소하거나 되돌리는 기능은 없다. 콜백 안에서 화면에 쓰기 전 signal.throwIfAborted()와 대상 일치 여부를 확인한다.
- 결과가 불확실하면 unknown으로 두고 별도 확인 버튼을 제공한다. 원래 실행을 조회해 resolve('confirmed'), resolve('notApplied'), resolve('inconclusive') 중 하나를 전달한다. 마지막 경우는 잠금을 유지한다. 새 화면에서도 확인할 작업이 남으면 unresolved를 true로 시작한다. 실행 ID 보관과 복구, 서버 중복 방지는 소비 앱이 담당한다.

## 입력 검증과 변경된 값만 저장하기

`createZdpForm`은 한 폼의 제출과 실행 상태를 함께 관리한다. 같은 폼에 별도의 전송 처리기를 중복 등록하지 않는다. 브라우저가 필수값, 이메일, 패턴과 선택 조건을 검사한 뒤 validate를 실행한다. 필드 이름을 키로 하는 오류 객체가 비었을 때만 submit을 호출한다.

```svelte
<script lang="ts">
  import { Button, ErrorText, Input, createZdpForm } from 'zdp-design-system';

  let { checkName, save, notify } = $props<{
    checkName: (name: string, signal: AbortSignal) => Promise<boolean>;
    save: (values: FormData, signal: AbortSignal) => Promise<'success' | 'error' | 'unknown'>;
    notify: (error: unknown) => void;
  }>();
  const profile = createZdpForm({
    effect: 'write',
    changesOnly: true,
    warnOnLeave: true,
    async validate(data, signal) {
      const errors: Record<string, string> = {};
      if (!await checkName(String(data.get('username')), signal)) {
        errors.username = '이미 사용 중인 이름이에요.';
      }
      return errors;
    },
    submit: save,
    onError: notify
  });
  const attach = profile.attach;
</script>

<form use:attach>
  <Input name="username" ariaLabel="사용자 이름" autocomplete="username" required
    invalid={!!$profile.errors.username} errorMessageId="username-error" />
  {#if $profile.errors.username}
    <ErrorText id="username-error">{$profile.errors.username}</ErrorText>
  {/if}
  <Button type="submit" disabled={$profile.disabled} loading={$profile.busy}>
    {$profile.validating ? '확인 중…' : $profile.busy ? '저장 중…' : '저장'}
  </Button>
</form>
```

- 설정 폼에서 changesOnly를 켜면 최초 연결 당시 값이나 마지막 저장 성공 시 제출한 값과 달라야 실행할 수 있다. 데이터를 늦게 불러온 경우 DOM 갱신 뒤 markClean()으로 기준을 정한다. 입력이 바뀌면 해당 필드의 오류만 지우고 진행 중인 검증을 취소한다. 검증 중에는 입력을 비활성화하지 않는다. 비활성 필드는 FormData에서 제외된다.
- 로그인은 changesOnly를 끈 기본값으로 둔다. 입력에 name과 autocomplete를 지정한다. 현재 DOM 값을 제출 직전에 다시 읽는다. 필드 이름에 맞춰 invalid와 errorMessageId를 연결한다. 서비스가 권한이나 값을 코드로 바꾸면 화면 반영 후 refresh()를 호출한다.
- 검증은 제출 시 한 번 실행한다. 입력 순서상 첫 오류로 포커스를 옮긴다. 한글 조합 중에는 제출하지 않는다. 일반 버튼과 동일하게 submit의 결과를 구분하고, unknown이면 별도 조회로 원래 처리 여부를 확인한 뒤 resolve를 호출한다. 네트워크 예외는 onError에서 안내한다.
- warnOnLeave는 미저장 편집 또는 미확정 전송이 있을 때 브라우저의 이탈 확인을 요청한다. 브라우저가 경고를 생략할 수 있고 앱 내부 라우팅은 별개다. 내부 이동은 앱에서 dirty, pending, unknown을 확인한다. 원래 폼이 제거되면 상태를 폐기하므로 새 화면에는 새 인스턴스를 사용한다.
