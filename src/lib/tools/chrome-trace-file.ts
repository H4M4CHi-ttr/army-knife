import { analyzeChromeTrace, CHROME_TRACE_LIMITS, type ChromeTraceReport } from "./chrome-trace";
import { ToolError } from "./errors";

export function traceFileError(file: File): string {
  const name = file.name.toLowerCase();
  const gzip = name.endsWith(".json.gz");
  if (!gzip && !name.endsWith(".json")) return "CHROME_TRACE_FILE";
  const maxBytes = gzip ? CHROME_TRACE_LIMITS.gzipBytes : CHROME_TRACE_LIMITS.inputBytes;
  return file.size > maxBytes ? "INPUT_TOO_LARGE" : "";
}

export async function analyzeChromeTraceFile(file: File): Promise<ChromeTraceReport> {
  const error = traceFileError(file);
  if (error) throw new ToolError(error);
  const gzip = file.name.toLowerCase().endsWith(".gz");
  if (gzip && typeof DecompressionStream !== "function") throw new ToolError("CHROME_TRACE_GZIP_UNAVAILABLE");

  // Feed native decompression in small slices to bound expansion in flight
  // even when a compressed input consists of highly repetitive data.
  let offset = 0;
  const source = new ReadableStream<Uint8Array<ArrayBuffer>>({
    async pull(controller) {
      const end = Math.min(offset + (gzip ? 4096 : 64 * 1024), file.size);
      if (offset === end) {
        controller.close();
        return;
      }
      const chunk = await file.slice(offset, end).arrayBuffer();
      offset = end;
      controller.enqueue(new Uint8Array(chunk));
    },
  });
  const stream = gzip ? source.pipeThrough(new DecompressionStream("gzip")) : source;
  const reader = stream.getReader();
  const decoder = new TextDecoder("utf-8", { fatal: true });
  const parts: string[] = [];
  let total = 0;
  try {
    while (true) {
      const { done, value } = await reader.read().catch(() => {
        throw new ToolError(gzip ? "CHROME_TRACE_GZIP" : "CHROME_TRACE_READ");
      });
      if (done) break;
      total += value.byteLength;
      if (total > CHROME_TRACE_LIMITS.inputBytes) throw new ToolError("CHROME_TRACE_EXPANDED");
      try {
        parts.push(decoder.decode(value, { stream: true }));
      } catch {
        throw new ToolError("CHROME_TRACE_UTF8");
      }
    }
    try {
      parts.push(decoder.decode());
    } catch {
      throw new ToolError("CHROME_TRACE_UTF8");
    }
  } catch (error) {
    // Worker shutdown also aborts native reads. Do not wait on cancellation
    // before telling the caller that an expansion or decoding limit was hit.
    void reader.cancel().catch(() => {});
    throw error;
  } finally {
    reader.releaseLock();
  }
  const input = parts.join("");
  parts.length = 0;
  return analyzeChromeTrace(input);
}
