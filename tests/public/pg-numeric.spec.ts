import { expect, test } from "@playwright/test";
import { parsePublicAssets } from "../../scripts/public-assets";
import { pgNumericMessages } from "../../src/i18n/pg-numeric";

test("published PostgreSQL preview checks overflow after rounding", async ({ page, request, baseURL }) => {
  const manifest = await request.get(new URL("public-assets.json", baseURL!).href, { maxRedirects: 0 });
  expect(manifest.status()).toBe(200);
  const allowed = parsePublicAssets(await manifest.text(), process.env.ARMY_KNIFE_DEPLOYED_SHA ?? process.env.GITHUB_SHA);
  const requests: URL[] = [];
  page.on("request", request => requests.push(new URL(request.url())));
  expect((await page.goto("./ja/"))?.status()).toBe(200);
  await page.getByTestId("tool-card-pg-numeric").click();
  await expect(page.locator("h1")).toHaveText(pgNumericMessages.ja["tool.pg-numeric.name"]);
  await expect(page).toHaveURL(/\/ja\/tools\/pg-numeric\/$/);
  await page.getByTestId("pg-numeric-sample").press("Enter");
  const result = page.getByTestId("pg-numeric-result");
  await expect(result).toContainText(pgNumericMessages.ja["pgNumeric.overflow"]);
  await expect(result.getByRole("button")).toHaveCount(0);
  await page.locator("#pg-numeric-precision").fill("6");
  await expect(result).toContainText(pgNumericMessages.ja["pgNumeric.rounded"]);
  await expect(page.getByTestId("pg-numeric-output")).toHaveText("1000.00");
  await page.locator("#pg-numeric-value").fill("1e3");
  await expect(page.getByRole("alert")).toBeVisible();
  await expect(result).toHaveCount(0);
  for (const url of requests) {
    expect(url.origin).toBe(new URL(baseURL!).origin);
    expect(url.search).toBe("");
    expect(allowed.has(url.pathname)).toBe(true);
  }
});
