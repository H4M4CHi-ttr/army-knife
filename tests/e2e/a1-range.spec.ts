import { readFile } from "node:fs/promises";
import { expect, test } from "@playwright/test";
import { parsePublicAssets } from "../../scripts/public-assets";
import { LOCALES } from "../../src/lib/locales";
import { messages } from "../../src/i18n/messages";

for (const group of [LOCALES.slice(0, 5), LOCALES.slice(5)]) {
  test("A1 range, keyboard and layout from " + group[0], async ({ page }, info) => {
    const small = info.project.name.endsWith("-small");
    await page.emulateMedia({ colorScheme: small ? "dark" : "light" });
    for (const locale of group) {
      const m = messages[locale];
      expect((await page.goto("./" + locale + "/tools/a1-range/"))?.status()).toBe(200);
      await expect(page.locator("h1")).toHaveText(m["tool.a1-range.name"]);
      await expect(page.locator("#page-guide")).toContainText(m["gridRef.example"]);
      await expect(page.getByTestId("grid-result")).toContainText(m["gridRef.rule"]);
      await expect(page.getByTestId("grid-cells")).toHaveText("12");
      await expect(page.locator("html")).toHaveClass(small ? /\bdark\b/ : /^(?!.*\bdark\b)/);
      await page.evaluate(() => document.fonts.ready);
      expect(await page.evaluate(() => document.documentElement.scrollWidth <= document.documentElement.clientWidth + 1)).toBe(true);
      if (info.project.name.startsWith("chromium") && locale === (small ? "ja" : "en")) {
        await page.evaluate(() => window.scrollTo({ top: 0, behavior: "instant" }));
        await info.attach("gridrange-" + locale, { body: await page.screenshot({ fullPage: true }), contentType: "image/png" });
      }
      await page.locator("#a1-range-input").press("Tab");
      await expect(page.getByTestId("grid-result").getByRole("button")).toBeFocused();
    }
  });
}

test("A1 range search, invalid edits and privacy", async ({ page, baseURL }) => {
  const assets = parsePublicAssets(await readFile("dist/public-assets.json", "utf8"));
  const requests: { url: URL; method: string; body: string | null }[] = [];
  const errors: string[] = [];
  page.on("request", request => requests.push({ url: new URL(request.url()), method: request.method(), body: request.postData() }));
  page.on("websocket", socket => errors.push(socket.url()));
  page.on("pageerror", error => errors.push(error.message));
  await page.goto("./en/");
  await page.locator(".global-search").fill("gridrange");
  await page.getByTestId("tool-card-a1-range").click();
  await expect(page).toHaveURL(/\/en\/tools\/a1-range\/$/);
  const input = page.locator("#a1-range-input");
  const result = page.getByTestId("grid-result");
  await page.evaluate(() => {
    Object.defineProperty(navigator, "clipboard", { value: {
      writeText: async (value: string) => { Object.assign(window, { copiedGrid: value }); },
    } });
  });
  const marker = "$z42:AB$105";
  for (const invalid of ["B2:A1", "A1\n", "XFE1", "A".repeat(26)]) {
    await input.fill(invalid);
    await expect(input).toHaveValue(invalid.length > 25 ? "" : invalid);
    await expect(page.getByRole("alert")).toBeVisible();
    await expect(result).toHaveCount(0);
    await input.fill(marker);
    await expect(result).toContainText("[25, 28)");
  }
  await result.getByRole("button").press("Enter");
  await expect(result.getByRole("button")).toHaveText(messages.en["actions.copied"]);
  const copied = await page.evaluate(() => (window as Window & { copiedGrid?: string }).copiedGrid ?? "");
  expect(JSON.parse(copied)).toEqual({ startRowIndex: 41, endRowIndex: 105, startColumnIndex: 25, endColumnIndex: 28 });
  expect(await result.locator("pre").textContent()).toBe(copied);
  expect(await page.evaluate(() => JSON.stringify([location.href, localStorage, sessionStorage]))).not.toContain(marker);
  await page.reload();
  await expect(input).toHaveValue("B2:D5");
  await expect(page.getByTestId("grid-cells")).toHaveText("12");
  expect(errors).toEqual([]);
  for (const { url, method, body } of requests) {
    expect(url.origin).toBe(new URL(baseURL!).origin);
    expect(url.search).toBe("");
    expect(assets.has(url.pathname)).toBe(true);
    expect(method).toBe("GET");
    expect(body).toBeNull();
  }
});
