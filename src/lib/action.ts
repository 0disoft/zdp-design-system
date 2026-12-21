import { writable } from 'svelte/store';

export type ZdpActionState =
  | 'initializing' | 'blocked' | 'ready' | 'pending' | 'redirecting'
  | 'success' | 'error' | 'cooldown' | 'unknown';

export type ZdpActionResult =
  | 'success' | 'error' | 'redirecting' | 'unknown'
  | { readonly retryAt: number };

export interface ZdpActionSnapshot {
  readonly state: ZdpActionState;
  readonly busy: boolean;
  readonly disabled: boolean;
  readonly retryAt: number | null;
}

export interface ZdpActionOptions {
  readonly eligible: () => boolean | undefined;
  readonly effect: 'read' | 'write';
  readonly timeoutMs?: number;
  readonly autoRefresh?: boolean;
  readonly unresolved?: boolean;
}

export interface ZdpAction {
  subscribe(listener: (snapshot: ZdpActionSnapshot) => void): () => void;
  refresh(): void;
  run(execute: (signal: AbortSignal) => Promise<ZdpActionResult>): Promise<ZdpActionResult | undefined>;
  cancel(): void;
  returned(): void;
  resolve(outcome: 'confirmed' | 'notApplied' | 'inconclusive'): void;
  dispose(): void;
}

function snapshot(state: ZdpActionState, retryAt: number | null = null): ZdpActionSnapshot {
  return Object.freeze({
    state, retryAt,
    busy: state === 'pending' || state === 'initializing' || state === 'redirecting',
    disabled: state !== 'ready'
  });
}

// 실행마다 별도 인스턴스를 만든다. SSR이나 다른 폼과 잠금을 공유하지 않는다.
export function createZdpAction(options: ZdpActionOptions): ZdpAction {
  const timeout = options.timeoutMs ?? 30_000;
  if (!Number.isInteger(timeout) || timeout < 1 || timeout > 2_147_483_647) {
    throw new RangeError('Invalid action timeout');
  }
  let current = snapshot('initializing');
  const store = writable(current);
  let active: AbortController | undefined;
  let timer: ReturnType<typeof setTimeout> | undefined;
  let disposed = false;

  function publish(next: ZdpActionSnapshot) {
    if (disposed || (current.state === next.state && current.retryAt === next.retryAt)) return;
    current = next;
    store.set(next);
  }

  function evaluate() {
    const allowed = options.eligible();
    publish(snapshot(allowed === undefined ? 'initializing' : allowed ? 'ready' : 'blocked'));
  }

  function refresh() {
    if (disposed || active || current.state === 'unknown' || current.state === 'redirecting') return;
    if (current.retryAt !== null && current.retryAt > Date.now()) return;
    clearTimeout(timer);
    evaluate();
  }

  function cooldown(retryAt: number) {
    const remaining = retryAt - Date.now();
    if (remaining <= 0) {
      evaluate();
      return;
    }
    timer = setTimeout(() => cooldown(retryAt), Math.min(remaining, 2_147_483_647));
    publish(snapshot('cooldown', retryAt));
  }

  function finish(state: 'success' | 'error' | 'unknown' | 'redirecting') {
    publish(snapshot(state));
    if (options.autoRefresh !== false && (state === 'success' || state === 'error')) refresh();
  }

  async function run(execute: (signal: AbortSignal) => Promise<ZdpActionResult>) {
    if (disposed || active || current.disabled) return;
    const allowed = options.eligible();
    if (allowed !== true) {
      publish(snapshot(allowed === undefined ? 'initializing' : 'blocked'));
      return;
    }
    const controller = new AbortController();
    const { signal } = controller;
    active = controller;
    // 신호를 무시하는 요청도 대기를 종료한다. 이전 요청은 이후 상태를 변경할 수 없다.
    const cancelled = new Promise<never>((_, reject) => {
      signal.addEventListener('abort', () => reject(signal.reason), { once: true });
    });
    timer = setTimeout(() => {
      controller.abort(new DOMException('Action timed out', 'TimeoutError'));
    }, timeout);
    publish(snapshot('pending'));
    let result: ZdpActionResult;
    try {
      if (signal.aborted) await cancelled;
      result = await Promise.race([execute(signal), cancelled]);
      signal.throwIfAborted();
    } catch (error) {
      if (disposed) return;
      clearTimeout(timer);
      active = undefined;
      finish(options.effect === 'read' ? 'error' : 'unknown');
      throw error;
    }
    clearTimeout(timer);
    active = undefined;
    if (disposed) return;
    if (typeof result === 'string') {
      finish(result);
    } else if (Number.isSafeInteger(result.retryAt)) {
      cooldown(result.retryAt);
    } else {
      publish(snapshot('error'));
      throw new RangeError('Invalid action retry time');
    }
    return result;
  }

  if (options.unresolved) publish(snapshot('unknown'));
  else evaluate();
  return {
    subscribe: store.subscribe,
    refresh,
    run,
    cancel() { active?.abort(); },
    returned() {
      if (!disposed && current.state === 'redirecting') evaluate();
    },
    resolve(outcome) {
      if (disposed || current.state !== 'unknown') return;
      if (outcome === 'confirmed') finish('success');
      if (outcome === 'notApplied') evaluate();
    },
    dispose() {
      disposed = true;
      clearTimeout(timer);
      active?.abort();
    }
  };
}
