import assert from 'node:assert/strict';

export async function verifyResponsiveAndForcedColorContracts(page) {
  const initialViewport = page.viewportSize();
  assert.ok(initialViewport, 'The browser contract page must expose its initial viewport.');

  try {
    await verifyTableToolbarBreakpoint(page);
    await verifySheetSafeAreaGeometry(page);
    await verifyShareDockPlacements(page);
    await verifyForcedColorStates(page);
  } finally {
    await page.evaluate(() => {
      const root = document.documentElement;
      root.style.removeProperty('--zdp-viewport-safe-inline-start');
      root.style.removeProperty('--zdp-viewport-safe-inline-end');
      root.style.removeProperty('--zdp-viewport-safe-block-start');
      root.style.removeProperty('--zdp-viewport-safe-block-end');
    });
    await page.emulateMedia({ forcedColors: 'none' });
    await page.setViewportSize(initialViewport);
  }
}

async function verifyShareDockPlacements(page) {
  const placementControl = page.getByTestId('share-dock-placement');
  const dock = page.getByRole('complementary', { name: 'Browser share actions' });
  const list = dock.locator('.zdp-share-dock__list');

  try {
    await page.setViewportSize({ width: 1200, height: 900 });

    await placementControl.selectOption('inline');
    assert.equal(await dock.evaluate((element) => getComputedStyle(element).position), 'static');
    assert.equal(await list.evaluate((element) => getComputedStyle(element).display), 'flex');
    assert.equal(await dock.locator('.zdp-tooltip--top').count(), 3);
    assert.deepEqual(await list.locator('[data-share-id]').evaluateAll((actions) =>
      actions.map((action) => action.dataset.shareId)
    ), ['copy', 'device', 'disabled-link']);
    const primary = list.locator('.zdp-share-action__label');
    assert.deepEqual(await primary.allTextContents(), ['Copy browser link', 'Share from browser']);
    await dock.getByRole('button', { name: 'Copy browser link' }).focus();
    await page.keyboard.press('Tab');
    assert.equal(await page.evaluate(() => document.activeElement?.getAttribute('data-share-id')), 'device');
    await page.setViewportSize({ width: 320, height: 900 });
    assert.equal(await list.evaluate((element) => element.scrollWidth <= element.clientWidth), true);
    await page.setViewportSize({ width: 1200, height: 900 });

    await placementControl.selectOption('rail');
    const railStyle = await dock.evaluate((element) => {
      const style = getComputedStyle(element);
      return { position: style.position, top: style.top };
    });
    assert.equal(railStyle.position, 'sticky');
    assert.notEqual(railStyle.top, 'auto');
    assert.equal(await list.evaluate((element) => getComputedStyle(element).display), 'grid');
    assert.equal(await dock.locator('.zdp-tooltip--left').count(), 3);
    assert.equal(await primary.count(), 0);

    await placementControl.selectOption('side');
    const sideGeometry = await measureShareDock(dock, list);
    assert.equal(sideGeometry.position, 'fixed');
    assert.equal(Math.round(sideGeometry.top), 360, 'Wide side ShareDock must remain at 40% of viewport height.');
    assert.equal(sideGeometry.listDisplay, 'grid');
    assert.equal(await dock.locator('.zdp-tooltip--left').count(), 3);

    await page.evaluate(() => {
      const root = document.documentElement;
      root.style.setProperty('--zdp-viewport-safe-inline-start', '31px');
      root.style.setProperty('--zdp-viewport-safe-inline-end', '29px');
      root.style.setProperty('--zdp-viewport-safe-block-end', '37px');
    });
    await page.setViewportSize({ width: 900, height: 900 });
    const responsiveSideGeometry = await measureShareDock(dock, list);
    assert.equal(responsiveSideGeometry.position, 'fixed');
    assert.equal(responsiveSideGeometry.listDisplay, 'flex');
    assert.equal(Math.round(responsiveSideGeometry.left), 31);
    assert.equal(Math.round(900 - responsiveSideGeometry.right), 29);
    assert.equal(Math.round(900 - responsiveSideGeometry.bottom), 37);

    await placementControl.selectOption('rail');
    const responsiveRailGeometry = await measureShareDock(dock, list);
    assert.equal(responsiveRailGeometry.position, 'sticky');
    assert.equal(responsiveRailGeometry.listDisplay, 'flex');
    assert.ok(
      responsiveRailGeometry.width > 800,
      'Responsive rail ShareDock must expand across its available inline size.'
    );

    await page.setViewportSize({ width: 640, height: 900 });
    await placementControl.selectOption('bottom');
    const bottomGeometry = await measureShareDock(dock, list);
    assert.equal(bottomGeometry.position, 'fixed');
    assert.equal(bottomGeometry.listDisplay, 'flex');
    assert.equal(Math.round(bottomGeometry.left), 31);
    assert.equal(Math.round(640 - bottomGeometry.right), 29);
    assert.equal(Math.round(900 - bottomGeometry.bottom), 37);
    assert.equal(await dock.locator('.zdp-tooltip--top').count(), 3);
  } finally {
    await placementControl.selectOption('inline');
  }
}

async function measureShareDock(dock, list) {
  const listDisplay = await list.evaluate((element) => getComputedStyle(element).display);

  return dock.evaluate((element, measuredListDisplay) => {
    const rect = element.getBoundingClientRect();
    const style = getComputedStyle(element);

    return {
      bottom: rect.bottom,
      left: rect.left,
      listDisplay: measuredListDisplay,
      position: style.position,
      right: rect.right,
      top: rect.top,
      width: rect.width
    };
  }, listDisplay);
}

async function verifyTableToolbarBreakpoint(page) {
  const toolbar = page.getByRole('group', { name: 'Browser table tools' });
  const setWidth = (width) => toolbar.evaluate((element, value) => {
    element.style.setProperty('inline-size', value);
  }, width);

  await page.setViewportSize({ width: 1000, height: 900 });
  try {
    await setWidth('30rem');
    const wideGeometry = await measureToolbar(toolbar);
    assert.ok(
      wideGeometry.actionWidth < wideGeometry.toolbarWidth * 0.5,
      'TableToolbar actions must remain content-sized in containers wider than 28rem.'
    );
    assert.ok(['flex-end', 'flow-end'].includes(wideGeometry.justifyContent),
      `Wide toolbar actions must align to the flex end, got ${wideGeometry.justifyContent}.`);

    await setWidth('26rem');
    const narrowGeometry = await measureToolbar(toolbar);
    assert.ok(
      narrowGeometry.actionWidth > narrowGeometry.toolbarWidth * 0.9,
      'TableToolbar actions must occupy their own row in containers narrower than 28rem.'
    );
    assert.ok(['flex-start', 'flow-start'].includes(narrowGeometry.justifyContent),
      `Narrow toolbar actions must align to the flex start, got ${narrowGeometry.justifyContent}.`);
    assert.equal(narrowGeometry.marginInlineStart, '0px');
  } finally {
    await toolbar.evaluate((element) => element.style.removeProperty('inline-size'));
  }
}

async function measureToolbar(toolbar) {
  return toolbar.evaluate((element) => {
    const actionsElement = element.querySelector('.zdp-table-toolbar__actions');
    if (!(actionsElement instanceof HTMLElement)) {
      throw new Error('TableToolbar actions must be rendered for responsive measurement.');
    }
    const actionsStyle = getComputedStyle(actionsElement);

    return {
      actionWidth: actionsElement.getBoundingClientRect().width,
      toolbarWidth: element.getBoundingClientRect().width,
      justifyContent: actionsStyle.justifyContent,
      marginInlineStart: actionsStyle.marginInlineStart
    };
  });
}

async function verifySheetSafeAreaGeometry(page) {
  await page.setViewportSize({ width: 700, height: 900 });
  await page.evaluate(() => {
    const root = document.documentElement;
    root.style.setProperty('--zdp-viewport-safe-inline-start', '31px');
    root.style.setProperty('--zdp-viewport-safe-inline-end', '29px');
    root.style.setProperty('--zdp-viewport-safe-block-start', '23px');
    root.style.setProperty('--zdp-viewport-safe-block-end', '37px');
  });

  await page.getByTestId('sheet-trigger').click();
  const sheet = page.getByRole('dialog', { name: 'Release details' });
  const geometry = await sheet.evaluate((element) => {
    const rect = element.getBoundingClientRect();
    const style = getComputedStyle(element);

    return {
      bottom: rect.bottom,
      left: rect.left,
      paddingBottom: style.paddingBottom,
      paddingLeft: style.paddingLeft,
      paddingRight: style.paddingRight,
      right: rect.right,
      viewportHeight: window.innerHeight,
      viewportWidth: window.innerWidth
    };
  });

  assert.equal(Math.round(geometry.left), 0, 'Mobile Sheet must reach the viewport inline start.');
  assert.equal(Math.round(geometry.right), geometry.viewportWidth, 'Mobile Sheet must reach the viewport inline end.');
  assert.equal(Math.round(geometry.bottom), geometry.viewportHeight, 'Mobile Sheet must stay anchored to the viewport bottom.');
  assert.equal(geometry.paddingLeft, '31px', 'Mobile Sheet must preserve inline-start safe-area padding.');
  assert.equal(geometry.paddingRight, '29px', 'Mobile Sheet must preserve inline-end safe-area padding.');
  assert.equal(geometry.paddingBottom, '37px', 'Mobile Sheet must preserve block-end safe-area padding.');

  await page.keyboard.press('Escape');
  assert.equal(await sheet.count(), 0);
}

async function verifyForcedColorStates(page) {
  await page.emulateMedia({ forcedColors: 'active' });

  const focusButton = page.getByRole('button', { name: 'Review contrast' });
  await focusButton.focus();
  const focusStyle = await focusButton.evaluate((element) => {
    const style = getComputedStyle(element);
    return { outlineStyle: style.outlineStyle, outlineWidth: style.outlineWidth };
  });
  assert.equal(focusStyle.outlineStyle, 'solid', 'Forced-colors focus must use a visible solid outline.');
  assert.ok(Number.parseFloat(focusStyle.outlineWidth) >= 2, 'Forced-colors focus outline must remain at least 2px wide.');

  const disabledButton = page.getByRole('button', { name: 'Unavailable contrast action' });
  const disabledStyle = await disabledButton.evaluate((element) => {
    const style = getComputedStyle(element);
    return { borderColor: style.borderColor, color: style.color, opacity: style.opacity };
  });
  assert.equal(disabledStyle.opacity, '1', 'Forced-colors disabled controls must not rely on opacity alone.');
  assert.equal(
    disabledStyle.borderColor,
    disabledStyle.color,
    'Forced-colors disabled controls must expose the same system disabled color in text and border.'
  );

  const selectedOption = page
    .getByRole('region', { name: 'Forced color controls' })
    .getByRole('radio', { name: 'Selected contrast' });
  const selectedStyle = await selectedOption.evaluate((element) => {
    const style = getComputedStyle(element);
    return {
      backgroundColor: style.backgroundColor,
      color: style.color,
      forcedColorAdjust: style.forcedColorAdjust
    };
  });
  assert.equal(selectedStyle.forcedColorAdjust, 'none');
  assert.notEqual(selectedStyle.backgroundColor, selectedStyle.color, 'Selected forced-color state must keep distinct fill and text colors.');
}
