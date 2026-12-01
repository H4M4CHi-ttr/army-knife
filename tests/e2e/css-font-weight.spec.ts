import { readFile } from "node:fs/promises";
import { expect, test, type Locator } from "@playwright/test";
import { parsePublicAssets } from "../../scripts/public-assets";
import { cssFontWeightMessages } from "../../src/i18n/css-font-weight";
import { CSS_FONT_WEIGHT_LIMITS, CSS_FONT_WEIGHT_SAMPLE } from "../../src/lib/tools/css-font-weight";

for (const locale of ["en", "ja", "zh-CN", "zh-TW", "ko"] as const) {
  test(`font-weight sample, keyboard and both themes in ${locale}`, async ({ page }, testInfo) => {
    const m = cssFontWeightMessages[locale];
    const response = await page.goto(`./${locale}/tools/css-font-weight/`);
    expect(response?.status()).toBe(200);
    await expect(page.getByRole("heading", { level: 1 })).toHaveText(m["tool.css-font-weight.name"]);
    await expect(page.locator("#page-guide")).toHaveAttribute("data-locale", locale);
    await expect(page.locator("#page-guide")).toContainText(m["cssFontWeight.scope"]);
    const request = page.getByRole("textbox", { name: m["cssFontWeight.input.request"] });
    const faces = page.getByRole("textbox", { name: m["cssFontWeight.input.faces"] });
    const result = page.getByTestId("css-font-weight-match");
    await page.getByTestId("css-font-weight-sample").focus();
    await page.keyboard.press("Enter");
    await expect(request).toHaveValue(CSS_FONT_WEIGHT_SAMPLE.request);
    await expect(faces).toHaveValue(CSS_FONT_WEIGHT_SAMPLE.faces);
    await expect(result).toHaveText(m["cssFontWeight.matched"].replace("{weight}", "475.25"));
    await expect(page.getByTestId("css-font-weight-phase")).toHaveText(m["cssFontWeight.phase.toward500"]);
    await expect(page.getByTestId("css-font-weight-lines")).toHaveText(m["cssFontWeight.candidates"].replace("{lines}", "2"));

    for (const theme of ["dark", "light"] as const) {
      await page.getByTestId("settings-button").click();
      await page.getByTestId(`theme-${theme}`).click();
      await page.getByTestId("settings-close").click();
      await expect(page.locator("html")).toHaveClass(theme === "dark" ? /\bdark\b/ : /^(?!.*\bdark\b)/);
      await page.evaluate(() => document.fonts.ready);
      expect(await page.evaluate(() => document.documentElement.scrollWidth <= document.documentElement.clientWidth + 1)).toBe(true);
      const desktopSample = testInfo.project.name === "chromium-desktop" && locale === "en" && theme === "light";
      const mobileSample = testInfo.project.name === "chromium-small" && locale === "ja" && theme === "dark";
      if (desktopSample || mobileSample) {
        await testInfo.attach(`css-font-weight-${locale}-${theme}`, {
          body: await page.screenshot({ fullPage: true }),
          contentType: "image/png",
        });
      }
    }
    await page.getByTestId("css-font-weight-clear").focus();
    await page.keyboard.press("Enter");
    await expect(request).toHaveValue("");
    await expect(faces).toHaveValue("");
    await expect(result).toHaveCount(0);
  });
}

function paste(editor: Locator, value: string) {
  return editor.evaluate((field: HTMLTextAreaElement, text) => {
    field.select();
    const event = new Event("paste", { bubbles: true, cancelable: true });
    Object.defineProperty(event, "clipboardData", { value: { getData: () => text } });
    return !field.dispatchEvent(event);
  }, value);
}

test("enforces byte, line and precision limits and clears rejected results", async ({ page }) => {
  await page.goto("./en/tools/css-font-weight/");
  const request = page.locator("#css-font-weight-request");
  const faces = page.locator("#css-font-weight-faces");
  const result = page.getByTestId("css-font-weight-match");
  const alerts = page.getByRole("alert");
  await expect(request).toBeVisible();
  await request.fill("450");
  // The spaces make the pre-normalization CRLF paste exactly 2,048 bytes.
  const exact = "400 500" + " ".repeat(CSS_FONT_WEIGHT_LIMITS.facesBytes - 9) + "\r\n";
  expect(await paste(faces, exact)).toBe(true);
  await expect(faces).toHaveValue(exact.replace("\r\n", "\n"));
  await expect(result).toHaveText("Matched weight: 450");
  expect(await paste(faces, exact + " ")).toBe(true);
  await expect(alerts).toHaveText(cssFontWeightMessages.en["cssFontWeight.error.facesSize"]);
  await expect(result).toHaveCount(0);
  expect(await paste(faces, "400\r500")).toBe(true);
  await expect(alerts).toHaveText(cssFontWeightMessages.en["cssFontWeight.error.newline"]);
  await expect(result).toHaveCount(0);
  await faces.fill("449\n".repeat(65));
  await expect(alerts).toHaveText(cssFontWeightMessages.en["cssFontWeight.error.lines"]);
  await expect(result).toHaveCount(0);
  await faces.fill("449\n480 500\n480");
  await expect(result).toHaveText("Matched weight: 480");
  await expect(page.getByTestId("css-font-weight-lines")).toHaveText("Candidate face lines: 2, 3");
  await request.fill("450.0001");
  await expect(alerts).toHaveText(cssFontWeightMessages.en["cssFontWeight.error.request"]);
  await expect(result).toHaveCount(0);
  await request.fill("é".repeat(17));
  await expect(alerts).toHaveText(cssFontWeightMessages.en["cssFontWeight.error.requestSize"]);
  await expect(result).toHaveCount(0);
  await request.fill("480.001");
  await expect(result).toHaveText("Matched weight: 480.001");
  await expect(page.getByTestId("css-font-weight-lines")).toHaveText("Candidate face lines: 2");
});

test("keeps values in memory and loads only exact distribution assets", async ({ page, context, baseURL }) => {
  const allowed = parsePublicAssets(await readFile("dist/public-assets.json", "utf8"));
  const marker = "SYNTHETIC_PRIVATE_WEIGHT_4927";
  const requests: { url: string; method: string; headers: Record<string, string>; body: string | null }[] = [];
  const diagnostics: string[] = [];
  context.on("request", request => requests.push({
    url: request.url(), method: request.method(), headers: request.headers(), body: request.postData(),
  }));
  page.on("pageerror", error => diagnostics.push(error.message));
  page.on("console", message => {
    if (message.type() === "error" || message.text().includes(marker)) diagnostics.push(message.text());
  });
  page.on("websocket", socket => diagnostics.push(socket.url()));
  page.on("download", download => diagnostics.push(download.suggestedFilename()));
  await page.goto("./en/tools/css-font-weight/");
  const request = page.locator("#css-font-weight-request");
  const faces = page.locator("#css-font-weight-faces");
  const result = page.getByTestId("css-font-weight-result");
  const synthetic = `<img src="https://example.invalid/${marker}">`;
  await request.fill("491.427");
  await faces.fill("490 500");
  await expect(result).toContainText("491.427");
  await faces.fill(synthetic);
  await expect(result).toHaveCount(0);
  await expect(page.getByRole("alert")).not.toContainText(marker);
  const state = await page.evaluate(async () => ({
    local: { ...localStorage }, session: { ...sessionStorage }, url: location.href, cookie: document.cookie,
    databases: await indexedDB.databases(), caches: await caches.keys(),
  }));
  expect(Object.keys(state.local).filter(key => key !== "army-knife:preferences:v1")).toEqual([]);
  expect(state.session).toEqual({});
  expect(state.databases).toEqual([]);
  expect(state.caches).toEqual([]);
  expect(JSON.stringify(state)).not.toMatch(/SYNTHETIC_PRIVATE_WEIGHT_4927|491\.427/);

  await page.reload();
  await expect(request).toHaveValue("");
  await expect(faces).toHaveValue("");
  await request.fill("491.427");
  await faces.fill(synthetic);
  await page.locator(".back-link").click();
  await page.getByTestId("tool-card-css-font-weight").click();
  await expect(request).toHaveValue("");
  await expect(faces).toHaveValue("");
  await expect(result).toHaveCount(0);
  for (const request of requests) {
    const url = new URL(request.url);
    expect(url.origin).toBe(new URL(baseURL!).origin);
    expect(url.search).toBe("");
    expect(allowed.has(url.pathname)).toBe(true);
    expect(request.method).toBe("GET");
    expect(request.body).toBeNull();
  }
  expect(JSON.stringify(requests)).not.toMatch(/SYNTHETIC_PRIVATE_WEIGHT_4927|491\.427/);
  expect(diagnostics).toEqual([]);
});
