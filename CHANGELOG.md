# Changelog

## Unreleased

## 0.71.0

- Add createZdpAction for shared button and form execution, cancellation, redirects, retry deadlines and uncertain results.
- Add createZdpResource for refresh and offline states and createZdpToastQueue for timed status notifications.
- Add createZdpForm for native form validation, cancellable field checks, dirty tracking and unsaved changes.

## 0.70.0

- Restore focus to the action menu trigger when WebKit leaves focus on the document after a pointer click.
- Check keyboard navigation, dismissal, and focus restoration for critical overlays in WebKit.
- Verify the release tarball with generated Astro and SvelteKit starters, including production builds and browser smoke tests.

## 0.69.0

- Add CursorPagination for lists without a total page count, with keyboard focus preserved during loading and retry.
- Add an interactive server-page table example with sorting, page-scoped selection, and retry.

## 0.68.0

- Reuse Storybook visual baselines for the same pull request base and capture them with a locally served Korean test font.
- Verify granular CSS adoption in the Astro and SvelteKit starters.

## 0.67.4

- Keep Accordion trigger and panel IDs distinct when item keys differ only by trailing whitespace.
- Keep previous, current and total, and next together on narrow pagination controls.
- Increased hull contrast in square brand fallbacks so the ship reads at avatar size.
- Coalesce overlapping position refreshes for Combobox, Menu, Popover, and Tooltip while preserving the latest overlay placement.
- Look up the active Combobox option by ID when scrolling it into view, without collecting the entire rendered list.
- Require keyboard navigation or a click to choose a Combobox result after typing, and keep Home and End available for text editing.
- Hide gesture instructions when a confirmation completes.
- Synchronize the Combobox form with a newly chosen option before selection callbacks can submit it while the consumer updates the selection metadata.
- Clear the Combobox submitted value and update native validity before edit callbacks when typing invalidates a selection.
- Clear the submitted Combobox value and update native validity before notifying consumers that supplied selection metadata invalidated the selection.
- Synchronize the Combobox submission value and native validation before reporting that a form reset closed the listbox.
- Synchronize Combobox form values and native validity before notifying consumers of a selection.
- Improved the distinction between Skiff, Sloop, Galleon, and Flagship credit icons at 24px.
- Cancel active ConfirmAction holds with Escape before closing a surrounding dialog, and ignore the cancelled pointer's release click.
- Cancel a keyboard hold when its release is handled by an IME, while leaving the key event available to the IME.
- Preserve a keyboard confirmation hold when a different activation key is released.
- Cancel ConfirmAction's inline confirmation on Escape before dismissing an enclosing overlay, when the key is pressed inside the confirmation group.
- Follow the reading direction for ConfirmAction slide gestures, progress fills, and arrow indicators in right-to-left layouts.
- Cancel ConfirmAction when the primary pointer button is released while another button remains pressed.
- Restore keyboard focus when a Disclosure collapses with focus inside a nested shadow root.
- Added a Geist Sans-first English font stack with Manrope, Inter, Noto Sans KR, and system fallbacks.
- Keep controls inside closed details and content skipped by CSS out of modal Tab navigation.
- Give alerts and notifications distinct status icons and align notification actions with their text.
- Skip native form ownership refreshes for unrelated DOM updates, while continuing to track moved controls and changes to form associations.
- Refresh form-reset subscriptions only for controls affected by DOM moves or explicit form associations.
- Route shared form reset listeners to controls belonging to the form being reset.
- Refresh explicit form associations only when a referenced ID changes or a matching ID enters or leaves the DOM.
- Made copy-link and device-share actions easier to find by grouping and labeling them in inline share docks.
- Recalculate modal tab stops from current rendered visibility so app-level style changes cannot leave keyboard focus trapped on the wrong element.
- Ship an implementation guide and a discoverable documentation index for design-system consumers and coding agents.
- Restore background isolation if the app removes an inert attribute while a modal is open, and respect the app's updated state when the modal closes.
- Restore focus to the surviving trigger after closing stacked modals out of order, including when the removed trigger is inside a shadow root.
- Keep Dialog, Sheet, and TermSheet keyboard focus wrapping aligned with shadow-root and slot tab order.
- Keep Dialog, Sheet, and TermSheet background isolation aligned with their rendered paths through open shadow DOM slots, including slot reassignment.
- Restore focus when a controlled Popover closes while an editor inside a nested shadow root has focus.
- Report both errors and the backup path when package promotion and backup restoration fail.
- Reduce resting outlines on preference controls, notifications, disclosures, and inline content while keeping focus and high-contrast boundaries.
- Fit short tables to narrow containers, indicate horizontally scrollable columns, and align table tools with the table edge.
- Restore release files and fragments when release preparation fails partway through a local run.
- Restore modal background isolation when an open layer is detached and reinserted under an existing portal container.
- Resume interrupted GitHub release drafts by verifying existing assets, uploading missing files, and publishing only the complete release.
- Retry transient EPERM errors when promoting a completed package build, preserving the previous output if promotion still fails.
- Corrected the vector Rodisoft mark to match the approved PNG silhouette and margins.
- Preserve native Select defaults and form reset behavior when no value is supplied, while honoring explicit values including the empty string.
- End a split-pane drag when the primary mouse button is released while another button is still pressed.
- Restore split pane DOM state and remove event handlers when controller initialization throws, so retrying on the same elements works.
- Update only the split pane size and accessible value during drag and keyboard resizing, avoiding repeated writes to unchanged layout attributes.
- Restore StatusToast keyboard focus when deferred queue updates remove the focused dismiss control.
- Identify the current tab with a visible underline and stronger type.
- Preserve or restore keyboard focus inside nested shadow roots when tab panels change.
- Show keyboard-triggered tooltips when focus enters a nested shadow DOM trigger, while keeping Escape dismissal and focus restoration behavior.
- Replace incomplete form, sorting, pagination, and notification examples with runnable Svelte examples, and clarify when Astro controls need hydration.

## 0.67.3

- Keep Input, Textarea, Select, Combobox, CommandField, and surface-reset text-field focus rings inside their borders so clipping and scroll containers preserve all four edges, including Windows forced-colors mode.

## 0.67.2

- Index Accordion open and previous item IDs to avoid quadratic scans during server rendering and list updates, preserving item order, user choices, disabled defaults, and single/multiple mode behavior.
- Keep the package build lock until outstanding directory operations and rollback finish, reject overlapping operations on one transaction, and attempt lock removal even if handle closure fails.
- Allow retry when a CodeBlock clipboard request remains unresolved for 10 seconds, and ignore late results after retry, cancellation, content replacement, or unmount.
- Separate Combobox keyboard navigation calculation from event handling and state updates. Preserve input guards, opening callback order, directional endpoints, wraparound, and first-match selection without mutating caller options.
- Check the actual confirmation hold deadline before completing, including fractional durations. Isolate the clock and scheduler for deterministic tests and support cancellation without changing ConfirmAction props or slide/click behavior.
- Restore floating panel CSS fallback after failed or invalid position calculations, and prevent cancelled layout work from mutating panels. Keep finite nonnegative sizing across Combobox, Tooltip, Popover, and Menu.
- Invalidate modal focus caches for every attribute change inside observed trees, including consumer CSS selectors using id, data-* or aria-expanded. Hidden controls leave the Tab order immediately and rejoin when shown, including inside open shadow roots.
- Batch native form reset synchronization into one deferred task per reset event instead of one timer per input. Preserve cancelled resets, control teardown, callback order, and error isolation across controls.
- Stop Storybook preview URL resolution on GitHub API outages or invalid metadata instead of silently replacing custom domains with a guessed address. Reuse bounded GET retries with preserved causes and cancellation; retain the default URL fallback only for HTTP 404.
- Stop GitHub release creation when its existence lookup fails instead of treating all failures as absence. Bound authenticated GET reads and retry only transient reads, preserve causes and cancellation, and keep release creation to one time-limited invocation.
- Separate modal background isolation planning from DOM observation and mutation while preserving shadow-root handling, detached-layer recovery, and ownership of preexisting inert attributes.
- Fail npm publication preflight on registry outages instead of treating errors as an unpublished version. Bound GET lookups with deadlines and exponential retries, preserve causes and cancellation, and keep publication to one attempt with a deadline and network retries disabled.
- Verify published npm artifacts from one bounded metadata read instead of suppressing separate lookup errors. Preserve failure causes and cancellation, retry transient reads and visibility lag with capped exponential backoff, and fail immediately on mismatched artifacts.
- Index radio groups during focus traversal to avoid quadratic candidate scans. Preserve DOM and tabindex ordering, independent form and shadow-root groups, and immediate updates after silent selection or form-owner changes.
- Serialize release artifact writers per output directory with an exclusive filesystem lock, and clean temporary staging and lock resources on setup failure, cancellation, and generation errors.
- Apply text selection tokens when importing foundation.css without the surface reset, and keep themed select popups at a stable scrollable height.
- Center inline icon actions and provide shared feedback/control row layouts with transparent retry icon guidance and accessible action names.
- Release split-pane pointer capture, pending frames, and document text-selection locks when drag rendering or resize callbacks throw. Preserve the original error and allow subsequent drags to start normally.
- Separate split-pane keyboard size calculation from DOM events and controller mutations. Preserve direction, Shift steps, constrained endpoints, input guards, and resize callback order while calculating each keyboard request from one immutable layout snapshot.
- Share split pane layout defaults and immutable calculations between server rendering and the controller, and reuse resize projections without changing size bounds or callback order.

## 0.67.1

- Align Radio and Checkbox indicators with the first label line across font sizes and wrapped labels, and center the Checkbox check glyph.
- Use a filled, borderless secondary Button in Svelte and shared CSS, with darker hover and pressed backgrounds in light and dark themes.

## 0.67.0

- Added an explicit confirm/cancel step for click-only ConfirmAction activation, with customizable labels, focus recovery, and protection against clicks following completed hold or slide gestures.
- Fixed one outside pointer gesture dismissing both a nested Menu and its parent Popover while preserving the outside target's click and focus.
- Restored Menu trigger focus after a parent closes the bound open state, without overriding deliberate outside focus or a quickly reopened menu in light DOM and open shadow roots.
- Fixed ResizableSplitPane to initialize an omitted size from defaultSize while preserving explicit sizes and user resizing.

## 0.66.0

- Remove hidden Tooltip content from layout so long labels do not create horizontal scrolling on narrow screens. Keep hover, keyboard focus, Escape dismissal, and framework-neutral CSS behavior aligned.
- `src/styles/components.css` is now generated from the Svelte component `<style>` blocks in the order declared by `scripts/component-style-order.ts`; shared utility classes that do not overlap a component stay in `src/styles/component-utilities.css`, shared forced-colors overrides live only in `foundation.css`, and the duplicate `component-parts/*.css` fragments plus the component-parity parser check are removed.
- Compile the library with `@sveltejs/package` to publish `.js`/`.d.ts` modules and `.svelte`/`.svelte.d.ts` components. Add declaration-backed component subpaths and replace raw TypeScript helper type targets while preserving runtime, CSS and asset import paths.
- Adjust the package file-count budget from 260 to 360 for the declaration files (345 files measured versus 252 before). Keep every byte-size budget unchanged; the new tarball is smaller despite the additional type entries.
- Migrate the remaining components to Svelte 5 Runes with snippet and callback props. Consumers should use Svelte 5 snippet props for named content and callback props such as `oninput` instead of legacy component event directives. Share Dialog, Sheet and TermSheet focus trapping, restoration and transition cancellation so closing before the next tick cannot move focus into a closed modal.
- Share Floating UI positioning and clipping boundaries across Combobox, Tooltip, Popover and Menu. Remove the Bits UI runtime dependency and its focus/dismissal workarounds while retaining ZDP keyboard, dismissal and existing-DOM placement behavior.
- Make the default `styles.css` entry compose `foundation.css` and `components.css` without CDN requests. Webfonts, including Noto Sans KR, now require the optional `locale-fonts.css` or consumer-hosted font faces. Pin the optional Noto Sans KR CDN import to 5.3.0 and keep shared forced-colors rules in foundation only.

## 0.65.0

- Adopt Bits UI as the internal headless implementation for Menu behind ZDP-owned props, classes, tokens, and named slots, keeping the existing `ZdpMenuItem` public type, Root public props and callbacks, and panel placement CSS unchanged.
- Close Menu on outside pointerdown, and close it with an `onfocusout` plus `flushSync` scope cleanup when focus moves outside programmatically. It previously stayed open until the outside click completed.
- Document the internal adoption and the Astro Svelte-island requirement for interactive menus, and record the Bits UI 2.19.5 MIT notice.
- Adopt Bits UI `Popover` (`Root`, `Content`) as the internal headless implementation for Popover, keeping the consumer-defined trigger, default legacy slot, public props, `.zdp-popover*` classes, tokens, and `role` (`null`/`group`/`dialog`) unchanged with no product-facing markup change. Automatic floating placement is now supported, and there is still no automatic DOM portal.
- Keep the existing shared dismissal stack, `closeOnEscape`/`closeOnOutside` opt-out, trigger focus behavior, and static Astro placement CSS. Bits' own dismissal and focus loop are turned off, so Popover still closes on the outside click rather than on Menu's pointerdown.
- Reuse the existing `bits-ui` 2 runtime dependency instead of adding a new one, extend the packed Astro consumer fixture to `static`, `menu`, and `popover` pages, and record the `browser:popover:check` verification command.
- Remove the reserved spinner space from idle Button controls. Keep labels centered and add spinner space only while loading, including framework-neutral CSS consumers.
- Add Button loading state with readable labels and native disabled behavior to block repeated actions. Omitting loading or passing `false` keeps the normal button width with no reserved spinner slot. The spinner takes space only while `loading={true}`, without changing the label or height. Support static Astro CSS and reduced motion.
- Remove the empty icon space from idle CodeBlock copy buttons. Show pending feedback only for slower clipboard writes and keep recognizable success or failure icons and labels visible for 2.2 seconds.
- Show a localized copying label and spinner while CodeBlock waits for the clipboard. Prevent repeated writes, retain success/failure and retry feedback, and keep stale-result protection, reduced motion and static CSS aligned.
- Position Combobox lists with Floating UI while retaining the existing selection, filtering, keyboard, IME, form and public API contracts. Flip above the field when necessary and limit long lists to available space.
- Keep the list in the existing DOM without automatic portalling. Track scrolling, resizing and anchor movement, and scroll the active option inside the list without scrolling the page.
- Add viewport, RTL, long-list, active-option, resize, scroll and packed Astro island regression coverage while preserving static CSS consumption.
- Add controlled ConfirmAction pending state with separate processing labels and a spinner. Cancel confirmation timers, prevent repeated actions until the consumer clears pending, and support reduced motion and static CSS.
- Share the Select/Combobox chevron with Menu, Disclosure, and Accordion, including the same size, color, logical end inset, and forced-colors visibility. Disclosure rotates the chevron to indicate expansion.
- Use shared size-specific Button padding and explicit action box sizing/typography. Prevent disabled compound fields from changing their resting surface on hover.
- Extend rendered consistency checks to action/navigation controls and verify the SVG asset and static fields through a packed Astro consumer.
- Unify Input, Textarea, Select, Combobox, and CommandField around shared field surface, border, typography, radius, height, and padding tokens. Keep invalid, readonly, disabled, and focus states distinct.
- Use one packaged SVG indicator for Select and Combobox in both native-select browser paths and framework-neutral CSS, with the same size and logical edge inset.
- Verify rendered control geometry in nested light/dark themes and LTR/RTL alongside native input and Combobox interaction regressions.
- Separate hover, pressed and selected surfaces from ordinary panel/raised backgrounds in both Quiet Ivory themes. Keep filled actions stable, preserve focus and disabled states, and strengthen loading indicators without adding borders. Apply the same interaction styles to Svelte and shared CSS consumers.
- Detect clipping ancestors that contain fixed Menu and Popover panels, including transform and paint containment. Pass their bounds to the existing Bits UI positioning engine so long panels resize and scroll inside their parent boundaries.
- Preserve ordinary fixed positioning outside untransformed overflow containers, public props, original DOM placement, dismissal, focus return, and Astro paths.
- Add browser regressions for hidden and scrollable transformed parents and paint containment, checking both geometry and actual pointer visibility.
- Align publication checks with the adopted Floating UI major 1 dependency and keep its imports confined to the Combobox positioning adapter.
- Allow packed-consumer verification to fetch runtime dependencies when a fresh npm cache has no local copy, while preferring cached packages when available.
- Add IconButton loading state with an inherited-color spinner, stable dimensions and accessible names, native action blocking, reduced-motion support and matching static CSS.
- Add theme-aware interaction hover, pressed and selected color tokens, with foreground contrast checks for both themes. Keep surface colors separate from temporary interaction states.
- Use Bits UI DropdownMenu Content behind the existing Menu API to flip and shift panels inside the viewport. Preserve logical alignment when there is room, use ZDP spacing, and cap long menus to the available space.
- Keep the panel inside its original Menu DOM tree with no automatic portal, preserving dismissal, focus return, native Tab exit, named trigger slots, and Astro's Svelte island/static CSS boundary.
- Add corner, RTL/alignment, long-menu, resize, anchor movement, scroll-container, SSR, and packed Astro regression coverage.
- Refine compact Quiet Ivory surfaces: reduce nested large padding in narrow containers, wrap pagination actions, and simplify redundant navigation and empty-state borders. Contain hidden sort-direction text inside its button so wide tables do not expand the page. Preserve keyboard focus and equivalent Svelte and Astro/shared CSS styles; check every mobile Storybook story for page overflow and clipped pagination actions.
- Split package and preview checks into focused modules while preserving validation order and the public package surface.
- Split the consumer contract into purpose-based documents under `docs/consumer-contract/`, keeping the overview, section anchors, semver guidance, and prohibition boundaries in `docs/CONSUMER_CONTRACT.md`.
- Keep the same Overview examples and interactions in separate light/dark panels with shared preview styles.
- Use Noto Sans KR for Korean text and the default sans/display stacks, with its variable webfont loaded by `styles.css` and `locale-fonts.css`.
- Use Bits UI Popover Content behind the existing API to flip and shift panels within the viewport. Retain logical alignment when space permits, resolve gaps from ZDP tokens, and scroll long content within available dimensions.
- Preserve custom triggers, named slots, roles, native Tab order, dismissal opt-outs, focus return, and Astro's static CSS and Svelte island paths without introducing an automatic portal.
- Cover viewport corners, RTL, alignment, long content, resize, anchor movement, scrolling, SSR hydration, and the packed Astro consumer.
- Keep keyboard focus and invalid borders visible during hover and press, including native fields, choice controls and confirmation holds. Prevent disabled split-pane handles from acquiring hover colors and synchronize Svelte and shared CSS styling. Add a light/dark form validation gallery.
- Distinguish indeterminate Progress from completion with a short moving segment, mirrored for RTL. Reduced-motion users receive a centered static segment. Keep Svelte and framework-neutral CSS behavior aligned.
- Unify Svelte components and shared Astro CSS around Quiet Ivory: inverse primary actions, outlined secondary actions, soft selected rows and tabs, brass choice indicators, and framed floating panels. Resolve colors within each theme, including light sections nested in dark pages, while retaining Noto Sans KR, control geometry, focus indicators, and existing APIs.
- Apply the Quiet Ivory palette throughout shared tokens: ivory surfaces, warm cocoa text, restrained brass accents, and matching warm charcoal dark surfaces. Keep sRGB fallbacks and OKLCH colors equivalent, and preserve readable field borders, text, status, selection, and focus contrast in both themes.
- Simplify feedback and document surfaces: use a soft callout surface and semantic status marks, keep neutral notification boundaries, and remove redundant frames from table toolbars, inline code, copy actions, and hover states for sorting and dismissal. Preserve keyboard focus, hit targets, warning semantics, and equivalent Svelte/shared CSS styles.
- Allow npm's registry processing to finish before verifying the already published package, source commit and integrity.
- Use shared hover, pressed and selected colors for customizable native Select options in both themes. Keep selected options stable during interaction and exclude disabled options, including disabled option groups, from hover and press highlighting. Preserve native selection and the static CSS entry.
- Give native Select options comfortable block and inline padding and a shared control-height minimum. Inset the picker contents and separate option group labels from preceding items and their first option. Keep Svelte and static CSS consumers consistent.
- Align native Select popup surfaces, borders, and option corners with Combobox in both themes while preserving option spacing, native keyboard behavior, and static CSS support.
- Make Skeleton's animated option gently pulse its opacity. Disabling animation or enabling reduced motion retains a clear static placeholder without dimming or changing its layout. Keep Svelte and static CSS behavior aligned.
- Use background and text colors to distinguish selected text sizes, languages, segments, tabs, and page links without an extra selected border. Preserve control geometry, keyboard focus indicators, forced-color states, and matching framework-neutral CSS.
- Rotate Spinner at a steady speed while preserving its 2px border and dimensions. Disable rotation with reduced motion, with the same behavior for Svelte and static CSS consumers.
- Increase Spinner borders from 1px to 2px for clearer visibility at every size in both themes. Keep the outer dimensions and Svelte/static CSS appearance consistent.
- Keep danger buttons filled during hover and press in both themes, with subtle tone changes and a stable contrasting label. Apply the same styles to Svelte and shared CSS consumers.
- Increase the resting underline of text buttons and matching navigation links to 2px in both themes, keeping the 3px hover, pressed, and keyboard-focus emphasis. Apply the same styling to Svelte and static CSS consumers.
- Distinguish primary confirmation progress from its track in light and dark themes using the accent fill, and keep hint text readable over the filled area. Preserve hold, slide, cancel and completion behavior in Svelte and shared CSS.

## 0.64.1

- Combobox에 빈 ID나 공백 ID를 전달해도 기본 입력 ID를 생성해 라벨 연결과 SSR·hydration 식별자를 유지한다.

- Combobox에서 빈 문자열 옵션 ID도 활성 옵션으로 처리해 키보드 이동과 `aria-activedescendant` 참조를 유지한다.
- Combobox에서 선택 메타데이터를 명시적으로 무효화하면 연결된 값과 폼 제출 값도 비웁니다.
- Combobox에서 알 수 없는 기존 선택값을 가진 상태로 검색어를 수정하면 제출용 ID를 지우고 소비 앱에 변경을 알린다.
- Refresh Svelte, Storybook, Vite and accessibility tooling, and include the visible Escape label in the tooltip example's accessible name.
- Preserve distinct blank, whitespace, and malformed Unicode item keys in DOM IDs, and use unique component IDs when explicit prefixes are blank.
- IME 조합 중 방향키와 Home/End를 눌러도 탭·선택 컨트롤의 포커스와 선택값이 이동하지 않습니다.

## 0.64.0

- Generate SSR-stable, instance-unique Accordion trigger and panel IDs so repeated item IDs across separate accordions keep their accessibility references local.
- Compare legacy and rune prop bindings consistently and read the fallback value inside $bindable when checking public API compatibility.
- Wrap long CodeBlock titles, language labels, and captions within narrow containers while preserving code scrolling.
- Clear CodeBlock copy feedback when its content changes, ignore stale clipboard completions, and avoid scheduling feedback timers after unmount.
- Preserve external Combobox query replacements and clears while synchronizing initial selection labels during SSR and hydration.
- Preserve native text selection and consumer shortcuts for modified Combobox arrow and Enter keys.
- Preserve native cursor movement and text selection for modified Home and End keys in editable Combobox inputs.
- Preserve known Combobox selections when search candidates change, and add optional selectedOption metadata for authoritative labels, disabled state, and required validation independent of the result list.
- Associate CommandField labels with stable input IDs, keep clear controls outside the label, and propagate clear input events across shadow roots.
- Include open shadow roots and slotted controls in modal focus navigation, refresh the cache for shadow mutations, and skip visibility: collapse controls.
- Ignore IME composition key events in ConfirmAction so Enter and Space cannot start confirmation holds during composition.
- Ignore repeated Enter and Space keydown events so a held key cannot confirm again after the completion state resets.
- Ignore unrelated pointer movements, releases and capture loss during slide or hold confirmation.
- Return focus from collapsed Disclosure content to its trigger, or its container when disabled, without overriding consumer focus moves.
- Skip blank Tooltip content and description references, releasing the dismiss layer when content is cleared so parent overlays receive Escape.
- Suppress global shortcuts while editing controls adopted into another document, including iframe inputs and contenteditable descendants.
- Show avatar initials when an image fails, preserve its accessible label, and retry image rendering after the source changes.
- Cancel an in-progress confirmation hold when its effective duration changes so timer completion and visual progress stay consistent; a new hold uses the new duration.
- Keep confirmation holds from firing immediately for non-finite or overflowing durations; use the default for non-finite values and cap timer delays safely.
- Preserve modal background isolation for elements and shadow roots adopted into iframe documents, and restore focus to the control inside the focused frame.
- Use actual control identity for roving keyboard navigation across iframe realms, preserving focused-item movement and RTL behavior.
- Hold an exclusive package build lock across recovery, staging, promotion, and cleanup so overlapping builds cannot remove each other's output.
- Refresh pagination links and accessible labels when consumer-provided resolver callbacks change, including transitions between links and buttons.
- Align package label contract validation with the reactive pagination label markup.
- Clamp pagination inputs to safe integers and bound sibling iteration so very large finite page counts cannot stall rendering.
- Recover focus to the current enabled selection when a focused tab is removed or disabled, and retain list focus when all tabs become unavailable.
- Preserve the resetting form before shadow-root event targets are cleared so form bindings and submitted Combobox values restore correctly.
- Keep tab button identity tied to each item ID so selection and focus stay on the same item when consumers reorder tabs.
- Restore initial native form defaults and synchronize Input, Textarea, Select, Checkbox, Switch, Radio, CommandField, and Combobox bindings after uncancelled form resets.
- Keep LocaleSwitcher options in a horizontally scrollable surface with space for keyboard focus outlines in narrow containers.
- Recover keyboard focus when an open Menu's focused item is removed or disabled, keep empty menus navigable, and preserve focus deliberately moved outside.
- Keep modal background isolation current when sibling controls are inserted or moved, including open shadow roots, and stop observing after the final modal closes.
- Refresh modal tab stops on owner-window and visual viewport resize, including media-query changes that leave the panel dimensions unchanged.
- Keep form reset binding synchronization working when existing forms move across shadow roots or documents, while preserving cancelled resets.
- Add native form constraints, mobile keyboard hints, accessible labels, and input/change/focus/blur/keydown callbacks to Input and Textarea.
- Keep fixed StatusToast stacks inside viewport safe areas and allow scrolling to read or dismiss every notification.
- Leave Escape events during IME composition to the text editor instead of dismissing a modal or selection list; preserve regular Escape dismissal after composition ends.
- Give PageHeader titles responsive page title typography by default in both Svelte and shared CSS.
- Apply Popover alignment along the perpendicular axis so left and right placements remain beside their triggers in component and shared CSS.
- Restore Popover focus to elements from its own document, including iframe surfaces mounted by a parent-window runtime, while preserving outside-click focus.
- Recover focus from Popover content closed through its bound open state, preserving deliberate focus moves and explicit close(false) behavior.
- Render the first enabled LocaleSwitcher and TextScaleControl option during SSR when the requested value is missing or disabled, preserving the initial keyboard entry point through hydration.
- Preserve modified browser navigation keys in selection controls and menus without changing selection or focus.
- Document group-level Radio validity and error descriptions without deprecated per-radio ARIA attributes.
- Follow changes to form ownership and DOM roots so reassociated controls keep reset bindings and submitted values synchronized.
- Synchronize documented consumer version ranges during release preparation and include those documents in release artifact integrity checks.
- Restore the initial Select value on form reset even when its options load or are replaced after mount, while preserving cancelled resets.
- Recover focus in locale, text-scale and segmented selection controls when focused options become disabled or are removed, without overriding deliberate external focus moves.
- Exclude shadow focus scopes whose hosts have an explicit negative tabindex, keeping modal Tab wrapping aligned with browser navigation.
- Protect actual editable targets, including plaintext-only editors and inherited editability, while respecting non-editable islands and keyboard events from open shadow roots or embedded documents.
- Add ascendingLabel, descendingLabel, and unsortedLabel to localize SortHeader state announcements while retaining existing English defaults and ariaLabel overrides.
- Derive SortHeader accessible names from visible slot labels and visually hidden sort direction while retaining explicit ariaLabel overrides.
- Preserve the initiating split-pane drag when simultaneous primary pointers arrive, preventing leaked document text-selection locks.
- Render default Tabs and SegmentedControl selections and initial Combobox labels during SSR while preserving explicitly edited search text.
- Recover focus on the selected tab when focused panel content disappears, while preserving visible content focus and deliberate consumer focus moves.
- Synchronize TableToolbar density changes and enabled fallbacks with parent bindings so controls and tables use the same density.
- Expose ThemeToggle as an ordinary action button with a changing accessible label, avoiding a conflicting pressed state.
- Recover focus on neighboring StatusToast dismiss controls after removing a focused notification, while preserving consumer focus choices.
- Wrap long Toast and StatusToast titles within their notification width without covering dismiss controls.
- Keep Tooltip explanations visible when hovered and briefly while crossing from the trigger, while preserving Escape dismissal and cleanup when leaving or unmounting.
- Synchronize Tooltip focus after slot updates so replacing focused triggers does not cause reactive mutation errors or leave stale tooltips visible.

## 0.63.0

- Added localized Combobox labels and viewport-aware long Tooltip text.
- Fixed modal radio focus, reduced shared stylesheet maintenance cost and enforced base layout parity.
- Expanded accessibility coverage across themes and viewports, waiting for completed stories rather than fixed delays.
- Integrated granular CSS exports, public API guards, package budgets and Storybook Pages delivery from main.
- Updated compatible dependencies and replaced literal version checks with semantic compatibility probes.

## 0.62.0

- Added opt-in `foundation.css` and per-component `components/<Component>.css` package exports for Astro, static HTML, and other framework-neutral consumers while preserving the existing `styles.css` compatibility entry.
- Added a base-commit public API compatibility guard that accepts either a sufficient direct version bump or a newly declared release fragment, keeping feature pull requests aligned with release preparation.
- Added release change fragments and an automatically refreshed release pull request that prepares package versions and changelog sections without weakening the explicit tag-triggered npm publishing boundary.

## 0.61.11

- Validate installed accessibility dependencies using semver compatibility rather than exact manifest range strings.
- Cover raised minima, equivalent comparator ranges, pins, minor-only ranges and unsupported major/prerelease versions.

## 0.61.10

- Replaced fixed runtime audit delays with bounded story completion, font, image and animation readiness checks.
- Added a delayed asynchronous play regression to prove audits wait for story completion.

## 0.61.9

- Added desktop/mobile and light/dark runtime accessibility scenarios for every story.
- Added a long-label form story and checked label overflow alongside axe results.
- Corrected dark-mode contrast for Layout story section labels using the strong text token.

## 0.61.8

- Extended shared-style parity to base layout declarations and combined repeated selectors in cascade order.
- Aligned card/AdSlot child constraints, card-header shrinking, menu sizing and tab alignment with component styles.
- Scoped Checkbox and Radio indicator rules by their existing component variants.

## 0.61.7

- Split shared CSS authoring into five ordered fragments below 40 KB and verify the generated aggregate before preview or package builds.
- Preserved the published stylesheet path and cascade, and excluded authoring fragments from the package output.

## 0.61.6

- Wrapped long Tooltip text and adjusted visible Svelte tooltips at viewport edges, including resize and scroll updates.
- Added narrow-viewport checks for all four placements and retained Escape dismissal.

## 0.61.5

- Added optional Combobox listboxLabel, openLabel and closeLabel overrides while preserving existing defaults.
- Verified localized toggle/listbox names in the browser and aligned Korean form stories.
- Fixed the toggle reopening its list while returning focus to the input after closing.

## 0.61.4

- Fixed modal Tab wrapping after keyboard or programmatic radio selection changes while retaining cached visibility checks.
- Added real-browser regression coverage for selected radio tab stops and silent checked-property updates.

## 0.61.3

- Updated Vite to 8.3.0, Node types to 26.5.1, and compatible transitive build and Storybook dependencies.

## 0.61.2

- Added repository-local semantic navigation for Menu interaction, shared roving focus, and overlay dismissal, without changing component behavior or public props.

## 0.61.1

- Refreshed compatible dependencies, including Storybook 10.6, Svelte 5.57, Vite 8.2.2, and Playwright 1.63.
- Allowed stable updates within the existing major versions for previously exact development dependencies; retained TypeScript 6 for framework compiler API compatibility.
- Fixed shell-free npm invocation on Windows for release tarball and packed-consumer verification.

## 0.61.0

- Added an optional localized clear label and keyboard-reachable clear action to `CommandField`, while suppressing inconsistent browser-native search cancellation controls.
- Centralized disabled-control opacity in a reusable token and aligned input autofill, native adornment suppression, and select-arrow rendering across component and bundled CSS surfaces.
- Kept release-artifact and packed-consumer checks compatible with both npm 11 array and npm 12 package-keyed `npm pack --json` output.

## 0.60.0

- Removed the TermSheet detail-page action, including the `canonicalPath` term field and `detailLabel` component prop, so sheets end with the explanation content instead of a permanent related-screen link.

## 0.59.1

- Isolated npm trusted-publishing OIDC permission to the minimal publish job and verified the prepared tarball before publication.
- Made generated DOM ids deterministic and non-throwing for malformed UTF-16 input across shared components.
- Removed the remote Pretendard stylesheet from the default token CSS path; optional font entries remain explicit consumer choices.

## 0.59.0

- Added the approved Rodisoft `rodi` company mark as a scalable SVG source and a 1254 px PNG fallback with package exports, manifest hashes, Storybook review, and asset-integrity checks.

## 0.58.5

- Increased the spacing between Badge status dots and their labels without changing badge size or tone semantics.

## 0.58.4

- Added the official detailed ship mark as the Storybook browser favicon.

## 0.58.3

- Matched Menu panel backgrounds to the darker Popover surface while preserving the brighter trigger and interaction-state hierarchy.

## 0.58.2

- Reworked Badge, Avatar, IdentityChip, and Combobox secondary surfaces around tonal fills instead of stacked resting borders.
- Preserved visible focus, invalid controls, selected states, and forced-colors system boundaries while keeping decorative component outlines transparent in normal themes.

## 0.58.0

- Built package output in a validated staging directory before promotion, restored the previous `dist` on failed or interrupted swaps, and preserved direct exported declarations in generated public entries.
- Isolated modal layer stacks, inert ownership, scroll locks, and nesting levels per owner `Document`, including same-realm iframe mounts.
- Narrowed `Input` and `CommandField` types to value-based text and date entry modes, directing checked, file, hidden, range, and color controls to purpose-built or native elements.
- Centralized owner-document-aware roving focus for Tabs, Menu, SegmentedControl, LocaleSwitcher, and TextScaleControl while preserving original keyboard events for selection callbacks and RTL arrow order.
- Removed implementation-sentence assertions for focus trapping, dismiss stacks, pointer capture, and roving selection where Chromium interaction and SSR tests now verify the behavior directly; retained static checks for public markup, exports, assets, and package surfaces.

## 0.57.5

- Corrected modal Tab ordering for implicit `contenteditable`, radio groups, and positive `tabindex` candidates, and resolved active elements through each surface's owning document instead of the ambient window realm.
- Cancelled SplitPane drags when pointer capture fails or orientation changes, preventing stuck selection locks and mixed-axis resize commits.
- Closed an open Combobox when it becomes disabled or readonly while continuing to block only new open attempts in those states.
- Restored Menu trigger focus after `target="_blank"` selections and kept pointer hover from replacing the keyboard roving-focus origin.
- Resolved Breadcrumb current-page semantics to exactly one item, preferring the first explicit `current` item over the final-item fallback.
- Preserved user-opened Accordion panels when peer item metadata changes, while pruning removed or disabled panels and applying `open` defaults only at initialization or insertion.

## 0.57.4

- Made the simple ship mark the default identity in the Storybook and static-preview headers, matching compact consumer app shells instead of presenting the optional wide `8ailors` wordmark lockup as the default.
- Kept the wordmark as an explicit optional specimen and documented its use for roomy company, campaign, and editorial surfaces only.

## 0.57.3

- Loaded the optional locale font bundle in Storybook so the 12-locale stress fixture exercises the published Manrope and Noto Sans webfont contract instead of silently relying on platform fallbacks.
- Added a Storybook contract check that prevents locale font QA from being detached from `locale-fonts.css`.

## 0.57.2

- Expanded the Theme / Locale Stress story from eight samples to the complete 12-locale ZDP target set by adding Spanish, French, Japanese, and Indonesian fixtures.
- Distinguished the 12-locale QA target from the initially active Korean and English locales, and added static contract coverage so the fixture cannot silently shrink again.

## 0.57.1

- Stopped the Brand Assets story from stretching the 256px square fallback across a much wider card by wiring its 256, 512, and 1024px derivatives through responsive `srcset` and `sizes`.
- Documented the square fallback density-selection contract so consumers do not upscale the smallest derivative on wide or high-DPR surfaces.

## 0.57.0

- Redrew the seven compact credit-pack ships as a coherent curved silhouette family with clearer hull, sail, mast, stern, and pennant progression at 24 and 64 CSS px.
- Added a contract guard requiring curved geometry in compact ship glyphs so they cannot silently regress to stacked rectangular pixel forms.

## 0.56.0

- Reworked ConfirmAction, native Select including the customizable picker, and Menu trigger/panel/items around tonal surfaces instead of visible decorative borders.
- Kept keyboard focus outlines and forced-colors system borders, while Select invalid state continues through ARIA and its linked error message without adding a second visual frame.

## 0.55.1

- Kept the danger Button label visible on light-theme hover by pairing the panel hover surface with the semantic danger ink in both Svelte and framework-neutral CSS.

## 0.55.0

- Reworked primary, secondary, danger, and icon buttons around filled or tonal surfaces instead of visible resting borders while preserving transparent layout slots, focus outlines, and forced-colors system borders.
- Replaced LocaleSwitcher and SegmentedControl frames with raised group surfaces and filled selected items, retaining radiogroup semantics, keyboard navigation, disabled states, and forced-colors selection cues.
- Removed decorative borders from panel and raised Surface/Card tones and Storybook theme frames, preserved the explicit Card outline tone, and moved Card hover feedback to a soft surface color.

## 0.54.3

- Promoted TermTrigger's soft accent background to its default state for persistent discoverability and changed hover feedback to a stronger ink color without font-weight layout shift.

## 0.54.2

- Increased the borderless text action underline to the focus-width token on hover and active states so the interaction change remains visible on both light and dark surfaces.

## 0.54.1

- Removed TermTrigger's default bottom border so inline glossary terms no longer resemble underlined text fields, while retaining medium-weight discoverability plus hover and keyboard-focus feedback.

## 0.54.0

- Added the opt-in `Button variant="text"` and framework-neutral `.zdp-button--text` contract for borderless content and marketing actions with a persistent underline, stronger hover and keyboard-focus states, preserved hit targets, static-link semantics, Storybook controls, and consumer guidance.

## 0.53.1

- Replaced the round orange credit-mark artwork with a pointed lemon silhouette and yellow display color while preserving the four SVG variants, three-path geometry contract, package paths, and accounting boundaries.

## 0.53.0

- Renamed the user-facing credit mark contract to Lemon/레몬, including manifest keys, asset IDs, SVG filenames, package exports, documentation, checks, and Storybook review surfaces; internal `credits` and `credit_unit` accounting contracts remain unchanged.

## 0.52.0

- Synchronized TermSheet modal activation and focus transitions with the effective `open && term` state so asynchronously arriving or disappearing term data cannot leave an empty modal lifecycle or steal focus after close.
- Restricted ConfirmAction to left-button primary pointers and cancelled pending confirmations on capture, focus, window-focus, visibility, and disabled-state loss while separating the completion timeout from animation-frame progress rendering.
- Made disabled ShareDock links non-navigable, non-focusable, callback-free, and tooltip-free with explicit `aria-disabled` semantics matching disabled button items.
- Calculated split-pane pointer resizing from the drag-start size and signed pointer delta so grabbing either edge of the separator hit target no longer causes an initial size jump, including RTL layouts.
- Synchronized Combobox display queries with initial and asynchronously resolved selected options until the user edits, closed the listbox on root focus exit or root-level Escape, and scrolled keyboard-active options into view.
- Replaced Radio's per-item `checked` state with a required item `value` and one shared `selectedValue` binding so DOM and parent state cannot retain different group selections.
- Added a document-scoped dismiss stack and migrated Menu, Popover, and Combobox so only open layers install shared listeners and only the most recently activated layer receives Escape or outside-click dismissal.
- Migrated Tooltip, Dialog, Sheet, and TermSheet to the shared dismiss stack, added Tooltip outside-click pass-through, and verified a real Dialog → Sheet → Menu → Tooltip DOM hierarchy dismisses exactly one layer per Escape.
- Batched split-pane pointer rendering to one animation frame, cached drag direction at pointer start, and skipped controller measurement/render work when Svelte echoes an internally produced size without other visual option changes.
- Added the public `tokens.css` entry and wildcard `components/ComponentName` Svelte subpaths, made token-only direct imports the default Svelte guidance, and retained the root barrel plus full `styles.css` for compatibility and static/framework-neutral utilities.
- Restored Menu trigger focus when an href item click is cancelled by an SPA router or consumer callback, while preserving native navigation focus behavior for uncancelled links.
- Normalized invalid Tabs, SegmentedControl, LocaleSwitcher, and TextScaleControl bindings to the first enabled item, or no visual selection when none are enabled, so parent state and ARIA no longer expose different truths.

## 0.51.1

- Updated the Storybook, Svelte, Vite, accessibility, browser-test, icon, Node typing, and type-checking toolchain while retaining TypeScript 6 for the current Svelte and Storybook peer contracts.
- Synchronized the packaged and static-preview Threads glyph with Simple Icons 16.28.0 and updated the pinned Storybook accessibility gate versions.

## 0.51.0

- Added a three-shape `ship-mark-simple-*` family with default monochrome, dark-surface inverse, inline `currentColor`, and display-only tricolor variants while preserving the existing detailed `ship-mark.svg` contract.
- Added stable package exports, manifest metadata, exact geometry and fill validation, Storybook review surfaces, and consumer guidance for the simple mark family.
- Added four three-path lemon credit marks and seven progressively distinct `currentColor` credit-pack ship silhouettes from Dinghy through Flagship.
- Added a framework-neutral credit asset manifest, exact file and geometry validation, Storybook 24/64 px review surfaces, package exports, and ownership guidance that keeps pricing and ledger policy outside the design system.
- Added seven GPT-generated 1600×900 cinematic ship key arts for pricing-card and selected-plan detail surfaces, while retaining the monochrome ship family as compact UI glyphs.

## 0.50.6

- Added logical inline-start clearance to the customizable native Select checkmark so the selected indicator no longer touches the picker edge while preserving option text alignment and RTL behavior.

## 0.50.5

- Rebalanced the customizable native Select picker icon inset from 4 to 8 CSS pixels so the arrow remains compact without appearing attached to the control border.

## 0.50.4

- Added compact inline padding to customizable native Select options so selected and hovered rows keep visible breathing room on every side.

## 0.50.3

- Made customizable native Select spacing visibly perceptible by adding block inset to each option and moving the picker icon closer to the inline-end border through the control padding instead of an icon-only margin.

## 0.50.2

- Tightened the customizable native Select picker icon inset to 4 CSS pixels and added 2 CSS pixels of separation between adjacent options while preserving native fallback and forced-colors behavior.

## 0.50.1

- Added progressive native Select picker styling so supported browsers keep the disclosure arrow away from the inline-end border and render the picker, hover, and selected options with theme tokens instead of the browser-blue selection color, without replacing native keyboard or touch behavior.

## 0.50.0

- Added a framework-neutral brand asset manifest and public package asset subpaths for an Open Graph background, responsive square, editorial 4:3, landscape 16:9 fallbacks, and the official ship mark.
- Added deterministic maintainer generation from externally stored, hash-pinned source PNGs plus output hash, dimensions, format, byte-budget, allowlist, source-exclusion, exact-SVG, and forbidden-image checks.
- Added Storybook light/dark, safe-area, small-mark, aspect-ratio, and failed-image previews and documented consumer crop, responsive delivery, and accessibility ownership.
- Migrated expressive-fonts.css from Google Fonts direct import to fontsource/jsDelivr CDN for consistent font loading policy. Tangerine, Caesar Dressing, Copse, Fredericka the Great, Google Sans, Libertinus Keyboard, Merriweather (variable), and Cabin (variable) now load from cdn.jsdelivr.net/npm/@fontsource* with pinned exact versions.

## 0.49.0

- Added the semantic `Container gutter="page"` and `.zdp-container--padding-page` contract so page shells retain at least 24 CSS px of inline gutter when max-width auto margins collapse, without changing nested `padding="sm"`, `padding="md"`, or `padding="lg"` behavior.
- Added isolated Chromium regression coverage for Svelte and static page containers across 100%, 125%, 150%, and 200% zoom-equivalent effective widths, long localized copy, RTL, and horizontal overflow.
- Added the framework-neutral `zdp-design-system/split-pane` package subpath and a packed Vite dev-server smoke without the Svelte plugin, preventing Astro consumers from pulling the root Svelte component barrel into dependency optimization.

## 0.48.0

- Added `ResizableSplitPane` for consumer-owned desktop workspace layouts with bounded pixel sizing, Pointer Events capture and cleanup, keyboard and single-click resize alternatives, RTL-aware movement, accessible separator values, container-aware clamping, and temporary drag-only text-selection suppression.
- Added framework-neutral `createZdpSplitPaneController` so Astro and static DOM consumers can attach the same resize, cleanup, keyboard, and ARIA contract without a Svelte island.
- Added SSR-safe `clampZdpSplitPaneSize` and `createZdpSplitPaneSizePersistence` helpers so consumers can explicitly own stable local persistence without hidden component storage.
- Documented the narrow-layout handoff from desktop split panes to consumer-composed `Sheet` overlays and added Storybook, packed-consumer, package-contract, and Chromium regression coverage.

## 0.47.6

- Updated the Bun package-manager contract and the Storybook, Svelte, Vite, accessibility, icon, and type-checking toolchain, keeping TypeScript on the latest Svelte-compatible 6.0 line and hardening packed-consumer CSS typing plus Windows tsconfig path resolution for Vite 8.
- Reset ConfirmAction immediately when a consumer callback throws synchronously while preserving error propagation, with Chromium regression coverage for the reusable control state.
- Recorded the Simple Icons CC0-1.0 provenance for the exact Telegram, LINE, WhatsApp, X, and Reddit brand path data shipped by ShareDock.
- Kept packed-consumer modal hydration setup under Bun while running Playwright through a Node subprocess, preventing Windows Chromium handshake stalls without weakening the Dialog, Sheet, or TermSheet assertions.

## 0.47.5

- Kept modal layer registration browser-only so repeated or failed Dialog, Sheet, and TermSheet SSR renders cannot retain process-global modal handles or active-layer state.
- Expanded the SSR hydration gate to verify initially open modal activation, background isolation, scroll locking, close cleanup, and render-failure isolation across all three modal primitives.

## 0.47.4

- Replaced formatting-sensitive regular-expression type stripping in the package builder with TypeScript compiler transpilation.
- Added Node runtime import checks for the generated preferences, share, shortcuts, and token modules before publish readiness can pass.
- Scheduled ConfirmAction reset before invoking consumer callbacks so synchronous unmount cleanup can cancel the timer, while preserving callback error behavior.

## 0.47.3

- Made Disclosure, LocaleSwitcher, SegmentedControl, TextScaleControl, Menu, Popover, and Tooltip fallback IDs stable across repeated SSR renders and hydration without changing their explicit `id` or `idPrefix` APIs.
- Expanded the SSR hydration gate to cover their generated ARIA references, bindings, legacy slot props, selection, dismissal, and trigger-focus return behavior.

## 0.47.2

- Made Tabs, Combobox, and TermSheet fallback IDs stable across repeated SSR renders and hydration while preserving their existing binding and legacy Tabs slot contracts.
- Expanded the SSR hydration gate to exercise generated tab, combobox, and term-sheet ARIA references plus post-hydration selection and close behavior.

## 0.47.1

- Added a rendered Storybook axe gate that audits every story in headless Chromium and fixed the duplicate landmark names and incomplete CommandField combobox semantics it exposed.
- Made StatusToast fallback IDs stable across SSR and hydration, with a repeated-server-render hydration regression check for generated IDs and ARIA references.
- Aligned ShareDock side and bottom placement with viewport and safe-area tokens, including asymmetric inset geometry coverage.

## 0.47.0

- Prevented disabled-in-progress ConfirmAction holds from confirming and added browser regression coverage for timer cancellation.
- Made Combobox required validation depend on a real selected option, cleared stale submitted values when labels are edited, disabled hidden values with the control, and fixed the first closed-state arrow navigation target.
- Kept every Tabs `aria-controls` target in the DOM, removed closed Disclosure references to absent panels, made StatusToast and TermSheet fallback ids instance-unique, sanitized StatusToast item ids, and made Toast `live="off"` explicit.
- Closed the package export namespace with one shared validator, synchronized documented package ranges with package metadata, and replaced the preview shell's raw viewport height with the viewport token.

## 0.46.25

- Added Chromium coverage for the TableToolbar `48rem` wrapping contract and mobile Sheet safe-area geometry, and preserved visible focus, disabled, and selected states with system colors when forced-colors mode is active.

## 0.46.24

- Aligned shared mobile Sheet safe-area padding and the TableToolbar `48rem` action breakpoint with component-scoped styles, and expanded style parity checks to cover every retained conditional at-rule context.

## 0.46.23

- Restored the shared Card reduced-motion transition rule and hardened component style parity checks to retain conditional at-rule context and cover CSS-only native states such as `:empty`.

## 0.46.22

- Added a package verification gate that compares Svelte component hover, focus, disabled, ARIA, and data-state selectors and declarations against the shared `components.css` surface, preventing scoped component fixes from silently disappearing in static and shadow-root consumers.

## 0.46.21

- Preserved Combobox self-clicks and outside dismissal inside open shadow roots with composed event paths, restored the shared Tooltip utility's Escape-dismissed CSS state, and added Chromium coverage for stylesheet-installed shadow-root focus and dismissal contracts.

## 0.46.20

- Preserved Menu and Popover trigger clicks, outside-click dismissal, and focus return inside open shadow roots by using composed event paths and the deepest active element, with Chromium regression coverage and an explicit closed-shadow-root limitation.

## 0.46.19

- Preserved Dialog, Sheet, and TermSheet background isolation, focus trapping, and focus return across body-level portal hosts and open shadow roots by traversing `ShadowRoot.host` boundaries and resolving the deepest active element, with Chromium regression coverage and an explicit closed-shadow-root limitation.

## 0.46.18

- Extended Chromium modal-destruction coverage to nested top and lower component unmounts, proving lower-layer reactivation, surviving top-layer focus, inherited outer focus return, inert continuity, scroll-lock continuity, and final cleanup.

## 0.46.17

- Restored focus to the surviving trigger when an active top Dialog, Sheet, or TermSheet component is destroyed without its normal close transition, while still releasing background inert state, scroll lock, and layer metadata; added Chromium regression coverage for parent-driven unmount.

## 0.46.16

- Isolated background DOM branches with native `inert` while Dialog, Sheet, or TermSheet is active, recomputing ownership for nested and non-LIFO modal changes and restoring pre-existing inert state after the final close, with Chromium regression coverage.

## 0.46.15

- Promoted the complete `Menu` keyboard contract to Chromium coverage: ArrowDown/ArrowUp trigger entry, disabled-item skipping, forward/backward wrapping, Home/End, Tab exit without focus theft, and Enter selection with trigger focus return.

## 0.46.14

- Added Chromium regression coverage for `Popover` Escape and outside-click dismissal opt-outs, including stable focus, live ARIA relationships, explicit-close focus return, and cleanup; clarified that ARIA `Menu` dismissal remains mandatory.

## 0.46.13

- Fixed shared modal focusability filtering to honor browser-computed `:disabled` state, excluding controls disabled through an ancestor fieldset as well as hidden, `aria-hidden`, and inert ancestry from Dialog and Sheet focus-wrap boundaries, with Chromium regression coverage.

## 0.46.12

- Promoted `Menu` and `Popover` Escape dismissal, trigger focus return, outside-click dismissal, clicked-target focus preservation, and ARIA cleanup from source/Storybook checks to real Chromium regression coverage.

## 0.46.11

- Rendered disabled `Dialog`, `Sheet`, and `TermSheet` backdrops as non-interactive, accessibility-hidden surfaces instead of misleading Close buttons while preserving panel focus across pointer input, with Chromium accessibility-tree coverage.

## 0.46.10

- Prevented disabled `Dialog`, `Sheet`, and `TermSheet` backdrop dismissal from moving focus out of the active modal, and added real Chromium coverage for default backdrop close, Escape/backdrop opt-out, explicit close, focus return, and scroll-lock preservation.

## 0.46.9

- Ordered nested `Dialog`, `Sheet`, and `TermSheet` surfaces by activation instead of component type, kept focus inside the surviving top layer when a lower layer closes first, preserved the outer focus-return chain, and renumbered remaining layer metadata without releasing the body scroll lock.

## 0.46.8

- Prevented `Combobox` from consuming IME composition Enter and navigation keystrokes as option selection, with real Chromium coverage for modern and legacy composition signals.

## 0.46.7

- Preserved distinct consumer ids across generated component DOM ids so punctuation and spacing cannot collapse separate Tabs, Combobox, Disclosure, preference controls, Menu, or Popover relationships onto the same accessibility target.

## 0.46.6

- Fixed `Tooltip` Escape dismissal so it hides the tooltip without blurring the focused trigger, and extended the real Chromium accessibility gate to preserve that keyboard location contract.

## 0.46.5

- Applied the immutable Action and non-persistent checkout policy to main package CI and made its token permissions explicitly read-only.
- Attached the exact npm tarball and a machine-readable SHA-512/source manifest to each GitHub Release, with byte-for-byte verification on idempotent reruns.
- Pinned every release workflow action to a verified upstream commit SHA so mutable action tags cannot change code executed with npm OIDC and release permissions.
- Replaced the missing long-lived npm publish token dependency with GitHub Actions OIDC trusted publishing and an exact repository identity contract.
- Packed once per release and verified the published registry integrity against that exact tarball so validation and publication cannot diverge.
- Aligned packaged standalone-consumer guidance with the release version instead of pointing new consumers at the older `^0.46.3` range.
- Added a tag-triggered release workflow that verifies the package, publishes with npm provenance, verifies the exact registry version, and creates the matching GitHub Release.
- Pinned the Bun release toolchain and bounded tag publishing with per-tag concurrency and a 20-minute job timeout.
- Bound reruns and post-publish verification to npm's immutable `gitHead` so moved or mismatched release tags cannot create a misleading GitHub Release.
- Bumped the package contract to `0.46.4` and added a real Chromium accessibility regression gate for Card region semantics and keyboard focus order instead of treating Storybook addon configuration as runtime proof.
- Bumped the package contract to `0.46.3`, made Card a clearly non-interactive container with labelled regions only, and added automatic public-component compilation plus Storybook and consumer fixture coverage for Card and CardHeader.
- Bumped the package contract to `0.46.2`, added `SECURITY.md` to the public npm package surface, and documented `^0.46.2` as the default semver range for standalone consumers and public examples.
- Raised the Svelte peer dependency floor to `^5.56.0` and bumped the package contract to `0.46.0` so downstream Svelte 5 consumers use the same compiler/runtime floor as the generated package surface.
- Added layer and mobile-safe viewport tokens, then moved overlay z-index and `100vh`/`100vw` sizing to named token usage across Svelte components and static utilities.
- Strengthened package checks for overlay token usage and overrideable default labels.
- Documented that repeated mobile keyboard, long option, async option, grouped option, virtualized list, or collision pressure should move Menu, Popover, and Combobox flows to Sheet or a headless spike.
- Added `AdSlot` plus static `.zdp-ad-slot` utilities for provider-neutral ad or sponsorship placement reservation while keeping provider scripts, consent, slot ids, `ads.txt`, personalized ads, and automatic content insertion in consuming apps.
- Documented the dependency adoption policy: active ZDP sibling consumers may keep `file:../zdp-design-system`, while standalone consumers, public templates, and external examples should use the npm package from `^0.46.0`.
- Added a single-component consumer fixture proof so the root barrel keeps tree-shaking unused component exports out of Button-only bundles.
- Strengthened consumer fixture checks so examples fail on raw color literals, pixel sizing, z-index numbers, and raw `100vh`/`100vw` viewport sizing instead of bypassing shared tokens.

## 0.43.8

- Added a publish-readiness check for package metadata, export targets, dist entries, and packaged public documents before npm release work.
- Hardened the npm package root export with generated `dist/index.js` and `dist/index.d.ts` entries instead of a TypeScript source entry.
- Changed component default user-facing text from Korean to English.
- Added `svelte-check` type validation to the package check chain.
- Replaced the design token `$schema` URL with a repo-local schema that is copied into package artifacts.
- Added MIT license metadata and package checks so public repository readiness keeps an explicit redistribution grant.
- Fixed Switch invalid-state accessibility so the native switch input exposes `aria-invalid` and can wire `errorMessageId` to `aria-errormessage`.
- Added Escape dismissal to `Tooltip` and aligned `_blank` link defaults on `Link` and `StatusToast` to `noopener noreferrer`.
- Optically centered the dark-mode moon glyph in `ThemeToggle` so it aligns visually with the sun glyph while keeping the same control frame.
- Added `LocaleSwitcher` plus static `.zdp-locale-switcher` utilities for locale preference controls while keeping message catalogs, routing, fallback locale, root language, storage, and user preference policy in consuming apps.
- Added `TextScaleControl` plus static `.zdp-text-scale-control` utilities for reader text-size preference controls while keeping document root scaling, storage, locale compensation, and user preference policy in consuming apps.
- Strengthened `CommandField` with shortcut, autocomplete, result-linkage, and keydown passthrough plus `InteractionProbe` coverage for consumer-owned command results.
- Fixed controlled `Combobox` Escape dismissal so filtered no-result text restores the selected label through `onQueryChange` while preserving the hidden submitted value.
- Strengthened Select and Combobox Storybook play coverage for invalid error linkage, native select value changes, consumer-owned combobox filtering, empty results, `aria-controls` cleanup, Escape restoration, and hidden submitted values.
- Fixed the generated package surface so Svelte/Vite consumers can type-check public component exports without `.ts` import-extension or loose HTML attribute type failures.
- Added `Sheet` as a shared right, left, and bottom modal edge panel primitive for settings, filters, and drawer-style auxiliary flows while keeping save, permission, data fetch, and routing decisions in consuming apps.
- Added `Combobox` as a searchable single-select primitive with listbox keyboard navigation, disabled option skipping, hidden submitted value support, and consumer-owned filtering/search/permission boundaries.
- Hardened `InteractionProbe` coverage for `Menu` and `Popover` keyboard, focus return, Escape close, and outside close contracts.
- Added an interactive primitive audit for Select, CommandField, Tooltip, Dialog, TermSheet, Menu, and Popover so headless dependency spikes happen only after concrete focus, keyboard, overlay, or collision requirements repeat.
- Added external UI adoption and third-party notice contracts so shadcn-svelte, Bits UI, Skeleton, Flowbite, daisyUI, Ark UI, Motion, SmoothUI, and Tailwind Plus-style sources are handled through explicit reference, porting, dependency, and prohibition rules.
- Switched package exports to generated `dist/` artifacts and added a Svelte/Vite consumer fixture so public imports are checked before release.
- Added token and share icon generation scripts for `zdpTokenNames`, `share.js`, and `share.d.ts` to keep generated consumer artifacts aligned with their source files.
- Promoted Storybook addon-a11y to the `error` gate and added CI coverage for `bun run check` and `bun run build`.
- Added a shared modal layer helper for `Dialog` and `TermSheet` so modal scroll locking and layer markers stay consistent.
- Hardened token/package checks so `zdpTokenNames`, share dock type declarations, Button label weight, and shared focusability behavior cannot drift from the public contract.
- Fixed `Tooltip` to generate a stable fallback tooltip id and wired `ShareDock` triggers to the slot-provided `aria-describedby` value when visual tooltips are enabled.
- Shared dialog focusable-element detection between `Dialog` and `TermSheet` without relying on `offsetParent`, so fixed-position and transformed controls stay reachable by keyboard.
- Fixed `Table` overflow wrappers so they no longer reserve a permanent scrollbar gutter that can leave a mismatched stripe beside header rows.
- Aligned `TermTrigger` with inline interactive text guidance by keeping text selectable, preserving inherited text color on hover, and reserving subtle inline padding.
- Added exported shortcut policy helpers for consumer-owned keydown dispatchers so apps can ignore text entry, IME composition, and browser-reserved shortcuts before wiring visible `Kbd` or `ShortcutHint` affordances.
- Added `ThemeToggle` plus static `.zdp-theme-toggle` utilities for light/dark mode controls while keeping initial theme selection, storage, system preference, and SSR paint decisions in consuming apps.
- Added `TermTrigger`, `TermSheet`, and matching static `.zdp-term-*` utilities for click-open glossary explanations with right/bottom sheet placement, backdrop/Escape close, focus handling, and an explicit `data-zdp-ad-exclude` boundary while keeping glossary manifests, locale fallback, routing, monetization, and detail-page decisions in consuming apps.
- Strengthened `TermSheet` with stable term identity data attributes and more reliable focusable-element detection so glossary QA, linter checks, and keyboard focus behavior stay aligned.

## 0.41.10

- Fixed Storybook a11y addon findings for Data Display, Feedback, Interaction, and Overview by giving scrollable CodeBlock regions unique focusable labels, removing repeated toolbar/disclosure landmarks, using valid Toast live-region elements, and moving decorative sort/menu glyph text into CSS pseudo content.
- Added optional `ariaLabel` passthrough on `Button` so icon-like Button usage can expose an accessible name without switching primitives.

## 0.41.9

- Added the optional `expressive-fonts.css` public export and `font.family.expression*` token stacks for Tangerine, Caesar Dressing, Google Sans, Merriweather, Fredericka the Great, Copse, Cabin, and Libertinus Keyboard without changing default product typography.

## 0.41.8

- Increased `.zdp-brand-wordmark` to the shared `medium` font weight so the Playwrite AU VIC Guides wordmark keeps a sturdier brand stroke in Storybook, static preview, and locale reset surfaces.

## 0.41.7

- Fixed `Pagination` horizontal scroll surfaces so focus outlines keep their top and bottom edges visible in Theme / Locale Stress and narrow overflow containers.

## 0.41.6

- Fixed `.zdp-brand-wordmark` so it keeps the Playwrite AU VIC Guides brand stack inside `.zdp-surface-reset` locale surfaces, including Korean pages where `:lang(ko)` switches normal content back to Pretendard.

## 0.41.5

- Fixed the Theme / Locale Stress story so table, pagination, and code examples keep fixed-format content on horizontal scroll surfaces instead of breaking Korean, Chinese, Hindi, and code strings into one-character columns.
- Added touch-friendly horizontal overflow contracts for `Table`, `Pagination`, and `CodeBlock` while keeping readable table cells and code text selectable.
- Updated `TableToolbar` wrapping so narrow embedded review frames collapse actions by component width instead of relying only on viewport media queries.

## 0.41.4

- Added the optional `brand-fonts.css` public export and `font.family.brand` token for the `8ailors` Playwrite AU VIC Guides wordmark without replacing Pretendard-first product typography.
- Added `.zdp-brand-lockup`, `.zdp-brand-lockup__mark`, and `.zdp-brand-wordmark` utilities plus Storybook/static preview wordmark coverage.
- Updated the token document to `0.6.9` and aligned token, preview, Storybook, package, and consumer checks with the brand font contract.

## 0.41.3

- Added scoped text-selection behavior utilities and control/decorative `user-select: none` coverage while keeping document, data, table cell, toast body, and code text selectable.
- Documented the rule that drag surfaces should use `.zdp-user-select-dragging` only while drag is active, never as a broad page/root selection block.

## 0.41.2

- Added themed text selection tokens and shared `::selection` styling so dragged text inside ZDP surfaces uses the parchment selection surface instead of the browser-default blue highlight.
- Updated the token document to `0.6.8` and aligned token, preview, Storybook, and consumer checks with the themed text selection contract.

## 0.41.1

- Added a `Design System/QA/Theme Locale Stress` Storybook surface for light/dark, narrow mobile width, long Korean, English, Chinese, and Hindi text, and forced focus-ring review without adding a new public component API.

## 0.41.0

- Added `InlineCode` and `CodeBlock` primitives plus static `.zdp-inline-code` and `.zdp-code-block` utilities for document, security, and architecture code snippets with optional copy feedback while keeping syntax highlighting, code execution, secret scanning, security classification, and command-palette behavior in consuming apps.

## 0.40.0

- Added `SortHeader` and `TableToolbar` primitives plus static `.zdp-sort-header` and `.zdp-table-toolbar` utilities for sortable column affordances, selected-row actions, and table density controls while keeping sorting, selection state, filtering, permissions, routing, and data loading in consuming apps.
- Added Storybook, static preview, public export, package check, and consumer contract coverage for table-adjacent tool surfaces and `aria-sort` guidance.

## 0.39.0

- Added `CommandField` as the Svelte primitive for search, quick navigation, and command entry inputs while keeping search indexes, result ordering, command palettes, routing, keyboard dispatch, permissions, and server-state decisions in consuming apps.
- Added Storybook, static preview, public export, package check, and consumer contract coverage for command field label, help/error id wiring, shortcut keycap, invalid, disabled, readonly, and focus-within states.

## 0.38.0

- Added `Avatar` and `IdentityChip` plus static `.zdp-avatar` and `.zdp-identity-chip` utilities for compact person, team, and organization identity surfaces while keeping account resolution, profile routing, presence, permissions, invitations, and server-state decisions in consuming apps.
- Added Storybook, static preview, public export, package check, and consumer contract coverage for avatar image/initial and identity chip label/meta accessibility.

## 0.37.0

- Added `SegmentedControl` plus static `.zdp-segmented-control` utilities for compact single-choice view, mode, density, and period selection while keeping filter meaning, URL state, sorting, data loading, permissions, and server-state decisions in consuming apps.
- Added Storybook, interaction probe, static preview, public export, package check, and consumer contract coverage for segmented control radiogroup/radio accessibility.

## 0.36.0

- Added `Accordion` and `Disclosure` primitives plus static `.zdp-disclosure` and `.zdp-accordion` utilities for folded guidance while keeping FAQ copy, settings values, item visibility, permissions, data fetch, and server-state decisions in consuming apps.
- Added Storybook, interaction probe, static preview, public export, package check, and consumer contract coverage for accordion/disclosure trigger-panel accessibility.

## 0.35.0

- Added `Pagination` plus static `.zdp-pagination` utilities for page movement while keeping total counts, current page state, page-size decisions, query routing, filtering, sorting, data fetch, permissions, and server-state decisions in consuming apps.

## 0.34.0

- Added `Progress`, `Spinner`, and `Skeleton` primitives plus static utilities for loading, waiting, and layout reservation while keeping loading conditions, progress calculation, completion/failure transitions, data fetch, retry, permissions, and server-state decisions in consuming apps.

## 0.33.0

- Added `Toast` and `StatusToast` primitives plus static utilities for save, sync, failure, and warning feedback while keeping notification triggers, queue order, timers, dedupe, retry policy, permissions, and server-state decisions in consuming apps.

## 0.32.0

- Added `Popover` and `Menu` primitives plus static utilities for settings, more, filter, and account surfaces while keeping item visibility, permissions, routing, filter meaning, and account state decisions in consuming apps.
- Added a reusable `Tooltip` primitive and moved ShareDock hints onto it so icon buttons, shortcut hints, and status affordances can share the same compact help surface.
- Fixed remaining Overview a11y addon findings by keeping labelled Inline sections out of landmark navigation and hiding the decorative motif mark itself.
- Fixed Overview story a11y addon findings by removing decorative ARIA labels from preview layout wrappers, avoiding repeated named `section` landmarks, and hiding the decorative motif strip.
- Fixed a11y addon findings by using an SVG ConfirmAction thumb glyph, labelled shortcut groups, unique Tabs id prefixes, and roles for labelled div-based layout primitives.
- Fixed remaining Storybook a11y addon findings by giving labelled PageHeader roots a valid role and separating Kbd visible keycaps from screen-reader labels.
- Fixed Storybook navigation a11y findings by moving resting Link and Breadcrumb text to ink tokens and giving repeated breadcrumb landmarks unique sample labels.
- Fixed Feedback story a11y findings by giving primary badges and surface kickers readable ink text and separating repeated callout landmark names.
- Replaced one-character breadcrumb sample labels with longer review text so Storybook color-contrast checks can classify link contrast reliably.
- Fixed light-theme `ConfirmAction` progress fill so slide progress stays visible against the hover background while preserving the existing dark-theme contrast.
- Fixed ShareDock anchor hover states so platform share links use the same icon color and focus rules as button share actions instead of inheriting generic link hover colors.
- Replaced browser-reserved shortcut examples with browser-safe key hints and documented that consumers must not show shortcuts swallowed by the browser or OS.
- Added Storybook a11y addon wiring, ZDP viewport presets, a Button controls playground, and interaction play coverage for Tabs, Dialog, and ConfirmAction.

## 0.31.0

- Added `Kbd` and `ShortcutHint` Svelte primitives plus static `.zdp-kbd` and `.zdp-shortcut-hint` utilities for visible shortcut hints.
- Added optional `ariaKeyShortcuts` passthrough on `Button`, `IconButton`, and `Link` for controls whose shortcuts are implemented by consuming apps.
- Documented that the design system owns keycap presentation only; keydown dispatch, command palette behavior, search focus movement, and shortcut collision handling stay in consuming apps.

## 0.30.2

- Added static `CommandField` utilities for search, quick navigation, and shortcut keycap affordance without adding product-owned search logic.
- Documented that search indexes, result ranking, routing, and permissions stay in consuming apps.

## 0.30.1

- Reduced preview and Storybook page-heading samples from marketing-scale headings to shared product title tokens.
- Updated token document to `0.6.7` so consumers can distinguish ordinary page titles from product-owned hero art.

## 0.30.0

- Added Japanese font-family token and optional Noto Sans JP locale font export for the 12-locale ZDP plan.
- Expanded locale documentation from the previous 6-language wording to the 12-language target.

## 0.29.2

- Replaced ShareDock platform brand glyphs with Simple Icons paths for Telegram, LINE, WhatsApp, X, and Reddit.
- Added `share-icons:check` so platform brand glyphs cannot drift back into custom outline approximations.
- Documented that ShareDock owns brand icon shape data while consumers still own URLs, clipboard, `navigator.share`, and platform routing.

## 0.29.1

- Added `rail` placement for `ShareDock` so document pages can keep icon-only share controls beside the article instead of pinning them to the viewport edge.
- Reduced share dock action and glyph sizing to the small control tokens for a calmer sticky share rail.
- Moved the default side placement to the right side of the page frame and kept tooltips opening inward.

## 0.29.0

- Added `ShareDock` and `zdpShareIcons` for icon-only share surfaces with side, bottom, and inline placement.
- Added static `.zdp-share-*` utilities so Astro and static HTML consumers can use the same share dock without a Svelte island.
- Kept URL generation, clipboard, `navigator.share`, platform links, routing, and permission decisions in consuming apps.

## 0.28.3

- Moved the primary accent away from dusty blue into the parchment/brass palette so default actions, icon buttons, links, selected controls, and confirm progress no longer pop as a separate blue system.
- Muted success, warning, and danger accents into the same market palette so semantic states keep their meaning without fighting the page tone.
- Updated the token document to `0.6.6` and aligned token, preview, Storybook, and consumer checks with the unified accent contract.

## 0.28.2

- Raised only the large surface radius token to `0.5rem` while keeping shared controls at `0.375rem`, so flat cards read as a higher layer without returning to pill-shaped UI.
- Softened secondary Button and ghost IconButton resting borders to `line-subtle`, while keeping hover and active borders on `line-strong` for consistent flat feedback.
- Updated the token document to `0.6.5` and aligned token, preview, Storybook, and consumer checks with the flat premium surface contract.

## 0.28.1

- Muted primary, warning, success, and danger accent tokens so semantic states stay inside the parchment market palette instead of popping like separate UI systems.
- Updated the token document to `0.6.4` and kept the consumer checks aligned with the quieter accent contract.

## 0.28.0

- Added `ConfirmAction` for slide-or-hold confirmation flows such as payment and deletion gates without owning product decisions.
- Reduced the shared control border width from `2px` to `1px` so buttons and framed controls keep a lighter default edge.
- Kept the stronger sunlit focus outline unchanged so keyboard focus remains easy to find without making resting controls feel heavy.
- Updated token, consumer, Storybook, and preview contracts to treat thin framed controls as the default.
- Added compact choice-control tokens so Checkbox, Radio, and Switch no longer reuse icon button sizing.
- Reduced checkbox and radio marks to line-height-friendly dimensions while keeping the native input, label, hover, invalid, disabled, and focus-visible contracts intact.
- Added themed scrollbar tokens and shared reset styling so overflow panels use thin parchment/market scrollbars instead of browser-default gray controls.
- Fixed choice-control hover rules so checked Checkbox, Radio, and Switch states do not visually fall back to unchecked surfaces on hover.
- Aligned Callout marks to one title line so the accent bar no longer lands between the heading and body copy.
- Increased the Checkbox checkmark stroke so the selected state reads clearly while the outer control border stays thin.

## 0.27.0

- Added `Icon` for shared glyph sizing and centered inline alignment.
- Added static `.zdp-icon` utility classes for Astro and non-Svelte consumers.
- Added token document `0.6.0` with `control.glyphSm` and `control.glyphMd` so icon glyph size stays separate from icon button hit area size.
- Updated IconButton, Storybook, preview, package, token, and consumer contract checks so glyphs stay centered without shadows, gradients, hover motion, or product-owned decisions.

## 0.26.0

- Added layout composition primitives: `Grid` and `Toolbar`.
- Added static `.zdp-grid` and `.zdp-toolbar` utility classes for Astro and non-Svelte consumers.
- Added Storybook and static preview coverage for responsive card grids and action toolbars.
- Strengthened package, Storybook, preview, and consumer contract checks so layout composition primitives stay responsive, flat, and free of product-owned decisions.

## 0.25.0

- Added data display primitives: `Table`, `KeyValue`, and `EmptyState`.
- Added static `.zdp-table`, `.zdp-key-value`, and `.zdp-empty-state` utility classes for Astro and non-Svelte consumers.
- Added Storybook and static preview examples for operational tables, repository boundary facts, and empty roadmap states.
- Strengthened package, Storybook, preview, and consumer contract checks so data display primitives stay semantic, responsive, flat, and free of product-owned data decisions.

## 0.24.0

- Strengthened form accessibility props for `Input`, `Select`, and `Textarea` so help and error text can be connected with multiple `aria-describedby` ids.
- Added `errorMessageId` support for invalid text controls so consumers can wire `aria-errormessage` without hand-editing markup.
- Added screen-reader required text to `Label`, live-region support to `ErrorText`, and field-level required, readonly, disabled, and invalid state markers.
- Updated Storybook form examples and contract checks so required, readonly, invalid, and disabled states stay visible in light and dark themes.

## 0.23.0

- Added layout primitives: `Page`, `Container`, `Section`, and `PageHeader`.
- Added static `.zdp-page`, `.zdp-container`, `.zdp-section`, and `.zdp-page-header` utility classes for Astro and non-Svelte consumers.
- Added a focused Storybook layout story and static preview coverage so page width, section rhythm, header actions, and flat layout rules stay aligned.
- Strengthened package, Storybook, preview, and consumer contract checks so layout primitives stay exported, documented, compiled, responsive, and free of decorative effects.

## 0.22.0

- Added readonly state support to `Input` and `Textarea`.
- Added static readonly styling for `.zdp-input[readonly]` and `.zdp-textarea[readonly]`.
- Updated Storybook, preview, and contract checks so readonly controls stay focusable, flat, and visually distinct from disabled controls.
- Added focused Storybook stories for Button/IconButton states and form control states.
- Added focused Storybook stories for navigation and feedback surfaces.
- Added a focused Storybook story for Tabs and Dialog interaction states.
- Centered tab labels with explicit inline-flex alignment so tab controls keep stable vertical and horizontal placement.
- Added native action and aria linkage props to Button, IconButton, and Dialog examples so consumers can wire interaction state without raw button class fallbacks.
- Strengthened Button and IconButton stories so action handlers, described-by status text, expanded state, and pressed state stay covered by Storybook contract checks.
- Relaxed Storybook and preview heading line-height to the shared title token so large labels avoid vertical clipping.

## 0.21.0

- Added `Divider` for shared flat separators without page-layout ownership.
- Added static `.zdp-divider` utility classes for Astro and non-Svelte consumers.
- Strengthened package, Storybook, preview, and consumer contract checks so Divider stays exported, documented, compiled, semantic when needed, and free of decorative effects.

## 0.20.0

- Added `Inline` for shared horizontal wrapping flow without product-specific layout decisions.
- Added static `.zdp-inline` utility classes for Astro and non-Svelte consumers.
- Strengthened package, Storybook, preview, and consumer contract checks so Inline stays exported, documented, compiled, and free of decorative effects.

## 0.19.0

- Added `Stack` for shared vertical spacing without product-specific layout decisions.
- Added static `.zdp-stack` utility classes for Astro and non-Svelte consumers.
- Strengthened package, Storybook, preview, and consumer contract checks so Stack stays exported, documented, compiled, and free of decorative effects.

## 0.18.0

- Added `VisuallyHidden` for shared screen-reader-only text without product-specific CSS copies.
- Added static `.zdp-visually-hidden` utility coverage for Astro and non-Svelte consumers.
- Strengthened package, token, Storybook, preview, and consumer contract checks so hidden accessible text stays exported, compiled, documented, and free of decorative effects.

## 0.17.0

- Added `SkipLink` for shared keyboard-first page bypass navigation with sunlit focus highlighting.
- Added SkipLink examples to Storybook and the static preview.
- Strengthened package, token, Storybook, preview, and consumer contract checks so skip links stay exported, compiled, documented, and free of decorative effects.

## 0.16.0

- Added `Link` for shared text navigation with hover color changes and sunlit focus highlighting.
- Added light and dark link examples to Storybook and the static preview.
- Strengthened package, token, Storybook, preview, and consumer contract checks so link stays exported, compiled, documented, and free of decorative effects.

## 0.15.0

- Added `Breadcrumb` for accessible page-location trails with `nav`, ordered list markup, link items, separators, and `aria-current="page"`.
- Added light and dark breadcrumb examples to Storybook and the static preview.
- Strengthened package, token, Storybook, preview, and consumer contract checks so breadcrumb stays exported, compiled, documented, and free of decorative effects.

## 0.14.0

- Added `Dialog` for accessible modal layers with backdrop close, Escape close, focus restoration, focus trap, and labelled dialog semantics.
- Added light and dark dialog examples to Storybook and the static preview.
- Strengthened package, token, Storybook, preview, and consumer contract checks so the dialog surface stays exported, compiled, documented, and free of decorative effects.

## 0.13.0

- Added `docs/CONSUMER_CONTRACT.md` to pin Astro, Svelte, Tauri, Flutter, and native token consumption boundaries.
- Added `consumer:check` so package metadata, README, contributing rules, service policy, token JSON, and public component exports stay aligned with the consumer contract.
- Included `docs/` in the package file surface so the consumer contract ships with reviewed package artifacts.

## 0.12.0

- Added `Tabs` for accessible in-page section switching with keyboard arrow, Home, and End navigation.
- Added light and dark tab examples to Storybook and the static preview.
- Strengthened package, token, Storybook, and preview checks so the tab structure stays exported, compiled, and focus-visible.

## 0.11.0

- Added shared feedback components: `Badge` for compact statuses and `Callout` for inline information, warning, and danger messages.
- Added light and dark feedback examples to Storybook and the static preview.
- Strengthened package, token, Storybook, and preview checks so feedback components stay exported, compiled, and free of decorative effects.

## 0.10.0

- Added shared choice controls for product forms: `Checkbox`, `Radio`, and `Switch`.
- Added light and dark choice-control examples to Storybook and the static preview.
- Strengthened package, token, Storybook, and preview checks so choice controls stay exported, compiled, focusable, and free of decorative effects.

## 0.9.0

- Added the first shared form component set: `Field`, `Label`, `Input`, `Textarea`, `Select`, `HelpText`, and `ErrorText`.
- Added light and dark form examples to Storybook and the static preview, including help text and invalid states.
- Strengthened package, token, Storybook, and preview checks so the new form public surface stays exported and visually aligned.

## 0.8.1

- Added package artifact validation for export targets, package files, and CSS side-effect entries.
- Added Svelte compile validation for shared components and the Storybook overview surface.
- Included package validation in the default `bun run check` contract.

## 0.8.0

- Added accessible focus color tokens for sunlit gold focus surfaces, dark focus text, and dark focus lines.
- Added shared control focus width tokens for outline, offset, and link underline states.
- Updated links, inputs, buttons, and icon buttons to use the same high-visibility keyboard focus contract.
- Added focus examples to Storybook and the static preview so link and search input focus can be reviewed with the Tab key.
- Strengthened token, preview, and Storybook checks for the focus contract.

## 0.7.0

- Added an optional `zdp-design-system/locale-fonts.css` package export for explicit Latin, Chinese, and Devanagari webfont loading.
- Kept the default `styles.css` path Pretendard-first so consumers can avoid heavy non-Korean locale font loads unless they opt in.
- Strengthened package export and side-effect checks for the optional locale font CSS surface.

## 0.6.9

- Added `font.family.brand` for Playwrite AU VIC Guides wordmarks while keeping sans/display typography Pretendard-first.

## 0.6.8

- Added language-specific font family tokens for Latin, Korean, Chinese, Devanagari, and multiscript surfaces.
- Added `:lang(en/es/fr/ko/zh/hi)` CSS overrides so shared surfaces can switch font stacks without product-specific CSS.
- Updated preview, Storybook, and token checks to keep the multiscript typography contract synchronized.

## 0.6.7

- Loaded Pretendard Variable dynamic subset from the shared CSS token entry and moved sans/display stacks to `"Pretendard Variable", Pretendard`.
- Increased body, body-small, label, caption, data, and supporting font-size tokens by one step for better balance against larger headings.
- Changed button labels from semibold to medium weight.

## 0.6.6

- Added a shared 2px control border width token for framed action controls.
- Normalized Button and IconButton hover states so light and dark themes change background and border consistently.
- Strengthened preview and Storybook checks for the framed-control hover contract.

## 0.6.5

- Reduced shared core component radius from 0.5rem to 0.375rem for a more squared-off control shape.
- Updated token checks and contribution docs to keep buttons, icon buttons, surfaces, Storybook, and preview panels closer to rectangular forms.

## 0.6.4

- Clarified semantic state color roles for success, warning, and danger tokens.
- Added flat active-state contracts for buttons and icon buttons without motion, shadows, or gradients.
- Extended type tokens with body small, caption, and data text roles for product dashboards and detail surfaces.
- Strengthened preview and Storybook checks for compact type tokens and active component states.

## 0.6.3

- Tightened the flat UI contract with a 0.5rem shared radius ceiling for core components and previews.
- Changed default body line-height tokens to 1.6 for calmer reading rhythm without decorative separation.
- Added checks that reject pill-radius usage in shared components, Storybook overview, and static preview surfaces.

## 0.6.2

- Softened destructive button styling in light and dark themes so danger actions read as lower-emphasis outlines.
- Smoothed raised surface gold gradients to avoid hard visual cutoffs in compact cards.
- Normalized swatch labels so color names do not look like links in dark theme previews.
- Added underline-free link defaults with hover color transitions inside design-system surfaces.
- Replaced button lift-and-shadow hover motion with flat color and border-state changes.
- Changed default and display typography to a Pretendard-first sans-serif stack while keeping serif available as an explicit token.
- Removed decorative gradients and shadows from shared buttons, icon buttons, surfaces, Storybook, and static preview panels.
- Documented the flat UI contract and centralized checks that reject decorative gradients, shadows, sheen pseudo-elements, and hover movement in shared surfaces.

## 0.6.0

- Added foundation token groups for typography roles, responsive breakpoints, control metrics, and i18n-safe text behavior.
- Added CSS variables for `type`, `breakpoint`, `control`, and `i18n` token groups.
- Updated button and icon button sizing to consume shared control metric tokens.
- Added Storybook and static preview foundation token review surfaces.
- Strengthened token, preview, and Storybook checks for the new foundation contract.

## 0.5.0

- Changed the core visual language to a bright medieval watercolor palette.
- Updated light and dark CSS variables to use parchment, dusty blue, sage, sunlit gold, burgundy, and terracotta tones.
- Added serif and display font family tokens for parchment-style text and titles.
- Updated shared button, icon button, and surface styles to use parchment panels, heraldic accents, and softer watercolor depth.
- Refreshed Storybook and static preview examples for the new visual direction.
- Refined light glow, dark action hierarchy, button sizing, swatch labels, and OKLCH badge tone.

## 0.4.0

- Changed color tokens to carry both `hex` fallback and `oklch` values.
- Added OKLCH CSS variable overrides behind `@supports`.
- Added Storybook Svelte/Vite configuration and scripts.
- Added a Storybook design system overview story for visual review.
- Added `dev` and `build` package script entrypoints for Workduck repository actions.
- Added a static browser preview page for visual feedback.
- Added a shared style entry that includes token and component CSS.
- Strengthened `tokens:check` to verify color token shape and CSS fallback/override alignment.
- Added preview and Storybook contract checks to the default `check` script.

## 0.2.0

- Added the first token source in `tokens/zdp.tokens.json`.
- Added CSS custom properties in `src/styles/tokens.css`.
- Added initial Svelte package exports for `Button`, `IconButton`, and `Surface`.
- Added `tokens:check` to keep token JSON, CSS variables, and public exports aligned.

## 0.1.0

- Initial repository baseline for ZDP design tokens and UI package boundaries.
