import { runToolWorker } from "../worker-task";
import { ToolError } from "./errors";
import {
  aggregateJsonlLogs, convertJsonPointer, csvToInsert, inspectNdjson, inspectSqlitePlan,
  type BacklogKind, type BacklogOptions, type BacklogReport,
} from "./backlog-core";
import { groupStackTraces, inspectDuration, inspectPgDsn, inspectRobots, inspectSitemap } from "./backlog-web";

export type BacklogRequest = { kind: BacklogKind; input: string; options: BacklogOptions };
export function inspectBacklog(request: BacklogRequest): BacklogReport {
  const { kind, input, options } = request;
  switch (kind) {
    case "ndjson": return inspectNdjson(input);
    case "json-pointer": return convertJsonPointer(input, options.mode);
    case "csv-insert": return csvToInsert(input, options);
    case "sqlite-plan": return inspectSqlitePlan(input);
    case "jsonl-logs": return aggregateJsonlLogs(input, options);
    case "stack-trace": return groupStackTraces(input, options);
    case "robots": return inspectRobots(input, options);
    case "sitemap": return inspectSitemap(input);
    case "iso-duration": return inspectDuration(input, options);
    case "pg-dsn": return inspectPgDsn(input);
    default: return assertNever(kind);
  }
}
function assertNever(_value: never): never { throw new ToolError("INVALID_REQUEST"); }
/** No worker fallback: heavy jobs fail explicitly, so the main thread never silently blocks. */
export function inspectBacklogWorker(request: BacklogRequest, signal: AbortSignal): Promise<BacklogReport> {
  return runToolWorker<BacklogRequest, { ok: boolean; result?: BacklogReport; code?: string }, BacklogReport>({
    createWorker: () =>
      new Worker(new URL("../../workers/backlog.worker.ts", import.meta.url), {
        type: "module", name: "army-knife-backlog",
      }),
    request,
    signal,
    timeoutMs: 5_000,
    parseReply: (reply) =>
      reply?.ok && reply.result
        ? { ok: true, value: reply.result }
        : { ok: false, code: reply?.code || "INTERNAL_ERROR" },
  });
}