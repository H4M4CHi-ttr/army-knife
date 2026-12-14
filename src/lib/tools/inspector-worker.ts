import type { CssSelectorInput } from "./css-selector-input";
import type { CssSelectorReport } from "./css-selector";
import type { CsvDiffInput, CsvDiffReport } from "./csv-key-diff";
import type { BinarySearchReport, BinarySource } from "./binary-hex";
import type { GitignoreInput, GitignoreReport } from "./gitignore";
import type { HreflangPairInput, HreflangPairReport } from "./hreflang";
import type { ICalendarReport } from "./icalendar";
import type { JsonPatchInput, JsonPatchPreview } from "./json-patch";
import { runToolWorker } from "../worker-task";
import type { CaseStyle, LiteralFormat, LiteralDirection, TextAnalysis } from "./text-advanced";
import type { ConflictEntry, ConflictDiagnostic } from "./inspectors";

export type InspectorWorkerRequest =
  | { kind: "binary-hex"; input: { window: BinarySource; pattern: Uint8Array; start: number; length: number } }
  | { kind: "text-stats"; input: string; locale: string; style: CaseStyle }
  | { kind: "string-literals"; input: string; format: LiteralFormat; direction: LiteralDirection }
  | { kind: "git-conflicts"; input: string }
  | { kind: "icalendar"; input: string }
  | { kind: "css-selector"; input: CssSelectorInput }
  | { kind: "hreflang"; input: HreflangPairInput }
  | { kind: "csv-key-diff"; input: CsvDiffInput }
  | { kind: "gitignore"; input: GitignoreInput }
  | { kind: "json-patch"; input: JsonPatchInput };
export type InspectorWorkerResult =
  | { kind: "binary-hex"; data: BinarySearchReport }
  | { kind: "text-stats"; data: TextAnalysis }
  | { kind: "string-literals"; data: string }
  | { kind: "icalendar"; data: ICalendarReport }
  | { kind: "css-selector"; data: CssSelectorReport }
  | { kind: "hreflang"; data: HreflangPairReport }
  | { kind: "csv-key-diff"; data: CsvDiffReport }
  | { kind: "gitignore"; data: GitignoreReport }
  | { kind: "json-patch"; data: JsonPatchPreview }
  | { kind: "git-conflicts"; data: { conflicts: ConflictEntry[]; diagnostics: ConflictDiagnostic[]; lines: number } };

interface WorkerReply { ok: boolean; result?: InspectorWorkerResult; code?: string }

/** Heavy inputs never silently fall back to the UI thread. */
export function runInspectorWorker<K extends InspectorWorkerRequest["kind"]>(
  request: Extract<InspectorWorkerRequest, { kind: K }> & { kind: K }, signal: AbortSignal,
): Promise<Extract<InspectorWorkerResult, { kind: K }>>;
export function runInspectorWorker(
  request: InspectorWorkerRequest, signal: AbortSignal,
): Promise<InspectorWorkerResult> {
  return runToolWorker<InspectorWorkerRequest, WorkerReply, InspectorWorkerResult>({
    createWorker: () =>
      new Worker(new URL("../../workers/inspectors.worker.ts", import.meta.url), {
        type: "module", name: "army-knife-inspectors",
      }),
    request,
    signal,
    timeoutMs: 5_000,
    parseReply(reply) {
      if (!reply?.ok || !reply.result || reply.result.kind !== request.kind) {
        return { ok: false, code: !reply?.ok ? (reply?.code ?? "INTERNAL_ERROR") : "INTERNAL_ERROR" };
      }
      return { ok: true, value: reply.result };
    },
  });
}
