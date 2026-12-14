import { ToolError } from "./tools/errors";

export interface WorkerTaskSettlement<TResult, TError> {
  resolve: (value: TResult) => void;
  reject: (error: TError) => void;
}

export interface WorkerTaskOptions<TRequest, TReply, TResult, TError = Error> {
  createWorker: () => Worker;
  request: TRequest;
  transfer?: Transferable[];
  signal?: AbortSignal;
  timeoutMs: number;
  onMessage: (reply: TReply, settle: WorkerTaskSettlement<TResult, TError>) => void;
  onAbort: () => TError;
  onTimeout: () => TError;
  onWorkerError: () => TError;
  onMessageError?: () => TError;
  onInitError?: () => TError;
}

/**
 * Runs a single request in a dedicated Web Worker and guarantees handler detachment,
 * timer cleanup, and worker termination across success, failure, abort, and timeout.
 */
export function runWorkerTask<TRequest, TReply, TResult, TError = Error>(
  options: WorkerTaskOptions<TRequest, TReply, TResult, TError>,
): Promise<TResult> {
  if (options.signal?.aborted) {
    return Promise.reject(options.onAbort());
  }

  return new Promise<TResult>((resolvePromise, rejectPromise) => {
    let settled = false;
    let worker: Worker | undefined;
    let timer: ReturnType<typeof setTimeout> | undefined;
    const signal = options.signal;

    const cleanup = () => {
      if (timer !== undefined) clearTimeout(timer);
      signal?.removeEventListener("abort", handleAbort);
      if (worker) {
        worker.onmessage = null;
        worker.onerror = null;
        worker.onmessageerror = null;
        worker.terminate();
      }
    };
    const resolve = (value: TResult) => {
      if (settled) return;
      settled = true;
      cleanup();
      resolvePromise(value);
    };
    const reject = (error: TError) => {
      if (settled) return;
      settled = true;
      cleanup();
      rejectPromise(error);
    };
    const handleAbort = () => reject(options.onAbort());

    signal?.addEventListener("abort", handleAbort, { once: true });
    if (signal?.aborted) {
      handleAbort();
      return;
    }
    timer = setTimeout(() => reject(options.onTimeout()), options.timeoutMs);

    try {
      worker = options.createWorker();
      worker.onmessage = (event: MessageEvent<TReply>) => {
        if (settled) return;
        options.onMessage(event.data, { resolve, reject });
      };
      worker.onerror = (event) => {
        event?.preventDefault?.();
        reject(options.onWorkerError());
      };
      worker.onmessageerror = () => {
        reject((options.onMessageError ?? options.onWorkerError)());
      };
      if (options.transfer) {
        worker.postMessage(options.request, options.transfer);
      } else {
        worker.postMessage(options.request);
      }
    } catch {
      reject((options.onInitError ?? options.onWorkerError)());
    }
  });
}

export interface ToolWorkerOptions<TRequest, TReply, TResult> {
  createWorker: () => Worker;
  request: TRequest;
  transfer?: Transferable[];
  signal: AbortSignal;
  timeoutMs: number;
  parseReply: (reply: TReply) => { ok: true; value: TResult } | { ok: false; code: string };
}

/** ToolError-typed specialization for heavy local tool workers without main-thread fallbacks. */
export function runToolWorker<TRequest, TReply, TResult>(
  options: ToolWorkerOptions<TRequest, TReply, TResult>,
): Promise<TResult> {
  const internalError = () => new ToolError("INTERNAL_ERROR");
  return runWorkerTask<TRequest, TReply, TResult, ToolError>({
    createWorker: options.createWorker,
    request: options.request,
    transfer: options.transfer,
    signal: options.signal,
    timeoutMs: options.timeoutMs,
    onAbort: () => new ToolError("CANCELLED"),
    onTimeout: () => new ToolError("TIMEOUT"),
    onWorkerError: internalError,
    onMessageError: internalError,
    onInitError: internalError,
    onMessage(reply, settle) {
      const outcome = options.parseReply(reply);
      if (outcome.ok) settle.resolve(outcome.value);
      else settle.reject(new ToolError(outcome.code));
    },
  });
}
