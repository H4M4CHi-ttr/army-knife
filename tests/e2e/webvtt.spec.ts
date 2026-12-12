import { readFile } from "node:fs/promises";
import { expect, test } from "@playwright/test";
import { parsePublicAssets } from "../../scripts/public-assets";
import { webVttMessages } from "../../src/i18n/webvtt";
import { WEBVTT_LIMITS, WEBVTT_SAMPLE } from "../../src/lib/tools/webvtt";

for (const locale of ["en", "ja", "zh-CN", "zh-TW", "ko"] as const) {
  test(`checks WebVTT subtitle timing in ${locale}`, async ({ page }, testInfo) => {
    const messages = webVttMessages[locale];
    expect((await page.goto(`./${locale}/tools/webvtt/`))?.status()).toBe(200);
    await expect(page.locator("h1")).toHaveText(messages["tool.webvtt.name"]);
    await expect(page.locator("#page-guide")).toContainText(messages["webvtt.example"]);
    await page.getByTestId("webvtt-sample").focus();
    await page.keyboard.press("Enter");
    const range = page.getByTestId("webvtt-range");
    await expect(range).toContainText("00:02.500 – 00:03.000");
    await expect(range).toContainText(messages["webvtt.lines"].replace("{lines}", "3, 6").replace("{ms}", "500"));
    await expect(page.getByTestId("webvtt-report")).toContainText(messages["webvtt.explain"]);

    for (const theme of ["dark", "light"]) {
      await page.getByTestId("settings-button").click();
      await page.getByTestId(`theme-${theme}`).click();
      await page.getByTestId("settings-close").click();
      await expect(page.locator("html")).toHaveClass(theme === "dark" ? /\bdark\b/ : /^(?!.*\bdark\b)/);
      await page.evaluate(() => document.fonts.ready);
      expect(await page.evaluate(() => document.documentElement.scrollWidth <= document.documentElement.clientWidth + 1)).toBe(true);
      if ((locale === "en" && theme === "light" && testInfo.project.name === "chromium-desktop") ||
          (locale === "ja" && theme === "dark" && testInfo.project.name === "firefox-small")) {
        await testInfo.attach(`webvtt-${locale}-${theme}`, { body: await page.screenshot({ fullPage: true }), contentType: "image/png" });
      }
    }
  });
}

test("finds WebVTT from home, validates edits and keeps local files private", async ({ page, baseURL }) => {
  const assets = parsePublicAssets(await readFile("dist/public-assets.json", "utf8"));
  const requests: { url: URL; method: string; body: string | null }[] = [];
  const sockets: string[] = [];
  const errors: string[] = [];
  page.on("request", request => requests.push({ url: new URL(request.url()), method: request.method(), body: request.postData() }));
  page.on("websocket", socket => sockets.push(socket.url()));
  page.on("pageerror", error => errors.push(error.message));

  const messages = webVttMessages.en;
  await page.goto("./en/");
  await page.locator(".global-search").fill("webvtt");
  await page.getByTestId("tool-card-webvtt").click();
  await expect(page).toHaveURL(/\/en\/tools\/webvtt\/$/);
  const input = page.getByRole("textbox", { name: messages["webvtt.input"] });
  const report = page.getByTestId("webvtt-report");
  const range = page.getByTestId("webvtt-range");
  const synthetic = WEBVTT_SAMPLE.replace("Ready?", "<img src='/SYNTHETIC_VTT_PRIVATE_713'>");
  await page.getByTestId("webvtt-sample").click();
  await expect(range).toContainText("500 ms");
  await input.fill(synthetic.replace("00:02.500", "00:04.000"));
  await expect(report).toHaveCount(0);
  await expect(page.getByRole("alert")).toContainText("Line 6 must end later");
  await input.fill(synthetic.replace("00:02.500", "00:02.999"));
  await expect(range).toContainText("Lines 3, 6 · 1 ms");
  await input.evaluate((field: HTMLTextAreaElement, size) => {
    field.select();
    const event = new Event("paste", { bubbles: true, cancelable: true });
    Object.defineProperty(event, "clipboardData", { value: { getData: () => "x".repeat(size + 1) } });
    field.dispatchEvent(event);
  }, WEBVTT_LIMITS.bytes);
  await expect(report).toHaveCount(0);
  await expect(page.getByRole("alert")).toBeVisible();

  const file = page.locator("#webvtt-input-file");
  const metadata = { name: "synthetic.vtt", mimeType: "text/vtt" };
  await file.setInputFiles({ ...metadata, buffer: Buffer.from([0xff]) });
  await expect(page.getByRole("alert")).toContainText("UTF-8");
  await file.setInputFiles({ ...metadata, buffer: Buffer.from("\uFEFF" + synthetic.replaceAll("\n", "\r\n")) });
  await expect(range).toContainText("Lines 3, 6 · 500 ms");
  await expect(input).toBeEditable();
  await expect(report).not.toContainText("SYNTHETIC_VTT_PRIVATE_713");
  await expect(page.locator("img[src*=SYNTHETIC_VTT_PRIVATE_713]")).toHaveCount(0);
  expect(await page.evaluate(() => JSON.stringify([location.href, localStorage, sessionStorage]))).not.toContain("SYNTHETIC_VTT_PRIVATE_713");
  await page.reload();
  await expect(input).toHaveValue("");
  await expect(report).toHaveCount(0);

  expect(sockets).toEqual([]);
  expect(errors).toEqual([]);
  for (const { url, method, body } of requests) {
    expect(url.origin).toBe(new URL(baseURL!).origin);
    expect(url.search).toBe("");
    expect(assets.has(url.pathname)).toBe(true);
    expect(method).toBe("GET");
    expect(body).toBeNull();
  }
});

test("pages through changing cue combinations and resets the page on edit", async ({ page }) => {
  await page.goto("./en/tools/webvtt/");
  const input = page.getByRole("textbox", { name: webVttMessages.en["webvtt.input"] });
  const short = Array.from({ length: 21 }, (_, i) => {
    const seconds = String(i).padStart(2, "0");
    return `00:${seconds}.000 --> 00:${seconds}.500\nB`;
  });
  await input.fill(["WEBVTT", "00:00.000 --> 00:30.000\nA", ...short].join("\n\n"));
  const report = page.getByTestId("webvtt-report");
  const ranges = page.getByTestId("webvtt-range");
  await expect(ranges).toHaveCount(20);
  await expect(report).toContainText("1–20 / 21");
  await report.getByRole("button", { name: "Next" }).click();
  await expect(ranges).toHaveCount(1);
  await expect(ranges).toContainText("00:20.000 – 00:20.500");
  await input.fill(WEBVTT_SAMPLE);
  await expect(ranges).toContainText("Lines 3, 6 · 500 ms");
});

test("replacing a pending file with Sample or Clear keeps the editor responsive", async ({ page }) => {
  await page.goto("./en/tools/webvtt/");
  await page.evaluate(() => {
    const read = File.prototype.arrayBuffer;
    File.prototype.arrayBuffer = async function () {
      await new Promise<void>(resolve => window.addEventListener("finish-vtt-read", () => resolve(), { once: true }));
      return read.call(this);
    };
  });
  const input = page.locator("#webvtt-input");
  const range = page.getByTestId("webvtt-range");
  for (const sample of [true, false]) {
    const action = sample ? page.getByTestId("webvtt-sample") : page.getByRole("button", { name: "Clear", exact: true });
    await page.locator("#webvtt-input-file").setInputFiles({
      name: "pending.vtt", mimeType: "text/vtt", buffer: Buffer.from("WEBVTT\n\nNOTE pending"),
    });
    await expect(input).toBeDisabled();
    await expect(range).toHaveCount(0);
    await action.click();
    await page.evaluate(() => window.dispatchEvent(new Event("finish-vtt-read")));
    await expect(input).toBeEditable();
    await expect(input).toHaveValue(sample ? WEBVTT_SAMPLE : "");
    if (!sample) await input.fill(WEBVTT_SAMPLE);
    await expect(range).toContainText("Lines 3, 6 · 500 ms");
    await input.fill(WEBVTT_SAMPLE.replace("00:02.500", "00:02.750"));
    await expect(range).toContainText("Lines 3, 6 · 250 ms");
  }
});
