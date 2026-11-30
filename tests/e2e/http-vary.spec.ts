import { readFile } from "node:fs/promises";
import { expect, test, type Locator } from "@playwright/test";
import { parsePublicAssets } from "../../scripts/public-assets";
import { httpVaryMessages } from "../../src/i18n/http-vary";
import { HTTP_VARY_SAMPLE } from "../../src/lib/tools/http-vary-sample";

const english = httpVaryMessages.en;
const marker = "SYNTHETIC_PRIVATE_VARY_8264";

for (const locale of ["en", "ja", "zh-CN", "zh-TW", "ko"] as const) {
  test(`Vary comparison, keyboard and both themes in ${locale}`, async ({ page }) => {
    const m = httpVaryMessages[locale];
    const response = await page.goto(`./${locale}/tools/http-vary/`);
    expect(response?.status()).toBe(200);
    await expect(page.getByRole("heading", { level: 1 })).toHaveText(m["tool.http-vary.name"]);
    await expect(page.locator("#page-guide")).toHaveAttribute("data-locale", locale);
    await expect(page.locator("#page-guide")).toContainText(m["httpVary.scope"]);
    const original = page.getByRole("textbox", { name: m["httpVary.input.original"] });
    const later = page.getByRole("textbox", { name: m["httpVary.input.later"] });
    const vary = page.getByRole("textbox", { name: m["httpVary.input.vary"] });
    const outcome = page.getByTestId("http-vary-outcome");
    const fields = page.getByTestId("http-vary-field");
    await page.getByTestId("http-vary-sample").focus();
    await page.keyboard.press("Enter");
    await expect(original).toHaveValue(HTTP_VARY_SAMPLE.original);
    await expect(later).toHaveValue(HTTP_VARY_SAMPLE.later);
    await expect(vary).toHaveValue(HTTP_VARY_SAMPLE.vary);
    await expect(outcome).toHaveText(m["httpVary.outcome.different"]);
    await expect(fields.locator("code")).toHaveText(["accept-language", "accept-encoding", "x-region", "x-view"]);
    await expect(fields.nth(0)).toContainText(m["httpVary.reason.list-match"]);
    await expect(fields.nth(1)).toContainText(m["httpVary.reason.list-difference"]);
    await expect(fields.nth(2)).toContainText(m["httpVary.reason.both-absent"]);
    await expect(fields.nth(3)).toContainText(m["httpVary.field.uncertain"]);

    for (const theme of ["dark", "light"] as const) {
      await page.getByTestId("settings-button").click();
      await page.getByTestId(`theme-${theme}`).click();
      await page.getByTestId("settings-close").click();
      await expect(page.locator("html")).toHaveClass(theme === "dark" ? /\bdark\b/ : /^(?!.*\bdark\b)/);
      await page.evaluate(() => document.fonts.ready);
      expect(await page.evaluate(() => document.documentElement.scrollWidth <= document.documentElement.clientWidth + 1)).toBe(true);
    }
    await vary.fill("*");
    await expect(outcome).toHaveText(m["httpVary.outcome.wildcard"]);
    await expect(fields).toHaveCount(0);
    await page.getByTestId("http-vary-clear").focus();
    await page.keyboard.press("Enter");
    await expect(original).toHaveValue("");
    await expect(later).toHaveValue("");
    await expect(vary).toHaveValue("");
    await expect(outcome).toHaveCount(0);
  });
}

function paste(editor: Locator, text: string) {
  return editor.evaluate((field: HTMLTextAreaElement, text) => {
    field.select();
    const event = new Event("paste", { bubbles: true, cancelable: true });
    Object.defineProperty(event, "clipboardData", { value: { getData: () => text } });
    return !field.dispatchEvent(event);
  }, text);
}

test("checks CRLF paste byte limits before normalization and clears rejected results", async ({ page }) => {
  await page.goto("./en/tools/http-vary/");
  const vary = page.locator("#http-vary-input");
  const original = page.locator("#http-vary-original");
  const later = page.locator("#http-vary-later");
  const outcome = page.getByTestId("http-vary-outcome");
  const alert = page.getByRole("alert");
  await vary.fill("Accept-Encoding");
  await expect(outcome).toHaveText(english["httpVary.outcome.match"]);
  await original.fill("Accept-Encoding:");
  await expect(outcome).toHaveText(english["httpVary.outcome.different"]);
  await later.fill("Accept-Encoding:");
  await expect(outcome).toHaveText(english["httpVary.outcome.match"]);
  const exact = "X:" + "é".repeat(4094) + "\r\n";
  expect(await paste(later, exact)).toBe(true);
  await expect(later).toHaveValue(exact.replace("\r\n", "\n"));
  await expect(outcome).toHaveText(english["httpVary.outcome.different"]);
  expect(await paste(later, exact + "X")).toBe(true);
  await expect(alert).toHaveText(english["errors.HTTP_VARY_EDIT_SIZE"]);
  await expect(outcome).toHaveCount(0);
  expect(await paste(later, "X: a\rX: b")).toBe(true);
  await expect(alert).toHaveText(english["errors.HTTP_VARY_EDIT_CR"]);
  await expect(outcome).toHaveCount(0);
  await later.fill("X: a\n\nX: b");
  await expect(alert).toHaveText(english["errors.HTTP_VARY_LATER"]);
  await expect(outcome).toHaveCount(0);
  await later.fill("Accept-Encoding:");
  await expect(alert).toHaveCount(0);
  await expect(outcome).toHaveText(english["httpVary.outcome.match"]);
});

test("keeps recorded values in memory and only requests exact distribution assets", async ({ page, context, baseURL }) => {
  const allowed = parsePublicAssets(await readFile("dist/public-assets.json", "utf8"));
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
  await page.goto("./en/tools/http-vary/");
  const original = page.locator("#http-vary-original");
  const later = page.locator("#http-vary-later");
  const vary = page.locator("#http-vary-input");
  const report = page.getByTestId("http-vary-result");
  const text = `X-Mode: <img src="https://example.invalid/${marker}">`;
  await vary.fill("X-Mode");
  await original.fill(text);
  await later.fill(text);
  await expect(report).toContainText(english["httpVary.outcome.match"]);
  await expect(report).not.toContainText(marker);
  await expect(report.locator("img, a")).toHaveCount(0);
  const state = await page.evaluate(async () => ({
    local: { ...localStorage }, session: { ...sessionStorage }, url: location.href, cookie: document.cookie,
    databases: await indexedDB.databases(), caches: await caches.keys(),
  }));
  expect(Object.keys(state.local).filter(key => key !== "army-knife:preferences:v1")).toEqual([]);
  expect(state.session).toEqual({});
  expect(state.databases).toEqual([]);
  expect(state.caches).toEqual([]);
  expect(JSON.stringify(state)).not.toContain(marker);

  await page.reload();
  await expect(report).toHaveCount(0);
  await expect(original).toHaveValue("");
  await original.fill(text);
  await page.locator(".back-link").click();
  await page.getByTestId("tool-card-http-vary").click();
  await expect(original).toHaveValue("");
  await expect(report).toHaveCount(0);

  for (const request of requests) {
    const url = new URL(request.url);
    expect(url.origin).toBe(new URL(baseURL!).origin);
    expect(url.search).toBe("");
    expect(allowed.has(url.pathname)).toBe(true);
    expect(request.method).toBe("GET");
    expect(request.body).toBeNull();
  }
  expect(JSON.stringify(requests)).not.toContain(marker);
  expect(diagnostics).toEqual([]);
});
