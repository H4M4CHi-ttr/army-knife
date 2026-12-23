import { readFile } from "node:fs/promises";
import { expect, test } from "@playwright/test";
import { parsePublicAssets } from "../../scripts/public-assets";
import { LOCALES } from "../../src/lib/locales";
import { messages } from "../../src/i18n/messages";

for (const group of [LOCALES.slice(0, 5), LOCALES.slice(5)]) {
  test("ISO week date, keyboard and layout from " + group[0], async ({ page }, info) => {
    const small = info.project.name.endsWith("-small");
    await page.emulateMedia({ colorScheme: small ? "dark" : "light" });
    for (const locale of group) {
      const m = messages[locale];
      expect((await page.goto("./" + locale + "/tools/iso-week/"))?.status()).toBe(200);
      await expect(page.locator("h1")).toHaveText(m["tool.iso-week.name"]);
      await expect(page.locator("#page-guide")).toContainText(m["week.example"]);
      await expect(page.getByTestId("week-result")).toContainText(m["week.boundary"]);
      await expect(page.getByRole("status").filter({ hasText: "2020-W53-5" })).toBeVisible();
      await expect(page.locator("html")).toHaveClass(small ? /\bdark\b/ : /^(?!.*\bdark\b)/);
      await page.evaluate(() => document.fonts.ready);
      expect(await page.evaluate(() => document.documentElement.scrollWidth <= document.documentElement.clientWidth + 1)).toBe(true);
      if (info.project.name.startsWith("chromium") && locale === (small ? "ja" : "en")) {
        await page.evaluate(() => window.scrollTo({ top: 0, behavior: "instant" }));
        await info.attach("week-" + locale, { body: await page.screenshot({ fullPage: true }), contentType: "image/png" });
      }
      const days = page.getByTestId("week-result").getByRole("button");
      await expect(days).toHaveCount(7);
      await expect(days.nth(4)).toHaveAttribute("aria-pressed", "true");
      await page.locator("#iso-week-input").press("Tab");
      await expect(days.first()).toBeFocused();
      await days.first().press("Enter");
      await expect(page.locator("#iso-week-input")).toHaveValue("2020-12-28");
      await expect(page.getByTestId("week-result")).toContainText("2020-W53-1");
      await expect(page.getByTestId("week-result")).not.toContainText(m["week.boundary"]);
    }
  });
}

test("ISO week date search, invalid edits and privacy", async ({ page, baseURL }) => {
  const assets = parsePublicAssets(await readFile("dist/public-assets.json", "utf8"));
  const requests: { url: URL; method: string; body: string | null }[] = [];
  const errors: string[] = [];
  page.on("request", request => requests.push({ url: new URL(request.url()), method: request.method(), body: request.postData() }));
  page.on("websocket", socket => errors.push(socket.url()));
  page.on("pageerror", error => errors.push(error.message));
  await page.goto("./en/");
  await page.locator(".global-search").fill("iso week");
  await page.getByTestId("tool-card-iso-week").click();
  await expect(page).toHaveURL(/\/en\/tools\/iso-week\/$/);
  const input = page.locator("#iso-week-input");
  const result = page.getByTestId("week-result");
  const marker = "2097-W01-1";
  for (const invalid of ["2021-W53-1", "2024-02-30", "2020-01-01\n", "0000-01-01"]) {
    await input.fill(invalid);
    await expect(input).toHaveValue(invalid.length > 10 ? "" : invalid);
    await expect(page.getByRole("alert")).toBeVisible();
    await expect(result).toHaveCount(0);
    await input.fill(marker);
    await expect(result).toContainText("2096-12-31");
  }
  await input.fill("9999-12-31");
  await expect(result.locator("button:disabled")).toHaveCount(2);
  await expect(result).toContainText(messages.en["week.limit"]);
  await input.fill(marker);
  expect(await page.evaluate(() => JSON.stringify([location.href, localStorage, sessionStorage]))).not.toContain(marker);
  await page.reload();
  await expect(input).toHaveValue("2021-01-01");
  await expect(page.getByRole("status").filter({ hasText: "2020-W53-5" })).toBeVisible();
  expect(errors).toEqual([]);
  for (const { url, method, body } of requests) {
    expect(url.origin).toBe(new URL(baseURL!).origin);
    expect(url.search).toBe("");
    expect(assets.has(url.pathname)).toBe(true);
    expect(method).toBe("GET");
    expect(body).toBeNull();
  }
});
