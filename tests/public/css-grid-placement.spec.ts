import { expect, test } from "@playwright/test";
import { parsePublicAssets } from "../../scripts/public-assets";
import { cssGridPlacementMessages } from "../../src/i18n/css-grid-placement";

test("the CSS Grid placement tool opens from the published Japanese home", async ({ page, request, baseURL }) => {
  const origin = new URL(baseURL!).origin;
  const manifest = await request.get(new URL("public-assets.json", baseURL!).href, { maxRedirects: 0 });
  expect(manifest.status()).toBe(200);
  const allowed = parsePublicAssets(await manifest.text(), process.env.ARMY_KNIFE_DEPLOYED_SHA ?? process.env.GITHUB_SHA);
  const requests: string[] = [];
  const errors: string[] = [];
  page.on("request", request => requests.push(request.url()));
  page.on("pageerror", error => errors.push(error.message));

  const home = await page.goto("./ja/");
  expect(home?.status()).toBe(200);
  const card = page.getByTestId("tool-card-css-grid-placement");
  await expect(card).toHaveAttribute("href", "/army-knife/ja/tools/css-grid-placement/");
  await card.focus();
  await page.keyboard.press("Enter");
  await expect(page).toHaveURL(new URL("ja/tools/css-grid-placement/", baseURL!).href);
  const m = cssGridPlacementMessages.ja;
  await expect(page.getByRole("heading", { level: 1 })).toHaveText(m["tool.css-grid-placement.name"]);
  await expect(page.locator("#page-guide")).toContainText(m["cssGrid.limits"]);
  await page.getByTestId("css-grid-placement-sample").focus();
  await page.keyboard.press("Enter");
  const rows = page.getByTestId("css-grid-placement-rowsAxis");
  const columns = page.getByTestId("css-grid-placement-columnsAxis");
  await expect(rows).toHaveText("線 -6 → 2 · -3。3 トラックにまたがります。明示グリッドの前後に追加される暗黙トラック数は 2 / 0 です。");
  await expect(columns).toHaveText("線 2 · -3 → 6。4 トラックにまたがります。明示グリッドの前後に追加される暗黙トラック数は 0 / 2 です。");
  await page.getByLabel("grid-row", { exact: true }).fill("-1");
  await expect(rows).toHaveText("線 4 · -1 → 5。1 トラックにまたがります。明示グリッドの前後に追加される暗黙トラック数は 0 / 1 です。");

  for (const value of requests) {
    const url = new URL(value);
    expect(url.origin).toBe(origin);
    expect(url.search).toBe("");
    expect(allowed.has(url.pathname)).toBe(true);
  }
  expect(errors).toEqual([]);
});
