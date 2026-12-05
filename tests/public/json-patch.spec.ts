import { expect, test } from "@playwright/test";
import { parsePublicAssets } from "../../scripts/public-assets";
import { jsonPatchMessages } from "../../src/i18n/json-patch";
import { JSON_PATCH_EXAMPLE_RESULT, JSON_PATCH_TARGET_SAMPLE } from "../../src/lib/tools/json-patch-sample";

test("the published JSON Patch applies the sample and hides exports on first failure", async ({ page, request, baseURL }) => {
  const origin = new URL(baseURL!).origin;
  const manifest = await request.get(new URL("public-assets.json", baseURL!).href, { maxRedirects: 0 });
  expect(manifest.status()).toBe(200);
  const assets = parsePublicAssets(await manifest.text(), process.env.ARMY_KNIFE_DEPLOYED_SHA ?? process.env.GITHUB_SHA);
  const requests: string[] = [];
  const errors: string[] = [];
  page.on("request", request => requests.push(request.url()));
  page.on("pageerror", error => errors.push(error.message));

  const home = await page.goto("./ja/");
  expect(home?.status()).toBe(200);
  const card = page.getByTestId("tool-card-json-patch");
  await card.focus();
  await page.keyboard.press("Enter");
  await expect(page).toHaveURL(new URL("ja/tools/json-patch/", baseURL!).href);
  const m = jsonPatchMessages.ja;
  await expect(page.locator("h1")).toHaveText(m["tool.json-patch.name"]);
  await page.getByTestId("json-patch-sample").click();
  const json = page.getByTestId("json-patch-json");
  await expect(json).toHaveText(JSON_PATCH_EXAMPLE_RESULT);
  await page.getByLabel(m["jsonPatch.target"], { exact: true }).fill(JSON_PATCH_TARGET_SAMPLE.replace('"a","b"', '"b","a"'));
  await expect(page.getByTestId("json-patch-failure")).toContainText(m["errors.JSON_PATCH_TEST"]);
  await expect(json).toHaveCount(0);
  await expect(page.getByTestId("json-patch-result").locator(".output-actions")).toHaveCount(0);

  for (const value of requests) {
    const url = new URL(value);
    expect(url.origin).toBe(origin);
    expect(url.search).toBe("");
    expect(assets.has(url.pathname)).toBe(true);
  }
  expect(errors).toEqual([]);
});
