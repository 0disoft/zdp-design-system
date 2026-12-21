import { writable } from 'svelte/store';
import { createZdpAction, type ZdpActionResult } from './action.js';
import type { ZdpStatusToastItem } from './toast.js';

export type ZdpResourceState = 'idle' | 'loading' | 'refreshing' | 'ready' | 'empty' | 'error' | 'offline';

export interface ZdpResourceSnapshot<T> {
  readonly state: ZdpResourceState;
  readonly busy: boolean;
  readonly stale: boolean;
  readonly last: { readonly value: T; readonly empty: boolean; readonly updatedAt: number } | null;
}

export interface ZdpResource<T> {
  subscribe(listener: (snapshot: ZdpResourceSnapshot<T>) => void): () => void;
  load(): Promise<void>;
  clear(): void;
  dispose(): void;
}

export interface ZdpResourceOptions<T> {
  readonly read: (signal: AbortSignal) => Promise<T>;
  readonly isEmpty: (value: T) => boolean;
  readonly isOffline?: () => boolean;
  readonly timeoutMs?: number;
  readonly onError?: (error: unknown) => void;
}

// 빈 결과도 성공한 관측값이다. 처음부터 읽지 못한 경우에만 last가 없다.
export function createZdpResource<T>(options: ZdpResourceOptions<T>): ZdpResource<T> {
  const idle: ZdpResourceSnapshot<T> = { state: 'idle', busy: false, stale: false, last: null };
  const store = writable(idle);
  let last: ZdpResourceSnapshot<T>['last'] = null;
  let disposed = false;
  let pending: Promise<void> | undefined;
  function reader() {
    return createZdpAction({ effect: 'read', eligible: () => true, timeoutMs: options.timeoutMs ?? 30_000 });
  }
  let action = reader();

  function publish(state: ZdpResourceState) {
    const busy = state === 'loading' || state === 'refreshing';
    const stale = last !== null && (state === 'offline' || state === 'error');
    store.set({ state, busy, stale, last });
  }

  function load(): Promise<void> {
    if (disposed) return Promise.resolve();
    if (pending) return pending;
    if (options.isOffline?.()) {
      publish('offline');
      return Promise.resolve();
    }
    const owner = action;
    const request = Promise.resolve().then(async () => {
      if (owner !== action || disposed) return;
      try {
        let received!: NonNullable<ZdpResourceSnapshot<T>['last']>;
        const result = await owner.run(async signal => {
          const value = await options.read(signal);
          signal.throwIfAborted();
          const empty = options.isEmpty(value);
          received = { value, empty, updatedAt: Date.now() };
          return 'success';
        });
        if (result === 'success' && owner === action && !disposed) {
          last = received;
          publish(received.empty ? 'empty' : 'ready');
        }
      } catch (error) {
        if (owner !== action || disposed) return;
        publish(options.isOffline?.() ? 'offline' : 'error');
        options.onError?.(error);
      } finally {
        if (owner === action) pending = undefined;
      }
    });
    pending = request;
    publish(last ? 'refreshing' : 'loading');
    return request;
  }

  function clear() {
    if (disposed) return;
    const old = action;
    action = reader();
    pending = undefined;
    last = null;
    old.dispose();
    store.set(idle);
  }

  return {
    subscribe: store.subscribe,
    load,
    clear,
    dispose() {
      disposed = true;
      action.dispose();
      last = null;
      pending = undefined;
      store.set(idle);
    }
  };
}

export interface ZdpToastMessages {
  readonly id: string;
  readonly success: string;
  readonly error: string;
  readonly dismissLabel: string;
}

export interface ZdpToastQueue {
  subscribe(listener: (items: readonly ZdpStatusToastItem[]) => void): () => void;
  push(item: ZdpStatusToastItem): void;
  notify(result: ZdpActionResult | undefined, messages: ZdpToastMessages): void;
  withFeedback(
    submit: (values: FormData, signal: AbortSignal) => Promise<ZdpActionResult>,
    messages: ZdpToastMessages
  ): (values: FormData, signal: AbortSignal) => Promise<ZdpActionResult>;
  dismiss(id: string): void;
  dispose(): void;
}

// 같은 작업의 연속 알림은 제자리에서 갱신하고 마지막 갱신부터 4초간 표시한다.
export function createZdpToastQueue(): ZdpToastQueue {
  const store = writable<readonly ZdpStatusToastItem[]>([]);
  const timers = new Map<string, ReturnType<typeof setTimeout>>();
  let disposed = false;

  function dismiss(id: string) {
    if (!timers.has(id)) return;
    clearTimeout(timers.get(id));
    timers.delete(id);
    store.update(items => items.filter(item => item.id !== id));
  }

  function push(item: ZdpStatusToastItem) {
    if (disposed) return;
    const next = { ...item };
    clearTimeout(timers.get(next.id));
    const timer = setTimeout(() => {
      if (timers.get(next.id) === timer) dismiss(next.id);
    }, 4000);
    timers.set(next.id, timer);
    store.update(items => items.some(entry => entry.id === next.id)
      ? items.map(entry => entry.id === next.id ? next : entry)
      : [...items, next]);
  }

  function notify(result: ZdpActionResult | undefined, messages: ZdpToastMessages) {
    if (result !== 'success' && result !== 'error') return;
    push({
      id: messages.id,
      tone: result === 'success' ? 'success' : 'danger',
      message: messages[result],
      dismissLabel: messages.dismissLabel
    });
  }

  return {
    subscribe: store.subscribe,
    push,
    notify,
    withFeedback(submit, messages) {
      return async (values, signal) => {
        signal.throwIfAborted();
        const result = await submit(values, signal);
        signal.throwIfAborted();
        notify(result, messages);
        return result;
      };
    },
    dismiss,
    dispose() {
      disposed = true;
      for (const timer of timers.values()) clearTimeout(timer);
      timers.clear();
      store.set([]);
    }
  };
}
