import { expect, test } from "@playwright/test";
import { parsePublicAssets } from "../../scripts/public-assets";
import { pgBindMessages } from "../../src/i18n/pg-bind";

test("the published PostgreSQL bind check computes the sample on the deployed revision", async ({ page, request, baseURL }) => {
  const manifest = await request.get(new URL("public-assets.json", baseURL!).href, { maxRedirects: 0 });
  expect(manifest.status()).toBe(200);
  const allowed = parsePublicAssets(await manifest.text(), process.env.ARMY_KNIFE_DEPLOYED_SHA ?? process.env.GITHUB_SHA);
  const requests: URL[] = [];
  page.on("request", request => requests.push(new URL(request.url())));
  expect((await page.goto("./ja/tools/pg-bind/"))?.status()).toBe(200);
  await expect(page.locator("h1")).toHaveText(pgBindMessages.ja["tool.pg-bind.name"]);
  await page.getByTestId("pg-bind-sample").focus();
  await page.keyboard.press("Enter");
  await expect(page.getByTestId("pg-bind-order")).toHaveText("$3, $1, $3, $5");
  const rows = page.getByTestId("pg-bind-row");
  await expect(rows.nth(2)).toContainText(pgBindMessages.ja["pgBind.missing"]);
  await page.locator("#pg-bind-count").fill("5");
  await expect(rows.nth(2)).toContainText(pgBindMessages.ja["pgBind.supplied"]);
  for (const url of requests) {
    expect(url.origin).toBe(new URL(baseURL!).origin);
    expect(url.search).toBe("");
    expect(allowed.has(url.pathname)).toBe(true);
  }
});
