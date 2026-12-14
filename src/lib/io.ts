import { runWorkerTask } from "./worker-task";

export async function readTextFile(file: File, maxBytes: number, preserveBom = false): Promise<string> {
  if (file.size > maxBytes) throw new Error("INPUT_TOO_LARGE");
  const bytes = new Uint8Array(await file.arrayBuffer());
  try {
    return new TextDecoder("utf-8", { fatal: true, ignoreBOM: preserveBom }).decode(bytes);
  } catch {
    throw new Error("INVALID_UTF8");
  }
}

export async function copyText(value: string): Promise<void> {
  if (!navigator.clipboard?.writeText) throw new Error("CLIPBOARD_UNAVAILABLE");
  await navigator.clipboard.writeText(value);
}

export function downloadBlob(blob: Blob, filename: string): void {
  const url = URL.createObjectURL(blob);
  const anchor = document.createElement("a");
  anchor.href = url;
  anchor.download = filename;
  anchor.click();
  setTimeout(() => URL.revokeObjectURL(url), 1000);
}

export function downloadText(
  value: string,
  filename: string,
  type = "text/plain;charset=utf-8",
): void {
  downloadBlob(new Blob([value], { type }), filename);
}


/** Once text reaches this size, the UI shows only a bounded read-only preview. */
export const LARGE_TEXT_THRESHOLD = 128 * 1024;
export const LARGE_TEXT_PREVIEW = 2_048;

type TextLoaderReply =
  | { id: number; ok: true; text: string }
  | { id: number; ok: false; code: string };

/** File decode and large clipboard UTF-8 validation run in a same-origin Web Worker. */
export function prepareLargeText(
  source: File | string,
  maxBytes: number,
  signal?: AbortSignal,
  preserveBom = false,
): Promise<string> {
  if (signal?.aborted) return Promise.reject(new Error("CANCELLED"));
  if (typeof source === "string" && source.length > maxBytes)
    return Promise.reject(new Error("INPUT_TOO_LARGE"));
  if (typeof source !== "string" && source.size > maxBytes)
    return Promise.reject(new Error("INPUT_TOO_LARGE"));

  const internalError = () => new Error("INTERNAL_ERROR");
  return runWorkerTask({
    createWorker: () =>
      new Worker(new URL("../workers/text-input.worker.ts", import.meta.url), {
        type: "module",
        name: "army-knife-text-loader",
      }),
    request: {
      id: 1,
      maxBytes,
      ...(preserveBom ? { preserveBom: true } : {}),
      source:
        typeof source === "string"
          ? { kind: "text" as const, value: source }
          : { kind: "file" as const, file: source },
    },
    signal,
    timeoutMs: 30_000,
    onAbort: () => new Error("CANCELLED"),
    onTimeout: internalError,
    onWorkerError: internalError,
    onMessageError: internalError,
    onInitError: internalError,
    onMessage(response: TextLoaderReply, settle) {
      if (response.id !== 1) return;
      if (response.ok) settle.resolve(response.text);
      else settle.reject(new Error(response.code));
    },
  });
}
