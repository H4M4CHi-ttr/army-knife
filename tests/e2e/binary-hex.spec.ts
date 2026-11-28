import { readFile } from "node:fs/promises";
import { expect, test, type Route } from "@playwright/test";
import { parsePublicAssets } from "../../scripts/public-assets";
import { binaryHexMessages } from "../../src/i18n/binary-hex";

const route = "./en/tools/binary-hex/";
const marker = "SYNTHETIC_BINARY_PRIVATE_7396";

for (const [locale, messages] of Object.entries(binaryHexMessages)) {
  test(`binary viewer sample and themes in ${locale}`, async ({ page }, testInfo) => {
    const response = await page.goto(`./${locale}/tools/binary-hex/`);
    expect(response?.status()).toBe(200);
    await expect(page.getByRole("heading", { level: 1 })).toHaveText(messages["tool.binary-hex.name"]);
    await expect(page.locator("#page-guide")).toHaveAttribute("data-locale", locale);
    await expect(page.locator("#binary-hex-input")).toHaveValue("");
    await page.getByTestId("binary-hex-sample").focus();
    await page.keyboard.press("Enter");
    await expect(page.getByTestId("binary-hex-dump")).toContainText("41 72 6D 79 20 4B 6E 69 66 65 00 FF");
    await expect(page.getByTestId("binary-hex-utf8")).toHaveText("Army Knife\\u{0000}� 日本\\u{000A}©");
    await page.locator("#binary-hex-pattern").fill("E6");
    await expect(page.getByTestId("binary-hex-match")).toHaveText(["0x0000000d", "0x00000010"]);

    for (const theme of ["light", "dark"] as const) {
      await page.getByTestId("settings-button").click();
      await page.getByTestId(`theme-${theme}`).click();
      await page.getByTestId("settings-close").click();
      await expect(page.locator("html")).toHaveClass(theme === "dark" ? /\bdark\b/ : /^(?!.*\bdark\b)/);
      await page.evaluate(() => document.fonts.ready);
      expect(await page.evaluate(() => document.documentElement.scrollWidth <= document.documentElement.clientWidth + 1)).toBe(true);

      const desktop = locale === "en" && theme === "light" && testInfo.project.name === "chromium-desktop";
      const narrow = locale === "ja" && theme === "dark" && testInfo.project.name === "chromium-small";
      if (desktop || narrow) {
        await page.evaluate(() => {
          if (document.activeElement instanceof HTMLElement) document.activeElement.blur();
          window.scrollTo(0, 0);
        });
        const name = `binary-hex-${locale}-${theme}-${testInfo.project.name.slice(9)}`;
        const path = process.env.ARMY_KNIFE_CAPTURE_SCREENSHOTS === "1" ? `docs/screenshots/${name}.png` : undefined;
        await testInfo.attach(name, {
          body: await page.screenshot({ fullPage: true, animations: "disabled", path }),
          contentType: "image/png",
        });
      }
    }
  });
}

test("strict pasted bytes, exact keyboard jumps, split UTF-8, and EOF", async ({ page }) => {
  await page.goto(route);
  const hex = page.locator("#binary-hex-input");
  const jump = page.getByRole("textbox", { name: "Jump to byte offset" });
  const pattern = page.locator("#binary-hex-pattern");
  const searchStart = page.locator("#binary-hex-search-offset");
  const dump = page.getByTestId("binary-hex-dump");
  const span = page.getByTestId("binary-hex-span");
  const textPreview = page.getByTestId("binary-hex-utf8");

  await hex.fill("0041ff" + "61".repeat(508) + "c3a9");
  await expect(span).toHaveText("Bytes [0, 512) of 513");
  await expect(textPreview).toHaveText(/^\\u\{0000\}A�a{508}�$/);
  await expect(dump).toContainText("0x00000000  00 41 FF");
  await dump.focus();
  await expect(dump).toBeFocused();
  await page.getByRole("button", { name: "Next page" }).click();
  await expect(span).toHaveText("Bytes [512, 513) of 513");
  await expect(textPreview).toHaveText("�");
  await page.getByRole("button", { name: "Previous page" }).click();
  await expect(span).toHaveText("Bytes [0, 512) of 513");

  await jump.fill("0x1ff");
  await jump.press("Enter");
  await expect(span).toHaveText("Bytes [511, 513) of 513");
  await expect(textPreview).toHaveText("é");
  await expect(dump).toContainText("0x000001ff  C3 A9");
  await jump.fill("00000000000000000001");
  await jump.press("Enter");
  await expect(page.getByRole("alert")).toHaveText(binaryHexMessages.en["errors.BINARY_HEX_OFFSET"]);
  await expect(span).toHaveText("Bytes [511, 513) of 513");
  await jump.fill("513");
  await jump.press("Enter");
  await expect(page.getByTestId("binary-hex-empty")).toHaveText(binaryHexMessages.en["binaryHex.eof"]);
  await expect(dump).toHaveCount(0);
  await expect(page.getByRole("button", { name: "Copy", exact: true })).toHaveCount(0);

  await pattern.fill("61");
  await expect(page.getByTestId("binary-hex-matches")).toContainText("Matches found: 508 · Offsets shown: 64");
  await searchStart.fill("00000000000000000001");
  await expect(page.getByRole("alert")).toHaveText(binaryHexMessages.en["errors.BINARY_HEX_OFFSET"]);
  await expect(page.getByTestId("binary-hex-matches")).toHaveCount(0);
  await searchStart.fill("0");
  await expect(page.getByTestId("binary-hex-match")).toHaveCount(64);
  await pattern.fill("61 ".repeat(400));
  await expect(page.getByRole("alert")).toBeVisible();
  await expect(page.getByTestId("binary-hex-matches")).toHaveCount(0);

  await hex.fill("A B");
  await expect(page.getByRole("alert")).toHaveText(binaryHexMessages.en["errors.BINARY_HEX_SYNTAX"]);
  await expect(span).toHaveCount(0);
  await hex.fill("00".repeat(32769));
  await expect(page.getByRole("alert")).toBeVisible();
  await expect(span).toHaveCount(0);
  await page.locator("#binary-hex-file").setInputFiles({
    name: "empty.bin", mimeType: "application/octet-stream", buffer: Buffer.alloc(0),
  });
  await expect(page.getByTestId("binary-hex-empty")).toHaveText(binaryHexMessages.en["binaryHex.empty"]);
  await expect(page.getByRole("alert")).toHaveCount(0);
  await page.getByTestId("binary-hex-sample").click();
  await expect(pattern).toHaveValue("");
  await expect(page.getByRole("alert")).toHaveCount(0);
});

test("deferred searches support wait, manual apply, cancellation, timeout, and range errors", async ({ page, context }) => {
  await page.clock.install({ time: new Date("2026-11-28T00:00:00Z") });
  await page.goto(route);
  await page.clock.pauseAt(new Date("2026-11-28T00:01:00Z"));
  await page.locator("#binary-hex-file").setInputFiles({
    name: "zeros.bin", mimeType: "application/octet-stream", buffer: Buffer.alloc(4098),
  });
  await expect(page.getByTestId("binary-hex-dump")).toBeVisible();
  const pattern = page.locator("#binary-hex-pattern");
  const length = page.locator("#binary-hex-search-length");
  const control = page.getByTestId("apply-control");
  const matches = page.getByTestId("binary-hex-matches");
  await length.fill("4098");
  await pattern.fill("00 00");
  await expect(control).toHaveAttribute("data-status", "pending");
  await page.getByTestId("binary-hex-cancel").click();
  await page.clock.fastForward(1000);
  await expect(control).toHaveAttribute("data-status", "cancelled");
  await expect(matches).toHaveCount(0);
  await page.getByTestId("auto-apply-toggle").uncheck();
  await pattern.fill("00");
  await expect(control).toHaveAttribute("data-status", "manual");

  const workerModule = /\/inspectors\.worker-[^/]+\.js$/;
  let held: Route | undefined;
  const hold = (route: Route) => { held = route; };
  async function releaseWorker() {
    const route = held;
    held = undefined;
    await route?.continue().catch(() => {});
  }
  await context.route(workerModule, hold);
  try {
    await page.getByTestId("apply-now").click();
    await expect(control).toHaveAttribute("data-status", "running");
    await expect.poll(() => held?.request().url()).toMatch(workerModule);
    await control.getByRole("button", { name: "Cancel", exact: true }).click();
    await expect(control).toHaveAttribute("data-status", "cancelled");
    await releaseWorker();
    await page.getByTestId("apply-now").click();
    await expect.poll(() => held?.request().url()).toMatch(workerModule);
    await page.clock.fastForward(5000);
    await expect(control).toHaveAttribute("data-status", "error");
    await expect(page.getByRole("alert")).toContainText("Processing timed out");
    await expect(matches).toHaveCount(0);
    await releaseWorker();
    await page.getByTestId("apply-now").click();
    await expect.poll(() => held?.request().url()).toMatch(workerModule);
    await pattern.fill("00 00");
    await expect(control).toHaveAttribute("data-status", "manual");
    await expect(matches).toHaveCount(0);
  } finally {
    await context.unroute(workerModule, hold);
    await releaseWorker();
  }

  await pattern.fill("00");
  await page.getByTestId("apply-now").click();
  await expect(matches).toContainText("Matches found: 4098 · Offsets shown: 64");
  await length.fill("4099");
  await expect(matches).toHaveCount(0);
  await expect(page.getByRole("alert")).toHaveText(binaryHexMessages.en["errors.BINARY_HEX_RANGE"]);
  await length.fill("0x1002");
  await pattern.fill("00 00");
  await page.getByTestId("auto-apply-toggle").check();
  await expect(control).toHaveAttribute("data-status", "pending");
  await page.clock.fastForward(799);
  await expect(matches).toHaveCount(0);
  await page.clock.fastForward(1);
  await expect(matches).toContainText("Matches found: 4097 · Offsets shown: 64");
});

interface BinaryTestAudit {
  slices: [number, number][];
  reads: number[];
  workerWindows: { isFile: boolean; size: number; start: number; length: number }[];
  copied: string | undefined;
}
declare global {
  interface Window {
    binaryTestAudit: BinaryTestAudit;
  }
}

test("large local file stays sliced and inert, worker receives only its window, and copy emits the current dump", async ({ page, context, baseURL }) => {
  const allowed = parsePublicAssets(await readFile("dist/public-assets.json", "utf8"));
  const origin = new URL(baseURL!).origin;
  const requests: { url: string; method: string; headers: Record<string, string>; body: string | null }[] = [];
  const diagnostics: string[] = [];
  context.on("request", request => requests.push({
    url: request.url(), method: request.method(), headers: request.headers(), body: request.postData(),
  }));
  page.on("pageerror", error => diagnostics.push(error.message));
  page.on("websocket", socket => diagnostics.push(socket.url()));
  page.on("console", message => {
    if (message.type() === "error" || message.text().includes(marker)) diagnostics.push(message.text());
  });

  await page.addInitScript(() => {
    document.addEventListener("securitypolicyviolation", event => console.error(event.violatedDirective));
    const audit: BinaryTestAudit = window.binaryTestAudit = { slices: [], reads: [], workerWindows: [], copied: undefined };
    const slices = new WeakSet<Blob>();
    const originalSlice = Blob.prototype.slice;
    Blob.prototype.slice = function (this: Blob, start, end, type) {
      const slice = originalSlice.call(this, start, end, type);
      if (this instanceof File) {
        audit.slices.push([start!, end!]);
        slices.add(slice);
      }
      return slice;
    };
    const originalRead = Blob.prototype.arrayBuffer;
    Blob.prototype.arrayBuffer = function (this: Blob) {
      if (this instanceof File || slices.has(this)) audit.reads.push(this.size);
      return originalRead.call(this);
    };
    const originalPost = Worker.prototype.postMessage;
    Worker.prototype.postMessage = function (this: Worker, message: unknown, options?: Transferable[] | StructuredSerializeOptions) {
      const request = message as { kind: string; input: { window: Blob; start: number; length: number } } | undefined;
      if (request?.kind === "binary-hex") {
        const { window, start, length } = request.input;
        audit.workerWindows.push({ isFile: window instanceof File, size: window.size, start, length });
      }
      Reflect.apply(originalPost, this, [message, options]);
    };
    Object.defineProperty(navigator, "clipboard", {
      value: { writeText: async (text: string) => { audit.copied = text; } },
    });
  });

  await page.goto(route);
  await expect(page.locator("#binary-hex-input")).toBeEditable();
  const clientState = () => page.evaluate(async () => ({
    local: { ...localStorage }, session: { ...sessionStorage }, url: location.href,
    cookie: document.cookie, databases: await indexedDB.databases(), caches: await caches.keys(),
  }));
  const before = await clientState();
  expect(Object.keys(before.local).every(key => key === "army-knife:preferences:v1")).toBe(true);
  expect(before.session).toEqual({});
  expect(before.databases).toEqual([]);
  expect(before.caches).toEqual([]);
  const start = 64 * 1024 * 1024;
  await page.locator("#binary-hex-file").evaluate((field: HTMLInputElement, privateMarker) => {
    const block = new Blob([new Uint8Array(1024 * 1024)], { type: "application/octet-stream" });
    const tail = new Uint8Array(8192).fill(0x11);
    tail.set([0xfe, 0xed, 0xfe, 0xed, 0xfe], 100);
    tail.set(new TextEncoder().encode(`<em>${privateMarker}</em>\u202e`), 7000);
    const file = new File([...Array(64).fill(block), tail], `<i>${privateMarker}\u202e.bin`);
    const transfer = new DataTransfer();
    transfer.items.add(file);
    field.files = transfer.files;
    field.dispatchEvent(new Event("change", { bubbles: true }));
  }, marker);
  await expect(page.getByTestId("binary-hex-filename")).toContainText(`<i>${marker}\\u{202E}.bin`);
  await expect(page.getByTestId("binary-hex-filename").locator("i")).toHaveCount(0);
  await expect(page.getByTestId("binary-hex-span")).toHaveText(`Bytes [0, 512) of ${start + 8192}`);
  const jump = page.getByRole("textbox", { name: "Jump to byte offset" });
  await jump.fill("0x" + (start + 7000).toString(16));
  await jump.press("Enter");
  const dump = page.getByTestId("binary-hex-dump");
  const preview = page.getByTestId("binary-hex-utf8");
  await expect(preview).toContainText(`<em>${marker}</em>\\u{202E}`);
  await expect(preview.locator("em")).toHaveCount(0);
  expect(await page.evaluate(() => window.binaryTestAudit.copied)).toBeUndefined();
  await page.getByRole("button", { name: "Copy", exact: true }).click();
  await expect.poll(() => page.evaluate(() => window.binaryTestAudit.copied)).toBe(await dump.textContent());
  await expect(page.getByRole("button", { name: "Download", exact: true })).toHaveCount(0);

  await page.locator("#binary-hex-search-offset").fill(String(start));
  await page.locator("#binary-hex-search-length").fill("8192");
  await page.locator("#binary-hex-pattern").fill("FE ED FE");
  await expect(page.getByTestId("binary-hex-matches")).toContainText("Matches found: 2 · Offsets shown: 2");
  const hits = page.getByTestId("binary-hex-match");
  await expect(hits).toHaveText(["0x04000064", "0x04000066"]);
  await hits.last().focus();
  await page.keyboard.press("Enter");
  await expect(page.getByRole("heading", { name: "Current byte page" })).toBeFocused();
  await expect(dump).toContainText("0x04000066  FE ED FE");

  const audit = await page.evaluate(() => window.binaryTestAudit);
  expect(audit.slices).toEqual([[0, 512], [start + 7000, start + 7512], [start, start + 8192], [start + 102, start + 614]]);
  expect(audit.reads).toEqual([512, 512, 512]);
  expect(audit.workerWindows).toEqual([{ isFile: false, size: 8192, start, length: 8192 }]);
  expect(await clientState()).toEqual(before);
  await page.reload();
  await expect(page.locator("#binary-hex-input")).toHaveValue("");
  await expect(page.getByTestId("binary-hex-span")).toHaveCount(0);
  await expect(page.getByTestId("binary-hex-matches")).toHaveCount(0);

  for (const request of requests) {
    const url = new URL(request.url);
    expect(url.origin).toBe(origin);
    expect(url.search).toBe("");
    expect(allowed.has(url.pathname)).toBe(true);
    expect(request.method).toBe("GET");
    expect(request.body).toBeNull();
  }
  expect(requests.some(request => /\/inspectors\.worker-[^/]+\.js$/.test(request.url))).toBe(true);
  expect(JSON.stringify(requests)).not.toContain(marker);
  expect(diagnostics).toEqual([]);
});
