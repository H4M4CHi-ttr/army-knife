import { afterEach, beforeEach, describe, expect, it, vi } from "vite-plus/test";
import { ToolError } from "./tools/errors";
import { runToolWorker, runWorkerTask } from "./worker-task";

interface Reply {
  id?: number;
  ok: boolean;
  value?: string;
  code?: string;
}

class MockWorker {
  onmessage: ((event: MessageEvent<Reply>) => void) | null = null;
  onerror: ((event: ErrorEvent) => void) | null = null;
  onmessageerror: ((event: MessageEvent<unknown>) => void) | null = null;
  postMessage = vi.fn();
  terminate = vi.fn();
}

describe("runWorkerTask and runToolWorker", () => {
  beforeEach(() => vi.useFakeTimers());
  afterEach(() => vi.useRealTimers());

  it("rejects immediately when pre-aborted without creating a worker or timer", async () => {
    const controller = new AbortController();
    controller.abort();
    const createWorker = vi.fn(() => new MockWorker() as unknown as Worker);

    await expect(
      runToolWorker({
        createWorker,
        request: "payload",
        signal: controller.signal,
        timeoutMs: 5_000,
        parseReply: () => ({ ok: true, value: "unused" }),
      }),
    ).rejects.toMatchObject({ name: "ToolError", code: "CANCELLED" });

    expect(createWorker).not.toHaveBeenCalled();
    expect(vi.getTimerCount()).toBe(0);
  });

  it("ignores non-matching messages until settlement and cleans up on resolve", async () => {
    const mock = new MockWorker();
    const controller = new AbortController();
    const task = runWorkerTask<string, Reply, string, ToolError>({
      createWorker: () => mock as unknown as Worker,
      request: "hello",
      signal: controller.signal,
      timeoutMs: 5_000,
      onAbort: () => new ToolError("CANCELLED"),
      onTimeout: () => new ToolError("TIMEOUT"),
      onWorkerError: () => new ToolError("INTERNAL_ERROR"),
      onMessage(reply, settle) {
        if (reply.id !== 1) return;
        settle.resolve(reply.value ?? "");
      },
    });

    expect(mock.postMessage).toHaveBeenCalledWith("hello");
    mock.onmessage!({ data: { id: 99, ok: true, value: "wrong" } } as MessageEvent<Reply>);
    expect(mock.terminate).not.toHaveBeenCalled();

    mock.onmessage!({ data: { id: 1, ok: true, value: "done" } } as MessageEvent<Reply>);
    await expect(task).resolves.toBe("done");
    expect(mock.terminate).toHaveBeenCalledOnce();
    expect(mock.onmessage).toBeNull();
    expect(mock.onerror).toBeNull();
    expect(mock.onmessageerror).toBeNull();
    expect(vi.getTimerCount()).toBe(0);
  });

  it("passes transferable buffers when provided", async () => {
    const mock = new MockWorker();
    const buffer = new ArrayBuffer(8);
    const task = runToolWorker({
      createWorker: () => mock as unknown as Worker,
      request: { bytes: buffer },
      transfer: [buffer],
      signal: new AbortController().signal,
      timeoutMs: 5_000,
      parseReply: (reply: Reply) =>
        reply.ok ? { ok: true, value: reply.value ?? "" } : { ok: false, code: "FAIL" },
    });

    expect(mock.postMessage).toHaveBeenCalledWith({ bytes: buffer }, [buffer]);
    mock.onmessage!({ data: { ok: true, value: "transferred" } } as MessageEvent<Reply>);
    await expect(task).resolves.toBe("transferred");
  });

  it("handles worker error, messageerror, constructor failure, and single-settlement races", async () => {
    const failingInit = runToolWorker({
      createWorker: () => {
        throw new Error("Blocked");
      },
      request: "x",
      signal: new AbortController().signal,
      timeoutMs: 5_000,
      parseReply: () => ({ ok: true, value: "unused" }),
    });
    await expect(failingInit).rejects.toMatchObject({ code: "INTERNAL_ERROR" });
    expect(vi.getTimerCount()).toBe(0);

    const mockError = new MockWorker();
    const preventDefault = vi.fn();
    const errorTask = runToolWorker({
      createWorker: () => mockError as unknown as Worker,
      request: "x",
      signal: new AbortController().signal,
      timeoutMs: 5_000,
      parseReply: (reply: Reply) => ({ ok: true, value: reply.value ?? "" }),
    });
    const staleMessageHandler = mockError.onmessage!;
    mockError.onerror!({ preventDefault } as unknown as ErrorEvent);
    staleMessageHandler({ data: { ok: true, value: "late" } } as MessageEvent<Reply>);
    await expect(errorTask).rejects.toMatchObject({ code: "INTERNAL_ERROR" });
    expect(preventDefault).toHaveBeenCalledOnce();
    expect(mockError.terminate).toHaveBeenCalledOnce();

    const mockCloneError = new MockWorker();
    const cloneTask = runToolWorker({
      createWorker: () => mockCloneError as unknown as Worker,
      request: "x",
      signal: new AbortController().signal,
      timeoutMs: 5_000,
      parseReply: () => ({ ok: true, value: "unused" }),
    });
    mockCloneError.onmessageerror!({} as MessageEvent<unknown>);
    await expect(cloneTask).rejects.toMatchObject({ code: "INTERNAL_ERROR" });
    expect(mockCloneError.terminate).toHaveBeenCalledOnce();
  });
});
