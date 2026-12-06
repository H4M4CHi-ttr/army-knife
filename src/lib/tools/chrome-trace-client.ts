import { CHROME_TRACE_LIMITS, type ChromeTraceReport } from "./chrome-trace";
import { ToolError } from "./errors";

type Reply = { report: ChromeTraceReport } | { code: string };

export function runChromeTrace(file: File, signal: AbortSignal): Promise<ChromeTraceReport> {
  return new Promise((resolve, reject) => {
    if (signal.aborted) {
      reject(new ToolError("CANCELLED"));
      return;
    }
    const worker = new Worker(new URL("../../workers/chrome-trace.worker.ts", import.meta.url), {
      type: "module",
      name: "army-knife-chrome-trace",
    });
    const finish = (reply: Reply) => {
      clearTimeout(timeout);
      signal.removeEventListener("abort", onAbort);
      worker.terminate();
      if ("report" in reply) resolve(reply.report);
      else reject(new ToolError(reply.code));
    };
    const onAbort = () => finish({ code: "CANCELLED" });
    const timeout = setTimeout(() => finish({ code: "TIMEOUT" }), CHROME_TRACE_LIMITS.timeoutMs);
    signal.addEventListener("abort", onAbort, { once: true });
    worker.onmessage = (event: MessageEvent<Reply>) => finish(event.data);
    worker.onmessageerror = () => finish({ code: "INTERNAL_ERROR" });
    worker.onerror = (event) => {
      event.preventDefault();
      finish({ code: "INTERNAL_ERROR" });
    };
    try {
      worker.postMessage(file);
    } catch {
      finish({ code: "INTERNAL_ERROR" });
    }
  });
}
