import assert from 'node:assert/strict';

export async function verifyResourceFeedback(page) {
  const root = page.getByRole('region', { name: '파일 조회 예제' });
  const click = name => root.getByRole('button', { name, exact: true }).click();
  const text = value => root.getByText(value);
  await click('조회 실패');
  await root.locator('.zdp-skeleton').waitFor();
  await text('파일 목록을 불러오지 못했어요.').waitFor();
  assert.equal(await root.locator('.zdp-empty-state').count(), 0);
  await click('다시 읽기');
  await text('회의록.pdf').waitFor();
  await click('조회 실패');
  assert.equal(await text('회의록.pdf').isVisible(), true);
  assert.equal(await root.locator('.zdp-skeleton').count(), 0);
  await text('파일 목록을 갱신하지 못했어요.').waitFor();
  assert.equal(await text('회의록.pdf').isVisible(), true);
  await click('오프라인');
  await text('인터넷 연결을 확인해 주세요.').waitFor();
  assert.equal(await text('마지막 조회').count(), 1);
  await click('빈 목록');
  await text('아직 저장한 파일이 없어요.').waitFor();
  assert.equal(await text('회의록.pdf').count(), 0);
  const toast = root.getByRole('group', { name: '파일 알림' });
  await click('저장 알림');
  assert.equal(await toast.evaluate(el => getComputedStyle(el).position), 'fixed');
  await click('저장 알림');
  assert.equal(await toast.getByRole('status').count(), 1);
  await click('저장 알림 닫기');
  assert.equal(await toast.getByRole('status').count(), 0);
  await click('저장 알림');
  await toast.getByRole('status').waitFor({ state: 'visible' });
  const started = Date.now();
  await new Promise(resolve => setTimeout(resolve, 2200));
  await click('저장 알림');
  const updated = Date.now();
  await toast.getByRole('status').waitFor({ state: 'detached', timeout: 6500 });
  assert.ok(Date.now() - started >= 6000 && Date.now() - updated >= 3900, 'Replacement must restart the four-second deadline');
}
