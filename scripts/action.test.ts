import assert from 'node:assert/strict';
import { test } from 'node:test';
import { get } from 'svelte/store';
import { createZdpAction, type ZdpActionResult } from '../src/lib/action';

test('eligibility is checked on initialization, before submission and after saving', async () => {
  let allowed: boolean | undefined;
  const action = createZdpAction({ effect: 'write', eligible: () => allowed });
  assert.equal(get(action).state, 'initializing');
  allowed = true;
  action.refresh();
  allowed = false;
  assert.equal(await action.run(async () => assert.fail('blocked')), undefined);
  assert.equal(get(action).state, 'blocked');
  allowed = true;
  action.refresh();
  await action.run(async () => {
    allowed = false;
    return 'success';
  });
  assert.equal(get(action).state, 'blocked');
});

test('only one request runs, including synchronous reentry and delayed redirect', async () => {
  const action = createZdpAction({ effect: 'write', eligible: () => true });
  const work = action.run(async () => {
    assert.equal(get(action).state, 'pending');
    assert.equal(await action.run(async () => assert.fail('duplicate')), undefined);
    return 'redirecting';
  });
  assert.equal(get(action).disabled, true);
  await work;
  action.refresh();
  assert.equal(get(action).state, 'redirecting');
  action.returned();
  assert.equal(get(action).state, 'ready');
});

test('cancelled reads cannot finish newer requests even when the old task ignores abort', async () => {
  const action = createZdpAction({ effect: 'read', eligible: () => true });
  let finishOld!: (value: ZdpActionResult) => void;
  const first = action.run(() => new Promise(resolve => { finishOld = resolve; }));
  action.cancel();
  await assert.rejects(first, { name: 'AbortError' });
  assert.equal(get(action).state, 'ready');
  await action.run(async () => 'redirecting');
  finishOld('success');
  await Promise.resolve();
  assert.equal(get(action).state, 'redirecting');
});

test('a timed out write stays locked until an authoritative result arrives', async () => {
  const action = createZdpAction({ effect: 'write', eligible: () => true, timeoutMs: 5 });
  await assert.rejects(action.run(() => new Promise(() => {})), { name: 'TimeoutError' });
  action.refresh();
  action.resolve('inconclusive');
  assert.equal(get(action).state, 'unknown');
  assert.equal(await action.run(async () => assert.fail('duplicate write')), undefined);
  action.resolve('notApplied');
  assert.equal(get(action).state, 'ready');
});

test('unresolved writes survive recreation and explicit completion may be terminal', async () => {
  const action = createZdpAction({ effect: 'write', eligible: () => true, unresolved: true, autoRefresh: false });
  assert.equal(get(action).state, 'unknown');
  action.resolve('confirmed');
  assert.equal(get(action).state, 'success');
  action.refresh();
  await action.run(async () => 'error');
  assert.equal(get(action).state, 'error');
});

test('cooldown never submits on expiration and rechecks permissions', async () => {
  let allowed = true;
  const action = createZdpAction({ effect: 'read', eligible: () => allowed });
  const retryAt = Date.now() + 60_000;
  await action.run(async () => ({ retryAt }));
  action.refresh();
  assert.deepEqual(get(action), { state: 'cooldown', busy: false, retryAt, disabled: true });
  allowed = false;
  const original = Date.now;
  try {
    Date.now = () => retryAt;
    action.refresh();
    assert.equal(get(action).state, 'blocked');
  } finally {
    Date.now = original;
    action.dispose();
  }
});

test('disposal aborts transport and suppresses callbacks', async () => {
  const action = createZdpAction({ effect: 'write', eligible: () => true });
  const states: string[] = [];
  const unsubscribe = action.subscribe(v => states.push(v.state));
  let aborted = false;
  const work = action.run(signal => new Promise(() => {
    signal.addEventListener('abort', () => { aborted = true; });
  }));
  action.dispose();
  assert.equal(await work, undefined);
  assert.equal(aborted, true);
  assert.deepEqual(states, ['ready', 'pending']);
  unsubscribe();
});
