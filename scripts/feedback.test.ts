import assert from 'node:assert/strict';
import { test } from 'node:test';
import { get } from 'svelte/store';
import { createZdpResource, createZdpToastQueue } from '../src/lib/feedback';

test('initial failure, successful empty response, stale empty data and recovery are distinct', async () => {
  let offline = false;
  let calls = 0;
  const resource = createZdpResource({
    isOffline: () => offline,
    read: async () => {
      calls++;
      if (calls === 1 || calls === 3) throw new Error('failed');
      return calls === 2 ? [] : [0];
    },
    isEmpty: values => !values.length
  });
  const first = resource.load();
  assert.equal(get(resource).state, 'loading');
  assert.equal(resource.load(), first);
  await first;
  assert.equal(get(resource).state, 'error');
  assert.equal(get(resource).last, null);
  await resource.load();
  assert.equal(get(resource).state, 'empty');
  const saved = get(resource).last;
  const next = resource.load();
  assert.equal(get(resource).state, 'refreshing');
  await next;
  assert.equal(get(resource).last, saved);
  assert.equal(get(resource).stale, true);
  offline = true;
  await resource.load();
  assert.equal(get(resource).state, 'offline');
  assert.equal(get(resource).last, saved);
  assert.equal(calls, 3);
  offline = false;
  await resource.load();
  assert.equal(get(resource).state, 'ready');
  assert.deepEqual(get(resource).last?.value, [0]);
  assert.equal(get(resource).stale, false);
});

test('clear aborts the old request and late values cannot cross accounts', async () => {
  let finish!: (value: string) => void;
  let calls = 0;
  let aborted = false;
  const resource = createZdpResource<string>({
    read: signal => {
      if (++calls > 1) return Promise.resolve('current');
      signal.addEventListener('abort', () => { aborted = true; });
      return new Promise(resolve => { finish = resolve; });
    },
    isEmpty: value => !value
  });
  const first = resource.load();
  await Promise.resolve();
  resource.clear();
  assert.equal(aborted, true);
  assert.equal(get(resource).last, null);
  await resource.load();
  finish('previous');
  await first;
  assert.equal(get(resource).last?.value, 'current');
  resource.dispose();
  await resource.load();
  assert.equal(calls, 2);
  assert.equal(get(resource).last, null);
});

test('timeout retains the last successful zero and allows retry', async () => {
  let calls = 0;
  const resource = createZdpResource<number>({
    read: async () => ++calls === 2 ? new Promise<number>(() => {}) : 0,
    isEmpty: () => false, timeoutMs: 10
  });
  await resource.load();
  await resource.load();
  assert.equal(get(resource).state, 'error');
  assert.equal(get(resource).last?.value, 0);
  await resource.load();
  assert.equal(get(resource).state, 'ready');
});

test('only definitive results produce notices; duplicate ids replace in place', () => {
  const queue = createZdpToastQueue();
  const messages = { id: 'one', success: 'done', error: 'failed', dismissLabel: 'dismiss' };
  for (const result of [undefined, 'unknown', 'redirecting', { retryAt: 123 }] as const) queue.notify(result, messages);
  assert.equal(get(queue).length, 0);
  queue.notify('error', messages);
  assert.equal(get(queue)[0]?.tone, 'danger');
  queue.push({ id: 'two', message: 'second' });
  queue.notify('success', messages);
  assert.deepEqual(get(queue).map(item => item.message), ['done', 'second']);
  queue.dismiss('one');
  assert.equal(get(queue).length, 1);
  queue.dispose();
  queue.push({ id: 'three', message: 'ignored' });
  assert.equal(get(queue).length, 0);
});

test('form notifications preserve the result and ignore late responses after cancellation', async () => {
  const queue = createZdpToastQueue();
  const messages = { id: 'save', success: 'saved', error: 'failed', dismissLabel: 'close' };
  const controller = new AbortController();
  const save = queue.withFeedback(async () => 'success', messages);
  assert.equal(await save(new FormData(), controller.signal), 'success');
  assert.equal(get(queue)[0]?.message, 'saved');
  queue.dismiss('save');
  const late = save(new FormData(), controller.signal);
  controller.abort();
  await assert.rejects(late, { name: 'AbortError' });
  assert.equal(get(queue).length, 0);
  queue.dispose();
});
