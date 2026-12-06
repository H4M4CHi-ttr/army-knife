import { analyzeChromeTraceFile } from "@/lib/tools/chrome-trace-file";
import { ToolError } from "@/lib/tools/errors";

self.onmessage = async (event: MessageEvent<File>) => {
  try {
    self.postMessage({ report: await analyzeChromeTraceFile(event.data) });
  } catch (error) {
    self.postMessage({ code: error instanceof ToolError ? error.code : "INTERNAL_ERROR" });
  }
};
