import { runToolWorker } from "../worker-task";
import { CHROME_TRACE_LIMITS, type ChromeTraceReport } from "./chrome-trace";

type Reply = { report: ChromeTraceReport } | { code: string };

export function runChromeTrace(file: File, signal: AbortSignal): Promise<ChromeTraceReport> {
  return runToolWorker<File, Reply, ChromeTraceReport>({
    createWorker: () =>
      new Worker(new URL("../../workers/chrome-trace.worker.ts", import.meta.url), {
        type: "module",
        name: "army-knife-chrome-trace",
      }),
    request: file,
    signal,
    timeoutMs: CHROME_TRACE_LIMITS.timeoutMs,
    parseReply: (reply) =>
      reply && "report" in reply
        ? { ok: true, value: reply.report }
        : { ok: false, code: reply?.code || "INTERNAL_ERROR" },
  });
}
