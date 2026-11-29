import { expect, test } from "@playwright/test";
import { parsePublicAssets } from "../../scripts/public-assets";
import { pgIdentifierMessages } from "../../src/i18n/pg-identifier";

test("the published PostgreSQL identifier preview computes both modes on the Pages revision", async ({ page, request, baseURL }) => {
  const manifest = await request.get(new URL("public-assets.json", baseURL!).href, { maxRedirects: 0 });
  expect(manifest.status()).toBe(200);
  const allowed = parsePublicAssets(await manifest.text(), process.env.ARMY_KNIFE_DEPLOYED_SHA ?? process.env.GITHUB_SHA);
  const requests: string[] = [];
  const errors: string[] = [];
  page.on("request", request => requests.push(request.url()));
  page.on("pageerror", error => errors.push(error.message));

  const response = await page.goto("./ja/tools/pg-identifier/");
  expect(response?.status()).toBe(200);
  await expect(page.locator("h1")).toHaveText(pgIdentifierMessages.ja["tool.pg-identifier.name"]);
  await expect(page.locator("#page-guide")).toContainText(pgIdentifierMessages.ja["pgIdentifier.scope"]);
  await page.getByTestId("pg-identifier-sample").focus();
  await page.keyboard.press("Enter");
  const groups = page.getByTestId("pg-identifier-group");
  await expect(page.getByTestId("pg-identifier-row")).toHaveCount(4);
  await expect(groups).toHaveCount(1);
  await expect(groups.first()).toContainText("1, 2");
  await page.locator("#pg-identifier-mode").selectOption("fold-ascii");
  await expect(groups.first()).toContainText('"orders"');
  await expect(groups.first()).toContainText("3, 4");
  await page.reload();
  await expect(page.locator("#pg-identifier-input")).toHaveValue("");
  await expect(groups).toHaveCount(0);

  for (const request of requests) {
    const url = new URL(request);
    expect(url.origin).toBe(new URL(baseURL!).origin);
    expect(url.search).toBe("");
    expect(allowed.has(url.pathname)).toBe(true);
  }
  expect(errors).toEqual([]);
});
