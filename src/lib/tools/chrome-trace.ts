import { ToolError } from "./errors";
import { checkedJsonNumber, parseJsonSafely, type JsonValue } from "./json";

export const CHROME_TRACE_LIMITS = {
  gzipBytes: 4 * 1024 * 1024,
  inputBytes: 8 * 1024 * 1024,
  events: 50_000,
  nodes: 250_000,
  depth: 64,
  preview: 100,
  timeoutMs: 10_000,
} as const;

const runTaskCategory = "disabled-by-default-devtools.timeline";

function hasRunTaskCategory(categories: string): boolean {
  // A category can consume most of the byte budget. Search without splitting it.
  let offset = 0;
  while (true) {
    const start = categories.indexOf(runTaskCategory, offset);
    if (start < 0) return false;
    const end = start + runTaskCategory.length;
    if (
      (start === 0 || categories[start - 1] === ",") &&
      (end === categories.length || categories[end] === ",")
    ) return true;
    offset = end;
  }
}

type TraceObject = Record<string, JsonValue>;
type Thread = { pid: number; tid: number };

interface Task extends Thread {
  index: number;
  ts: number;
  dur: number;
}

interface Diagnostic {
  index: number;
  reason: "thread" | "timing" | "duplicate" | "overlap";
}

export interface ChromeTraceReport {
  events: number;
  threads: number;
  total: number;
  tasks: Task[];
  issueCount: number;
  issues: Diagnostic[];
}

function object(value: JsonValue | undefined): TraceObject | undefined {
  return value !== null && typeof value === "object" && !Array.isArray(value) ? value : undefined;
}

function safeUnsigned(value: JsonValue | undefined): value is number {
  return typeof value === "number" && Number.isSafeInteger(value) && value >= 0;
}

function identity(event: TraceObject): Thread | undefined {
  const { pid, tid } = event;
  if (safeUnsigned(pid) && safeUnsigned(tid)) return { pid, tid };
}

function threadKey({ pid, tid }: Thread): string {
  return `${pid}:${tid}`;
}

function traceNumber(token: string, path: readonly (string | number)[]): number | null {
  if (
    path.length !== 3 || path[0] !== "traceEvents" || typeof path[1] !== "number" ||
    (path[2] !== "pid" && path[2] !== "tid" && path[2] !== "ts" && path[2] !== "dur")
  ) return null;
  try {
    return checkedJsonNumber(token);
  } catch (error) {
    if (error instanceof ToolError && error.code === "JSON_NUMBER_PRECISION") return null;
    throw error;
  }
}

export function analyzeChromeTrace(input: string): ChromeTraceReport {
  let parsed: JsonValue;
  try {
    parsed = parseJsonSafely(input, CHROME_TRACE_LIMITS, {
      number: traceNumber,
      arrayLimit: (path) => path.length === 1 && path[0] === "traceEvents"
        ? { count: CHROME_TRACE_LIMITS.events, error: "CHROME_TRACE_EVENTS" }
        : undefined,
    });
  } catch (error) {
    if (error instanceof ToolError && error.code === "JSON_NODE_LIMIT") {
      throw new ToolError("CHROME_TRACE_VALUES");
    }
    throw error;
  }
  const document = object(parsed);
  const metadata = object(document?.metadata);
  if (
    !document || metadata?.source !== "DevTools" || metadata.dataOrigin !== "TraceEvents" ||
    !Array.isArray(document.traceEvents)
  ) {
    throw new ToolError("CHROME_TRACE_FORMAT");
  }
  const events = document.traceEvents;

  const issues: Diagnostic[] = [];
  const diagnostic = (index: number, reason: Diagnostic["reason"]) => issues.push({ index, reason });
  const namesByThread = new Map<string, Set<string>>();
  const rendererNames: { key: string; index: number }[] = [];
  let unidentifiedRenderer = false;
  for (const [offset, value] of events.entries()) {
    const event = object(value);
    if (!event) throw new ToolError("CHROME_TRACE_FORMAT");
    if (event.ph !== "M" || event.cat !== "__metadata" || event.name !== "thread_name") continue;
    const name = object(event.args)?.name;
    const thread = identity(event);
    if (!thread) {
      if (name === "CrRendererMain") {
        unidentifiedRenderer = true;
        diagnostic(offset + 1, "thread");
      }
      continue;
    }
    const key = threadKey(thread);
    const names = namesByThread.get(key) ?? new Set<string>();
    names.add(typeof name === "string" ? name : "");
    namesByThread.set(key, names);
    if (name === "CrRendererMain") rendererNames.push({ key, index: offset + 1 });
  }

  const rendererThreads = new Set<string>();
  const ambiguousThreads = new Set<string>();
  for (const [key, names] of namesByThread) {
    if (names.has("CrRendererMain")) {
      (names.size === 1 ? rendererThreads : ambiguousThreads).add(key);
    }
  }
  for (const { key, index } of rendererNames) {
    if (ambiguousThreads.has(key)) diagnostic(index, "thread");
  }
  if (!rendererNames.length && !unidentifiedRenderer) {
    throw new ToolError("CHROME_TRACE_RENDERER");
  }

  const tasksByThread = new Map<string, Task[]>();
  for (const [offset, value] of events.entries()) {
    const event = value as TraceObject;
    if (
      event.name !== "RunTask" || event.ph !== "X" ||
      typeof event.cat !== "string" || !hasRunTaskCategory(event.cat)
    ) continue;
    const index = offset + 1;
    const thread = identity(event);
    if (!thread) {
      diagnostic(index, "thread");
      continue;
    }
    const key = threadKey(thread);
    if (ambiguousThreads.has(key) || !namesByThread.has(key) || namesByThread.get(key)?.has("")) {
      diagnostic(index, "thread");
      continue;
    }
    if (!rendererThreads.has(key)) continue;
    const { ts, dur } = event;
    if (!safeUnsigned(ts) || !safeUnsigned(dur) || !Number.isSafeInteger(ts + dur)) {
      diagnostic(index, "timing");
      continue;
    }
    // Empty half-open intervals cannot be long or overlap a real task.
    if (dur === 0) continue;
    const tasks = tasksByThread.get(key) ?? [];
    tasks.push({ ...thread, index, ts, dur });
    tasksByThread.set(key, tasks);
  }

  const longTasks: Task[] = [];
  for (const tasks of tasksByThread.values()) {
    tasks.sort((a, b) => a.ts - b.ts || b.dur - a.dur);
    // Connected sets of overlapping half-open intervals are all uncertain.
    // Even a short overlapping record can make a longer record ambiguous.
    let start = 0;
    while (start < tasks.length) {
      const first = tasks[start]!;
      let end = start + 1;
      let maxEnd = first.ts + first.dur;
      while (end < tasks.length) {
        const task = tasks[end]!;
        if (task.ts >= maxEnd) break;
        maxEnd = Math.max(maxEnd, task.ts + task.dur);
        end += 1;
      }
      if (end === start + 1) {
        if (first.dur > 50_000) longTasks.push(first);
      } else {
        for (let i = start; i < end; i += 1) {
          const task = tasks[i]!;
          const previous = tasks[i - 1], next = tasks[i + 1];
          const matches = (other: Task | undefined) => other?.ts === task.ts && other.dur === task.dur;
          diagnostic(task.index, matches(previous) || matches(next) ? "duplicate" : "overlap");
        }
      }
      start = end;
    }
  }

  longTasks.sort((a, b) => b.dur - a.dur || a.index - b.index);
  issues.sort((a, b) => a.index - b.index);
  return {
    events: events.length,
    threads: rendererThreads.size,
    total: longTasks.length,
    tasks: longTasks.slice(0, CHROME_TRACE_LIMITS.preview),
    issueCount: issues.length,
    issues: issues.slice(0, CHROME_TRACE_LIMITS.preview),
  };
}
