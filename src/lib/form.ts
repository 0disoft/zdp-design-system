import { afterFormReset } from './form-reset.js';
import { writable } from 'svelte/store';
import { tick } from 'svelte';
import { createZdpAction, type ZdpActionOptions, type ZdpActionResult, type ZdpActionSnapshot } from './action.js';

export interface ZdpFormOptions extends Omit<ZdpActionOptions, 'eligible'> {
  readonly eligible?: () => boolean | undefined;
  readonly changesOnly?: boolean;
  readonly warnOnLeave?: boolean;
  readonly validate?: (values: FormData, signal: AbortSignal) =>
    Record<string, string> | Promise<Record<string, string>>;
  readonly submit: (values: FormData, signal: AbortSignal) => Promise<ZdpActionResult>;
  readonly onError: (error: unknown) => void;
}

export interface ZdpFormSnapshot extends ZdpActionSnapshot {
  readonly dirty: boolean;
  readonly validating: boolean;
  readonly errors: Readonly<Record<string, string>>;
}

export interface ZdpForm {
  subscribe(listener: (snapshot: ZdpFormSnapshot) => void): () => void;
  attach(form: HTMLFormElement): { destroy(): void };
  refresh(): void;
  markClean(): void;
  cancel(): void;
  returned(): void;
  resolve(result: 'confirmed' | 'notApplied' | 'inconclusive'): void;
}

type Entries = [string, FormDataEntryValue][];

function sameValues(a: Entries, b: Entries) {
  return a.length === b.length && a.every(([key, value], index) => {
    const other = b[index];
    if (!other || other[0] !== key) return false;
    const item = other[1];
    return value === item || (typeof value !== 'string' && typeof item !== 'string'
      && value.name === '' && item.name === '' && !value.size && !item.size);
  });
}

export function createZdpForm(options: ZdpFormOptions): ZdpForm {
  let form: HTMLFormElement | undefined;
  let baseline: Entries = [];
  let submitted: Entries | undefined;
  let dirty = false;
  let validating = false;
  let composing = false;
  let disposed = false;
  let sent = false;
  let errors: Record<string, string> = {};
  const action = createZdpAction({
    ...options,
    eligible: () => {
      if (!form) return undefined;
      const allowed = options.eligible ? options.eligible() : true;
      if (allowed !== true) return allowed;
      return !options.changesOnly || dirty;
    }
  });
  const store = writable<ZdpFormSnapshot>();
  let current: ZdpActionSnapshot;

  function beforeLeave(event: BeforeUnloadEvent) {
    if (event.defaultPrevented) return;
    event.preventDefault();
    event.returnValue = true;
  }

  function publish() {
    const view = form?.ownerDocument.defaultView;
    if (options.warnOnLeave && view) {
      if (current.state !== 'redirecting' && (dirty || current.state === 'unknown' || (sent && current.state === 'pending'))) {
        view.addEventListener('beforeunload', beforeLeave);
      } else {
        view.removeEventListener('beforeunload', beforeLeave);
      }
    }
    store.set({ ...current, dirty, validating, errors });
  }

  const unsubscribe = action.subscribe(value => {
    current = value;
    publish();
  });

  function refresh(force = false) {
    if (!form) return;
    dirty = !sameValues(baseline, Array.from(new FormData(form)));
    if (force || options.autoRefresh !== false || (current.state !== 'error' && current.state !== 'success')) action.refresh();
    publish();
  }

  function markClean() {
    if (!form || current.state === 'pending' || current.state === 'unknown') return;
    baseline = Array.from(new FormData(form));
    errors = {};
    refresh();
  }

  function changed(event: Event) {
    if (validating) action.cancel();
    const field = event.target;
    if (field instanceof HTMLElement && 'name' in field && typeof field.name === 'string') {
      const next = { ...errors };
      delete next[field.name];
      errors = next;
    }
    refresh();
  }

  async function submit(event: SubmitEvent) {
    if (event.defaultPrevented) return;
    event.preventDefault();
    const target = form;
    if (!target || composing || current.state === 'pending') return;
    refresh();
    if (current.disabled || !HTMLFormElement.prototype.reportValidity.call(target)) return;
    // 브라우저 자동완성 값과 제출 버튼을 필드 잠금 전에 읽는다.
    const entries = Array.from(new FormData(target));
    const values = new FormData(target, event.submitter);
    errors = {};
    sent = false;
    try {
      await action.run(async signal => {
        if (options.validate) {
          validating = true;
          publish();
          try {
            const issues = await options.validate(values, signal);
            signal.throwIfAborted();
            if (!sameValues(entries, Array.from(new FormData(target)))) return 'error';
            errors = { ...issues };
            if (Object.keys(errors).length) {
              publish();
              await tick();
              signal.throwIfAborted();
              const controls = Object.getOwnPropertyDescriptor(HTMLFormElement.prototype, 'elements')?.get?.call(target);
              for (const control of Array.from<Element>(controls)) {
                const name = control.getAttribute('name');
                if (name && Object.hasOwn(errors, name) && control instanceof HTMLElement
                    && !control.matches(':disabled, input[type=hidden]')) {
                  control.focus();
                  break;
                }
              }
              return 'error';
            }
          } finally {
            if (!signal.aborted) validating = false;
          }
        }
        signal.throwIfAborted();
        if (options.eligible && options.eligible() !== true) return 'error';
        sent = true;
        submitted = entries;
        publish();
        const result = await options.submit(values, signal);
        signal.throwIfAborted();
        // 저장 도중 다른 값을 입력했더라도 실제 제출한 값만 기준으로 삼는다.
        if (result === 'success') baseline = entries;
        if (result !== 'unknown') submitted = undefined;
        dirty = !sameValues(baseline, Array.from(new FormData(target)));
        return result;
      });
    } catch (error) {
      // 검증 도중 취소되었으면 아직 서버에 쓰기 요청을 보내지 않았다.
      if (!sent) {
        action.resolve('notApplied');
        refresh();
      }
      if (sent || !(error instanceof DOMException && error.name === 'AbortError')) options.onError(error);
    } finally {
      validating = false;
      sent = false;
      if (form === target) {
        refresh();
      }
    }
  }

  function attach(node: HTMLFormElement) {
    if (disposed || form) throw new Error('Create one action per form');
    form = node;
    const listeners = new AbortController();
    const config = { signal: listeners.signal };
    const view = node.ownerDocument.defaultView;
    let cancelReset: (() => void) | undefined;
    const root = node.getRootNode();
    // form 속성으로 연결한 외부 입력도 같은 폼에 속한다.
    function onControl(event: Event) {
      const field = event.target;
      if (!(field instanceof HTMLInputElement || field instanceof HTMLSelectElement ||
          field instanceof HTMLTextAreaElement) || field.form !== node) return;
      if (event.type === 'compositionstart') composing = true;
      else if (event.type === 'compositionend') {
        composing = false;
        refresh();
      } else if (event.type === 'focusin') refresh();
      else changed(event);
    }
    for (const type of ['input', 'change', 'focusin', 'compositionstart', 'compositionend']) {
      root.addEventListener(type, onControl, { ...config, capture: true });
    }
    node.addEventListener('reset', event => {
      cancelReset?.();
      cancelReset = afterFormReset(event, () => {
        if (event.defaultPrevented || form !== node) return;
        if (validating) action.cancel();
        errors = {};
        refresh();
      });
    }, config);
    node.addEventListener('submit', submit, config);
    view?.addEventListener('pageshow', () => refresh(), config);
    baseline = Array.from(new FormData(node));
    refresh();
    return {
      destroy() {
        disposed = true;
        cancelReset?.();
        listeners.abort();
        view?.removeEventListener('beforeunload', beforeLeave);
        unsubscribe();
        action.dispose();
        form = undefined;
        baseline = [];
        submitted = undefined;
      }
    };
  }

  return {
    subscribe: store.subscribe, attach, markClean,
    refresh() { refresh(true); },
    cancel: action.cancel, returned: action.returned,
    resolve(result) {
      if (current.state !== 'unknown') return;
      if (result === 'confirmed' && submitted) baseline = submitted;
      if (result !== 'inconclusive') submitted = undefined;
      if (form) dirty = !sameValues(baseline, Array.from(new FormData(form)));
      action.resolve(result);
      publish();
    }
  };
}
