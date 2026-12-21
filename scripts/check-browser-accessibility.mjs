import assert from 'node:assert/strict';
import { verifyConfirmPendingContracts } from './browser/check-confirm-pending.mjs';
import { verifyConfirmClickContracts } from './browser/check-confirm-click.mjs';
import { verifyActionForm, verifyButtonLoadingContracts } from './browser/check-button-loading.mjs';
import { mkdtemp, rm } from 'node:fs/promises';
import { tmpdir } from 'node:os';
import { join } from 'node:path';
import { svelte } from '@sveltejs/vite-plugin-svelte';
import { verifyWebKitOverlays } from './browser/check-webkit-overlays.mjs';
import { chromium, webkit } from 'playwright-core';
import { createServer } from 'vite';
import { verifySplitCallbackFailures, verifySplitInitializationRollback, verifySplitPointerOwnership, verifySplitReentrantCallbacks } from './browser/check-split-pointer.mjs';
import { verifySplitDefaultSizeContracts } from './browser/check-split-defaults.mjs';
import { verifyFoundationAndFormContracts, verifyProgressRangeContracts } from './browser/check-foundation-and-forms.mjs';
import { verifyFormActions } from './browser/check-form-actions.mjs';
import { verifyAsyncSelectResetContracts, verifyFormResetContracts, verifyNativeInputContracts } from './browser/check-native-inputs.mjs';
import { verifyComboboxEditingContracts, verifyComboboxSelectionContracts } from './browser/check-combobox-selection.mjs';
import { verifyChangingConfirmDurationContracts, verifyConfirmCompositionContracts, verifyConfirmDurationContracts, verifyConfirmRepeatContracts, verifyConfirmSlideThresholdContracts, verifyTouchConfirmContracts, verifyCopyLifecycleContracts } from './browser/check-action-lifecycles.mjs';
import { verifyEmptyTooltipContracts } from './browser/check-empty-tooltip.mjs';
import { verifyTooltipLifecycleContracts } from './browser/check-tooltip-lifecycle.mjs';
import { verifyResourceFeedback } from './browser/check-resource-feedback.mjs';
import { verifyToastDismissFocusContracts } from './browser/check-toast-focus.mjs';
import { verifyDisclosureFocusContracts } from './browser/check-disclosure-focus.mjs';
import { verifyPopoverFocusContracts } from './browser/check-popover-focus.mjs';
import { verifyControlConsistency } from './browser/check-control-consistency.mjs';
import { verifyFieldFocusContracts } from './browser/check-field-focus.mjs';
import { verifyPopoverGeometryContracts } from './browser/check-popover-geometry.mjs';
import { verifyComboboxGeometryContracts } from './browser/check-combobox-geometry.mjs';
import { verifyLocalizedSortContracts, verifySortNameContracts, verifyTableDensityContracts } from './browser/check-table-interaction.mjs';
import { verifyCommandFieldContracts } from './browser/check-command-field.mjs';
import { verifyMovedFormResetContracts, verifyReassociatedFormResetContracts, verifyShadowFormResetContracts } from './browser/check-shadow-form-reset.mjs';
import { verifyFormResetBatching } from './browser/check-form-reset-batching.mjs';
import { verifyShortcutEditingContracts } from './browser/check-shortcuts.mjs';
import { verifyModalContracts, verifyNestedModalContracts } from './browser/check-modals.mjs';
import { verifyRadioFocusIndex } from './browser/check-radio-focus-index.mjs';
import { verifyShadowFocusContracts } from './browser/check-shadow-focus.mjs';
import { verifyFocusableAttributeMutations, verifyModalMutationContracts } from './browser/check-modal-mutations.mjs';
import { verifyImeOverlayContracts } from './browser/check-ime-overlays.mjs';
import { verifySelectionFocusContracts } from './browser/check-selection-focus.mjs';
import { verifyDynamicTabsContracts, verifyRemovedTabFocusContracts, verifyTabPanelFocusContracts } from './browser/check-dynamic-tabs.mjs';
import { verifyDynamicPaginationContracts, verifyPaginationBoundsContracts } from './browser/check-dynamic-pagination.mjs';
import { verifyDynamicMenuContracts } from './browser/check-dynamic-menu.mjs';
import { verifyMenuGeometryContracts } from './browser/check-menu-geometry.mjs';
import { verifyResponsiveFocusContracts } from './browser/check-responsive-focus.mjs';
import { verifyAccordionInstanceContracts } from './browser/check-accordion-instances.mjs';
import { verifyAvatarFallbackContracts } from './browser/check-avatar-fallback.mjs';
import { verifyFrameRovingContracts } from './browser/check-frame-roving.mjs';
import { verifyReservedNavigationContracts } from './browser/check-reserved-navigation.mjs';
import { verifyToastStackOverflowContracts, verifyToastTitleOverflowContracts } from './browser/check-toast-overflow.mjs';
import { verifyThemeToggleActionContracts } from './browser/check-theme-toggle.mjs';
import { verifyCodeMetadataOverflowContracts } from './browser/check-code-metadata.mjs';
import { verifyLocaleOverflowContracts } from './browser/check-locale-overflow.mjs';
import { verifyPageHeaderTypeContracts } from './browser/check-page-header-type.mjs';
import { verifyFrameModalContracts } from './browser/check-frame-modals.mjs';
import { verifyFramePopoverContracts } from './browser/check-frame-popover.mjs';
import { verifyTooltipHoverContracts } from './browser/check-tooltip-hover.mjs';
import { verifyOverlayContracts, verifyShadowOverlayContracts } from './browser/check-overlays.mjs';
import { verifyPageGutterContracts } from './browser/check-page-gutters.mjs';
import { verifyResponsiveAndForcedColorContracts } from './browser/check-responsive-and-forced-colors.mjs';

const root = process.cwd();
const cacheDir = await mkdtemp(join(tmpdir(), 'zdp-design-system-browser-'));
const server = await createServer({
  cacheDir,
  configFile: false,
  logLevel: 'error',
  optimizeDeps: {
    noDiscovery: true
  },
  plugins: [svelte()],
  root: join(root, 'tests/browser'),
  server: {
    hmr: false,
    host: '127.0.0.1',
    port: 0,
    strictPort: false
  }
});

const checkWebKit = process.argv.includes('--webkit-overlays');
let browser;

try {
  await server.listen();
  const address = server.httpServer?.address();
  assert.ok(address && typeof address === 'object', 'Vite browser fixture server must expose a listening address.');

  browser = await (checkWebKit ? webkit : chromium).launch({
    ...(checkWebKit ? {} : { channel: process.env.ZDP_BROWSER_CHANNEL ?? 'chrome' }),
    headless: true,
    timeout: 30_000
  });
  const page = await browser.newPage();
  await page.addInitScript(() => {
    const originalAddEventListener = Document.prototype.addEventListener;
    const originalRemoveEventListener = Document.prototype.removeEventListener;
    const captureListeners = {
      click: new Set(),
      keydown: new Set()
    };

    Document.prototype.addEventListener = function (type, listener, options) {
      const capture = options === true || (typeof options === 'object' && options?.capture === true);
      if (this === document && capture && (type === 'click' || type === 'keydown')) {
        captureListeners[type].add(listener);
      }
      return originalAddEventListener.call(this, type, listener, options);
    };
    Document.prototype.removeEventListener = function (type, listener, options) {
      const capture = options === true || (typeof options === 'object' && options?.capture === true);
      if (this === document && capture && (type === 'click' || type === 'keydown')) {
        captureListeners[type].delete(listener);
      }
      return originalRemoveEventListener.call(this, type, listener, options);
    };
    window.__zdpDismissListenerCounts = () => ({
      click: captureListeners.click.size,
      keydown: captureListeners.keydown.size
    });
  });
  page.setDefaultTimeout(10_000);
  page.setDefaultNavigationTimeout(30_000);
  const baseUrl = `http://127.0.0.1:${address.port}`;
  await page.goto(baseUrl, {
    timeout: 30_000,
    waitUntil: 'domcontentloaded'
  });

  // Bits UI's mounted keyboard-modality tracker is separate from dismissal.
  // Check overlay listener changes relative to the closed, mounted fixture.
  await page.getByRole('button', { name: 'Browser actions', exact: true }).waitFor();
  await page.evaluate(() => {
    const rawCounts = window.__zdpDismissListenerCounts;
    const baseline = rawCounts();
    window.__zdpDismissListenerCounts = () => {
      const current = rawCounts();
      return { click: current.click - baseline.click, keydown: current.keydown - baseline.keydown };
    };
  });

  if (checkWebKit) {
    await verifyWebKitOverlays(page);
  } else if (process.argv.includes('--feedback')) {
    await verifyResourceFeedback(page);
    await verifyToastDismissFocusContracts(page);
    await verifyToastStackOverflowContracts(page);
    await verifyToastTitleOverflowContracts(page);
  } else if (process.argv.includes('--form-actions')) {
    await verifyFormActions(page);
  } else if (process.argv.includes('--field-focus')) {
    await verifyFieldFocusContracts(page);
  } else if (process.argv.includes('--floating')) {
    await verifyMenuGeometryContracts(page);
    await verifyPopoverGeometryContracts(page);
    await verifyComboboxGeometryContracts(page);
    await verifyTooltipHoverContracts(page);
  } else if (process.argv.includes('--modal')) {
    await verifyFocusableAttributeMutations(page, `/@fs/${join(root, 'src/lib/focusable.ts').replaceAll('\\', '/')}`);
    await verifyRadioFocusIndex(page, `/@fs/${join(root, 'src/lib/focusable.ts').replaceAll('\\', '/')}`);
    await verifyModalContracts(page);
    await verifyModalMutationContracts(page);
    await verifyNestedModalContracts(page);
    await verifyShadowFocusContracts(page);
    await verifyFrameModalContracts(page);
    await verifyShadowOverlayContracts(page);
  } else if (process.argv.includes('--layout')) {
    await verifyPageHeaderTypeContracts(page);
    await verifyResponsiveAndForcedColorContracts(page);
    await verifyPageGutterContracts(page, baseUrl);
  } else if (process.argv.includes('--copy')) {
    await verifyCopyLifecycleContracts(page);
  } else if (process.argv.includes('--split')) {
    await verifySplitInitializationRollback(page);
    await verifySplitCallbackFailures(page);
    await verifySplitDefaultSizeContracts(page);
    await verifySplitPointerOwnership(page);
    await verifySplitReentrantCallbacks(page);
  } else if (process.argv.includes('--confirm-click')) {
    await verifyConfirmClickContracts(page);
  } else if (process.argv.includes('--confirm')) {
    await verifyConfirmPendingContracts(page);
    await verifyConfirmCompositionContracts(page);
    await verifyConfirmRepeatContracts(page);
    await verifyConfirmSlideThresholdContracts(page);
    await verifyTouchConfirmContracts(page);
    await verifyConfirmDurationContracts(page);
    await verifyChangingConfirmDurationContracts(page);
    await verifyConfirmClickContracts(page);
  } else if (process.argv.includes('--button')) {
    await verifyButtonLoadingContracts(page);
    await verifyButtonLoadingContracts(page, { icon: true });
    await verifyActionForm(page);
  } else if (process.argv.includes('--menu')) {
    await verifyOverlayContracts(page);
    await verifyDynamicMenuContracts(page);
    await verifyReservedNavigationContracts(page);
    await verifyShadowOverlayContracts(page);
    await verifyMenuGeometryContracts(page);
  } else if (process.argv.includes('--form-reset')) {
    await verifyFormResetBatching(page);
    await verifyFormResetContracts(page);
    await verifyAsyncSelectResetContracts(page);
    await verifyShadowFormResetContracts(page);
    await verifyMovedFormResetContracts(page);
    await verifyReassociatedFormResetContracts(page);
  } else if (process.argv.includes('--controls')) {
    await verifyFieldFocusContracts(page);
    await verifyProgressRangeContracts(page);
    await verifyFoundationAndFormContracts(page);
    await verifyButtonLoadingContracts(page);
    await verifyButtonLoadingContracts(page, { icon: true });
    await verifyActionForm(page);
    await verifyControlConsistency(page);
    await verifyNativeInputContracts(page);
    await verifyFormActions(page);
    await verifyComboboxSelectionContracts(page);
    await verifyComboboxEditingContracts(page);
    await verifyCommandFieldContracts(page);
    await verifyComboboxGeometryContracts(page);
  } else if (process.argv.includes('--tooltip')) {
    await verifyEmptyTooltipContracts(page);
    await verifyTooltipLifecycleContracts(page);
    await verifyTooltipHoverContracts(page);
  } else if (process.argv.includes('--popover')) {
    await verifyOverlayContracts(page);
    await verifyPopoverGeometryContracts(page);
    await verifyPopoverFocusContracts(page);
    await verifyFramePopoverContracts(page);
    await verifyShadowOverlayContracts(page);
  } else {
  await verifyRadioFocusIndex(page, `/@fs/${join(root, 'src/lib/focusable.ts').replaceAll('\\', '/')}`);
  await verifyFoundationAndFormContracts(page);
  await verifyButtonLoadingContracts(page);
  await verifyButtonLoadingContracts(page, { icon: true });
  await verifyActionForm(page);
  await verifyControlConsistency(page);
  await verifyProgressRangeContracts(page);
  await verifySplitPointerOwnership(page);
  await verifySplitDefaultSizeContracts(page);
  await verifySplitReentrantCallbacks(page);
  await verifySplitInitializationRollback(page);
  await verifySplitCallbackFailures(page);
  await verifyNativeInputContracts(page);
  await verifyFormActions(page);
  await verifyFormResetContracts(page);
  await verifyFormResetBatching(page);
  await verifyShadowFormResetContracts(page);
  await verifyMovedFormResetContracts(page);
  await verifyReassociatedFormResetContracts(page);
  await verifyCommandFieldContracts(page);
  await verifyTableDensityContracts(page);
  await verifySortNameContracts(page);
  await verifyLocalizedSortContracts(page);
  await verifyPopoverGeometryContracts(page);
  await verifyEmptyTooltipContracts(page);
  await verifyTooltipLifecycleContracts(page);
  await verifyResourceFeedback(page);
  await verifyToastDismissFocusContracts(page);
  await verifyAsyncSelectResetContracts(page);
  await verifyComboboxSelectionContracts(page);
  await verifyComboboxEditingContracts(page);
  await verifyComboboxGeometryContracts(page);
  await verifyConfirmCompositionContracts(page);
  await verifyConfirmPendingContracts(page);
  await verifyConfirmRepeatContracts(page);
  await verifyConfirmSlideThresholdContracts(page);
  await verifyTouchConfirmContracts(page);
  await verifyConfirmDurationContracts(page);
  await verifyChangingConfirmDurationContracts(page);
  await verifyConfirmClickContracts(page);
  await verifyCopyLifecycleContracts(page);
  await verifyShortcutEditingContracts(page);
  await verifyOverlayContracts(page);
  await verifyModalContracts(page);
  await verifyModalMutationContracts(page);
  await verifyFocusableAttributeMutations(page, `/@fs/${join(root, 'src/lib/focusable.ts').replaceAll('\\', '/')}`);
  await verifyShadowFocusContracts(page);
  await verifyImeOverlayContracts(page);
  await verifyDynamicMenuContracts(page);
  await verifyMenuGeometryContracts(page);
  await verifyDynamicPaginationContracts(page);
  await verifyPaginationBoundsContracts(page);
  await verifySelectionFocusContracts(page);
  await verifyDynamicTabsContracts(page);
  await verifyRemovedTabFocusContracts(page);
  await verifyTabPanelFocusContracts(page);
  await verifyDisclosureFocusContracts(page);
  await verifyPopoverFocusContracts(page);
  await verifyResponsiveFocusContracts(page);
  await verifyAccordionInstanceContracts(page);
  await verifyFramePopoverContracts(page);
  await verifyFrameModalContracts(page);
  await verifyFrameRovingContracts(page);
  await verifyReservedNavigationContracts(page);
  await verifyToastStackOverflowContracts(page);
  await verifyToastTitleOverflowContracts(page);
  await verifyThemeToggleActionContracts(page);
  await verifyCodeMetadataOverflowContracts(page);
  await verifyLocaleOverflowContracts(page);
  await verifyPageHeaderTypeContracts(page);
  await verifyAvatarFallbackContracts(page);
  await verifyTooltipHoverContracts(page);
  await verifyShadowOverlayContracts(page);
  await verifyNestedModalContracts(page);
  await verifyResponsiveAndForcedColorContracts(page);
  await verifyFieldFocusContracts(page);
  // Gutter checks navigate to a separate fixture without the shared controls.
  await verifyPageGutterContracts(page, baseUrl);

  }
  console.log(`Design system ${checkWebKit ? 'WebKit overlay' : 'browser accessibility'} check passed.`);
} finally {
  await browser?.close();
  await server.close();
  await rm(cacheDir, { force: true, recursive: true });
}
