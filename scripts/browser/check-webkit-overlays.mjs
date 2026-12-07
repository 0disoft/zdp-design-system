import assert from 'node:assert/strict';
import { isDeepActive, hasInertAncestor } from './browser-assertions.mjs';

export async function verifyWebKitOverlays(page) {
  const menuTrigger = page.getByRole('button', { name: 'Browser actions', exact: true });
  // WebKit can leave focus on the document when clicking a button.
  await menuTrigger.click();
  const menu = page.getByRole('menu', { name: 'Browser actions' });
  assert.equal(await isDeepActive(menu.getByRole('menuitem', { name: 'Edit release' })), true);
  await page.keyboard.press('ArrowDown');
  assert.equal(await isDeepActive(menu.getByRole('menuitem', { name: 'Archive release' })), true);
  await page.keyboard.press('Escape');
  assert.equal(await menu.count(), 0);
  assert.equal(await isDeepActive(menuTrigger), true, 'Escape must restore focus to the clicked menu trigger.');

  const fixture = page.getByTestId('popover-focus');
  const popoverTrigger = fixture.getByRole('button', { name: 'Bound popover trigger', exact: true });
  const editor = fixture.getByRole('textbox', { name: 'Bound popover editor', exact: true });
  await popoverTrigger.press('Enter');
  await editor.focus();
  const nestedMenuTrigger = fixture.getByRole('button', { name: 'Nested popover actions', exact: true });
  await nestedMenuTrigger.press('ArrowDown');
  assert.equal(await fixture.getByRole('menu').count(), 1);
  await page.keyboard.press('Escape');
  assert.equal(await fixture.getByRole('menu').count(), 0);
  assert.equal(await editor.count(), 1, 'Escape must dismiss only the top overlay.');
  assert.equal(await isDeepActive(nestedMenuTrigger), true);
  await page.keyboard.press('Escape');
  assert.equal(await editor.count(), 0);
  assert.equal(await isDeepActive(popoverTrigger), true);

  const dialogTrigger = page.getByTestId('nested-dialog-trigger');
  await dialogTrigger.press('Enter');
  const dialog = page.getByRole('dialog', { name: 'Nested dialog' });
  const sheetTrigger = dialog.getByTestId('nested-sheet-trigger');
  await sheetTrigger.press('Enter');
  const sheet = page.getByRole('dialog', { name: 'Nested sheet' });
  assert.equal(await hasInertAncestor(dialog), true);
  assert.equal(await hasInertAncestor(sheet), false);
  const firstControl = sheet.getByRole('button', { name: 'Close nested sheet', exact: true });
  const lastControl = sheet.getByTestId('close-underlying-dialog');
  await firstControl.focus();
  await page.keyboard.press('Shift+Tab');
  assert.equal(await isDeepActive(lastControl), true, 'Shift+Tab must wrap inside the active modal.');
  await page.keyboard.press('Escape');
  assert.equal(await sheet.count(), 0);
  assert.equal(await hasInertAncestor(dialog), false);
  assert.equal(await isDeepActive(sheetTrigger), true);
  await page.keyboard.press('Escape');
  assert.equal(await dialog.count(), 0);
  assert.equal(await isDeepActive(dialogTrigger), true);

  const choice = page.getByRole('combobox', { name: 'Cached filtered choice', exact: true });
  await page.getByRole('button', { name: 'Hide selected candidate', exact: true }).click();
  await choice.fill('B');
  await choice.press('ArrowDown');
  const activeOption = page.getByRole('option', { name: 'Beta', exact: true });
  assert.equal(await choice.getAttribute('aria-activedescendant'), await activeOption.getAttribute('id'));
  await choice.press('Enter');
  assert.equal(await choice.inputValue(), 'Beta');
  assert.equal(await page.getByTestId('filtered-selection-value').textContent(), 'beta');
  assert.equal(await choice.getAttribute('aria-expanded'), 'false');
  assert.equal(await isDeepActive(choice), true);
}
