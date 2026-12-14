import { readFile } from "node:fs/promises";
import { expect, test } from "@playwright/test";
import { parsePublicAssets } from "../../scripts/public-assets";
import { lspPositionMessages } from "../../src/i18n/lsp-position";
import { LSP_LIMIT, LSP_SAMPLE } from "../../src/lib/tools/lsp-position";

for (const locale of ["en", "ja", "zh-CN", "zh-TW", "ko"] as const) {
  test("converts LSP positions in " + locale, async ({ page }, info) => {
    const m = lspPositionMessages[locale];
    const dark = info.project.name.endsWith("-small");
    await page.emulateMedia({ colorScheme: dark ? "dark" : "light" });
    expect((await page.goto("./" + locale + "/tools/lsp-position/"))?.status()).toBe(200);
    await expect(page.locator("h1")).toHaveText(m["tool.lsp-position.name"]);
    await expect(page.locator("#page-guide")).toContainText(m["lsp.example"]);
    await page.getByTestId("lsp-sample").press("Enter");
    await expect(page.getByTestId("lsp-column")).toHaveText(["5", "3", "2"]);
    await expect(page.getByTestId("lsp-next")).toHaveText("U+754C");
    await expect(page.locator("html")).toHaveClass(dark ? /\bdark\b/ : /^(?!.*\bdark\b)/);
    await page.evaluate(() => document.fonts.ready);
    expect(await page.evaluate(() => document.documentElement.scrollWidth <= document.documentElement.clientWidth + 1)).toBe(true);
    if ((locale === "en" && info.project.name === "chromium-desktop") ||
        (locale === "ja" && info.project.name === "firefox-small")) {
      await info.attach("lsp-position-" + locale, { body: await page.screenshot({ fullPage: true }), contentType: "image/png" });
    }
    const character = page.getByRole("textbox", { name: m["lsp.character"] });
    await character.fill("2");
    await expect(page.getByRole("alert")).toHaveText(m["lsp.split"]);
    await expect(page.getByTestId("lsp-result")).toHaveCount(0);
    await page.locator("#lsp-encoding").selectOption("UTF-32");
    await expect(page.getByTestId("lsp-column")).toHaveText(["5", "3", "2"]);
    await character.fill("9");
    await expect(page.getByTestId("lsp-clamped")).toHaveText(m["lsp.clamped"]);
    await expect(page.getByTestId("lsp-column")).toHaveText(["9", "5", "4"]);
  });
}

test("searches from home, keeps LSP source private and preserves file offsets", async ({ page, baseURL }) => {
  const assets = parsePublicAssets(await readFile("dist/public-assets.json", "utf8"));
  const requests: { url: URL; method: string; body: string | null }[] = [];
  const errors: string[] = [];
  page.on("request", request => requests.push({ url: new URL(request.url()), method: request.method(), body: request.postData() }));
  page.on("websocket", socket => errors.push(socket.url()));
  page.on("pageerror", error => errors.push(error.message));
  await page.goto("./en/");
  await page.locator(".global-search").fill("LSP");
  await page.getByTestId("tool-card-lsp-position").click();
  await expect(page).toHaveURL(/\/en\/tools\/lsp-position\/$/);
  const source = page.locator("#lsp-position-input");
  const bytes = page.getByTestId("lsp-bytes");
  const report = page.getByTestId("lsp-result");
  await page.getByTestId("lsp-sample").click();
  await expect(bytes).toHaveText("11");
  await page.locator("#lsp-line").evaluate(field => {
    const paste = new Event("paste", { bubbles: true, cancelable: true });
    Object.defineProperty(paste, "clipboardData", { value: { getData: () => "0\n1" } });
    field.dispatchEvent(paste);
  });
  await expect(page.locator("#lsp-line")).toHaveAttribute("aria-describedby", "lsp-hint lsp-error");
  await expect(page.getByRole("alert")).toHaveText(lspPositionMessages.en["lsp.lineError"]);
  await page.locator("#lsp-line").fill("2");
  await expect(report).toHaveCount(0);
  await expect(page.getByRole("alert")).toHaveText(lspPositionMessages.en["lsp.range"]);
  await page.locator("#lsp-line").fill("1");
  await expect(bytes).toHaveText("11");
  const file = page.locator("#lsp-position-input-file");
  await page.getByTestId("lsp-clear").click();
  await file.setInputFiles({ name: "empty.txt", mimeType: "text/plain", buffer: Buffer.alloc(0) });
  await expect(page.getByTestId("lsp-column")).toHaveText(["0", "0", "0"]);
  await page.getByTestId("lsp-sample").click();
  const marker = "LSP_SYNTHETIC_PRIVATE_721";
  const input = "\uFEFF" + LSP_SAMPLE.replace("\n", "\r\n") + "<img src='/" + marker + "'>";
  await file.setInputFiles({ name: "example.ts", mimeType: "text/plain", buffer: Buffer.from(input) });
  await expect(source).toHaveAttribute("readonly", "");
  await expect(bytes).toHaveText("15");
  await expect(page.getByTestId("lsp-units")).toHaveText("11");
  await expect(page.locator("img[src*=" + marker + "]")).toHaveCount(0);
  await page.getByTestId("replace-raw-cr-input").click();
  await expect(report).toHaveCount(0);
  await source.fill(LSP_SAMPLE);
  await expect(bytes).toHaveText("11");
  await source.evaluate((field: HTMLTextAreaElement, limit) => {
    const event = new Event("paste", { bubbles: true, cancelable: true });
    Object.defineProperty(event, "clipboardData", { value: { getData: () => "x".repeat(limit + 1) } });
    field.dispatchEvent(event);
  }, LSP_LIMIT);
  await expect(report).toHaveCount(0);
  await expect(page.getByRole("alert")).toBeVisible();
  await page.getByTestId("lsp-sample").click();
  await expect(bytes).toHaveText("11");
  await source.fill(marker + "\n😀ab");
  await expect(report).toBeVisible();
  expect(await page.evaluate(() => JSON.stringify([location.href, localStorage, sessionStorage]))).not.toContain(marker);
  await page.reload();
  await expect(source).toHaveValue("");
  await expect(report).toHaveCount(0);
  expect(errors).toEqual([]);
  for (const { url, method, body } of requests) {
    expect(url.origin).toBe(new URL(baseURL!).origin);
    expect(url.search).toBe("");
    expect(assets.has(url.pathname)).toBe(true);
    expect(method).toBe("GET");
    expect(body).toBeNull();
  }
});
