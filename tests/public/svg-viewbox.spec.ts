import { expect, test } from "@playwright/test";
import { parsePublicAssets } from "../../scripts/public-assets";
import { svgViewBoxMessages } from "../../src/i18n/svg-viewbox";

test("the published SVG viewBox tool runs against the verified Pages revision", async ({ page, request, baseURL }) => {
  const origin = new URL(baseURL!).origin;
  const manifest = await request.get(new URL("public-assets.json", baseURL!).href, { maxRedirects: 0 });
  expect(manifest.status()).toBe(200);
  const allowed = parsePublicAssets(await manifest.text(), process.env.ARMY_KNIFE_DEPLOYED_SHA ?? process.env.GITHUB_SHA);
  const requests: string[] = [];
  const errors: string[] = [];
  page.on("request", request => requests.push(request.url()));
  page.on("pageerror", error => errors.push(error.message));

  const response = await page.goto("./ja/tools/svg-viewbox/");
  expect(response?.status()).toBe(200);
  const m = svgViewBoxMessages.ja;
  await expect(page.getByRole("heading", { level: 1 })).toHaveText(m["tool.svg-viewbox.name"]);
  await expect(page.locator("#page-guide")).toContainText(m["svgViewBox.precision"]);
  await page.getByTestId("svg-viewbox-sample").focus();
  await page.keyboard.press("Enter");
  const matrix = page.getByTestId("svg-viewbox-matrix");
  await expect(matrix).toHaveText("matrix(1.2 0 0 1.2 60 0)");
  await page.getByLabel(m["svgViewBox.mode"]).selectOption("slice");
  await expect(matrix).toHaveText("matrix(2.4 0 0 2.4 0 -60)");

  for (const value of requests) {
    const url = new URL(value);
    expect(url.origin).toBe(origin);
    expect(url.search).toBe("");
    expect(allowed.has(url.pathname)).toBe(true);
  }
  expect(errors).toEqual([]);
});
