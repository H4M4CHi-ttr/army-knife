import { readFile } from "node:fs/promises";
import { expect, test } from "@playwright/test";
import { parsePublicAssets } from "../../scripts/public-assets";
import { LOCALES } from "../../src/lib/locales";
import { messages } from "../../src/i18n/messages";

for (const group of [LOCALES.slice(0, 5), LOCALES.slice(5)]) {
  test("SQLite varint, keyboard and layout from " + group[0], async ({ page }, info) => {
    const small = info.project.name.endsWith("-small");
    await page.emulateMedia({ colorScheme: small ? "dark" : "light" });
    for (const locale of group) {
      const m = messages[locale];
      expect((await page.goto("./" + locale + "/tools/sqlite-varint/"))?.status()).toBe(200);
      await expect(page.locator("h1")).toHaveText(m["tool.sqlite-varint.name"]);
      await expect(page.locator("#page-guide")).toContainText(m["varint.example"]);
      await expect(page.getByTestId("varint-result")).toContainText(m["varint.ninth"]);
      await expect(page.locator("#sqlite-varint-hex")).toHaveValue("82 2C");
      await expect(page.locator("html")).toHaveClass(small ? /\bdark\b/ : /^(?!.*\bdark\b)/);
      await page.evaluate(() => document.fonts.ready);
      expect(await page.evaluate(() => document.documentElement.scrollWidth <= document.documentElement.clientWidth + 1)).toBe(true);
      if (info.project.name.startsWith("chromium") && locale === (small ? "ja" : "en")) {
        await page.evaluate(() => window.scrollTo({ top: 0, behavior: "instant" }));
        await info.attach("varint-" + locale, { body: await page.screenshot({ fullPage: true }), contentType: "image/png" });
      }
      const hex = page.locator("#sqlite-varint-hex");
      await page.locator("#sqlite-varint-input").press("Tab");
      await expect(hex).toBeFocused();
      await hex.fill("ff".repeat(9));
      await expect(page.locator("#sqlite-varint-input")).toHaveValue("-1");
      await expect(page.getByTestId("varint-result")).toContainText("9");
    }
  });
}

test("SQLite varint search, invalid edits and privacy", async ({ page, baseURL }) => {
  const assets = parsePublicAssets(await readFile("dist/public-assets.json", "utf8"));
  const requests: { url: URL; method: string; body: string | null }[] = [];
  const errors: string[] = [];
  page.on("request", request => requests.push({ url: new URL(request.url()), method: request.method(), body: request.postData() }));
  page.on("websocket", socket => errors.push(socket.url()));
  page.on("pageerror", error => errors.push(error.message));
  await page.goto("./en/");
  await page.locator(".global-search").fill("varint");
  await page.getByTestId("tool-card-sqlite-varint").click();
  await expect(page).toHaveURL(/\/en\/tools\/sqlite-varint\/$/);
  const input = page.locator("#sqlite-varint-input");
  const result = page.getByTestId("varint-result");
  const hex = page.locator("#sqlite-varint-hex");
  const marker = "-9223372036854775808";
  for (const invalid of ["12\n34", "0".repeat(27), "9223372036854775808"]) {
    await input.fill(invalid);
    await expect(hex).toHaveValue("");
    await expect(page.getByRole("alert")).toBeVisible();
    await expect(result).toHaveCount(0);
    await input.fill(marker);
    await expect(hex).toHaveValue("C0 80 80 80 80 80 80 80 00");
  }
  await hex.fill("80 00");
  await expect(input).toHaveValue("");
  await expect(page.getByRole("alert")).toBeVisible();
  await input.fill(marker);
  expect(await page.evaluate(() => JSON.stringify([location.href, localStorage, sessionStorage]))).not.toContain(marker);
  await page.reload();
  await expect(input).toHaveValue("300");
  await expect(page.locator("#sqlite-varint-hex")).toHaveValue("82 2C");
  expect(errors).toEqual([]);
  for (const { url, method, body } of requests) {
    expect(url.origin).toBe(new URL(baseURL!).origin);
    expect(url.search).toBe("");
    expect(assets.has(url.pathname)).toBe(true);
    expect(method).toBe("GET");
    expect(body).toBeNull();
  }
});
