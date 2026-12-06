import { readFile } from "node:fs/promises";
import { gzipSync } from "node:zlib";
import { expect, test as base, type Route } from "@playwright/test";
import { parsePublicAssets } from "../../scripts/public-assets";
import { chromeTraceMessages } from "../../src/i18n/chrome-trace";
import { CHROME_TRACE_SAMPLE } from "../../src/lib/tools/chrome-trace-sample";

const marker = "PRIVATE_CHROME_TRACE";
const route = "./en/tools/chrome-trace/";
const fixture = "tests/fixtures/chrome-trace/devtools-156.json";
const test = base.extend<{ audit: void }>({
  audit: [async ({ context, page, baseURL }, use) => {
    const assets = parsePublicAssets(await readFile("dist/public-assets.json", "utf8"));
    const requests: { url: string; method: string; headers: Record<string, string>; body: string | null }[] = [];
    const errors: string[] = [];
    context.on("request", request => requests.push({
      url: request.url(), method: request.method(), headers: request.headers(), body: request.postData(),
    }));
    page.on("pageerror", error => errors.push(error.message));
    page.on("websocket", socket => errors.push(socket.url()));
    page.on("console", message => {
      if (message.type() === "error" || message.text().includes(marker)) errors.push(message.text());
    });
    await use();

    for (const request of requests) {
      const url = new URL(request.url);
      expect(url.origin).toBe(new URL(baseURL!).origin);
      expect(url.search).toBe("");
      expect(assets.has(url.pathname)).toBe(true);
      expect(request.method).toBe("GET");
      expect(request.body).toBeNull();
    }
    expect(JSON.stringify(requests)).not.toContain(marker);
    expect(errors).toEqual([]);
  }, { auto: true }],
});

for (const locale of ["en", "ja", "zh-CN", "zh-TW", "ko"] as const) {
  test(`Chrome Trace sample, keyboard and themes in ${locale}`, async ({ page }, testInfo) => {
    const m = chromeTraceMessages[locale];
    expect((await page.goto(`./${locale}/tools/chrome-trace/`))?.status()).toBe(200);
    await expect(page.locator("h1")).toHaveText(m["tool.chrome-trace.name"]);
    await expect(page.locator("#guide-usage")).toContainText(m["chromeTrace.apply"]);
    const file = page.getByLabel(m["chromeTrace.input"], { exact: true });
    await file.focus();
    await expect(file).toBeFocused();
    await page.getByTestId("chrome-trace-sample").focus();
    await page.keyboard.press("Enter");
    const rows = page.getByTestId("chrome-trace-task");
    await expect(rows).toHaveCount(1);
    await expect(rows.first().getByRole("cell").last()).toHaveText("50001");
    await expect(rows.first().getByRole("cell").first()).toHaveCSS("white-space", "nowrap");
    const taskRegion = page.getByRole("region", { name: m["chromeTrace.total"].replace("{count}", "1") });
    await taskRegion.focus();
    await expect(taskRegion).toBeFocused();

    for (const theme of ["light", "dark"] as const) {
      await page.getByTestId("settings-button").click();
      await page.getByTestId(`theme-${theme}`).click();
      await page.getByTestId("settings-close").click();
      await expect(page.locator("html")).toHaveClass(theme === "dark" ? /\bdark\b/ : /^(?!.*\bdark\b)/);
      await page.evaluate(() => document.fonts.ready);
      expect(await page.evaluate(() => document.documentElement.scrollWidth <= document.documentElement.clientWidth + 1)).toBe(true);
      if ((locale === "en" && theme === "light" && testInfo.project.name === "chromium-desktop") ||
        (locale === "ja" && theme === "dark" && testInfo.project.name === "chromium-small")) {
        await testInfo.attach(`chrome-trace-${locale}-${theme}`, {
          body: await page.screenshot({ fullPage: true }), contentType: "image/png",
        });
      }
    }

    await page.getByTestId("chrome-trace-clear").focus();
    await page.keyboard.press("Enter");
    await expect(page.getByTestId("chrome-trace-result")).toHaveCount(0);
  });
}

test("analyzes real-format raw and gzip uploads and separates uncertain, unsupported and empty states", async ({ page }) => {
  await page.goto(route);
  const file = page.locator("#chrome-trace-input");
  const result = page.getByTestId("chrome-trace-result");
  const raw = await readFile(fixture);
  const trace = raw.toString("utf8").replace('"metadata": {', `"metadata": { "ignored": "https://example.invalid/${marker}",`);
  await file.setInputFiles(fixture);
  await expect(page.getByTestId("chrome-trace-task").last()).toContainText("85763");
  const worker = page.waitForEvent("worker");
  await file.setInputFiles({ name: `${marker}.json.gz`, mimeType: "application/gzip", buffer: gzipSync(trace) });
  await expect(result).toHaveCount(0);
  expect((await worker).url()).toMatch(/\/assets\/chrome-trace\.worker-/);
  await expect(page.getByTestId("chrome-trace-task")).toHaveCount(2);
  await expect(page.getByTestId("chrome-trace-task").first()).toContainText("131718");

  const duplicate = JSON.parse(CHROME_TRACE_SAMPLE);
  duplicate.traceEvents.push(duplicate.traceEvents[2]);
  const upload = (json: string) => file.setInputFiles({
    name: "recording.json", mimeType: "application/json", buffer: Buffer.from(json),
  });
  await upload(JSON.stringify(duplicate));
  await expect(page.getByTestId("chrome-trace-issue")).toHaveCount(2);
  await expect(page.getByTestId("chrome-trace-total")).toHaveText(chromeTraceMessages.en["chromeTrace.total"].replace("{count}", "0"));
  await expect(result).not.toContainText(chromeTraceMessages.en["chromeTrace.empty"]);

  await upload(CHROME_TRACE_SAMPLE.replace("50001", "50000"));
  await expect(result).toContainText(chromeTraceMessages.en["chromeTrace.empty"]);
  await upload('{"log":{"entries":[]}}');
  await expect(page.getByRole("alert")).toHaveText(chromeTraceMessages.en["errors.CHROME_TRACE_FORMAT"]);
  await expect(result).toHaveCount(0);

  const storage = await page.evaluate(async () => ({
    preferences: { ...localStorage }, session: { ...sessionStorage }, url: location.href, cookie: document.cookie,
    databases: await indexedDB.databases(), caches: await caches.keys(),
  }));
  expect(Object.keys(storage.preferences).filter(key => key !== "army-knife:preferences:v1")).toEqual([]);
  expect(storage.session).toEqual({});
  expect(storage.databases).toEqual([]);
  expect(storage.caches).toEqual([]);
  expect(JSON.stringify(storage)).not.toContain(marker);
  await page.reload();
  await expect(file).toHaveValue("");
  await expect(result).toHaveCount(0);
  await file.setInputFiles(fixture);
  await expect(result).toBeVisible();
  await page.locator(".back-link").click();
  await page.getByTestId("tool-card-chrome-trace").click();
  await expect(file).toHaveValue("");
  await expect(result).toHaveCount(0);
});

test("cancels the real worker and enforces its deadline", async ({ page, context }) => {
  await page.goto(route);
  await page.clock.install();
  await page.clock.pauseAt(new Date(Date.now() + 2000));
  const m = chromeTraceMessages.en;
  const control = page.getByTestId("apply-control");
  const result = page.getByTestId("chrome-trace-result");
  const workerModule = /\/assets\/chrome-trace\.worker-[^/]+\.js$/;
  const held: Route[] = [];
  const hold = (route: Route) => { held.push(route); };
  await context.route(workerModule, hold);
  try {
    await page.getByTestId("chrome-trace-sample").click();
    await expect(control).toHaveAttribute("data-status", "pending");
    await page.clock.runFor(799);
    await expect(control).toHaveAttribute("data-status", "pending");
    await page.clock.runFor(1);
    await expect(control).toHaveAttribute("data-status", "running");
    await expect.poll(() => held.length).toBe(1);
    await control.getByRole("button", { name: "Cancel", exact: true }).click();
    await expect(control).toHaveAttribute("data-status", "cancelled");
    await expect(result).toHaveCount(0);

    await page.getByTestId("apply-now").click();
    await expect.poll(() => held.length).toBe(2);
    await page.clock.runFor(10_000);
    await expect(page.getByRole("alert")).toContainText("Processing timed out");
    await expect(result).toHaveCount(0);
  } finally {
    await context.unroute(workerModule, hold);
    await Promise.all(held.map(route => route.continue().catch(() => {})));
  }
  await page.getByTestId("apply-now").click();
  await expect(result).toContainText(m["chromeTrace.total"].replace("{count}", "1"));
});
