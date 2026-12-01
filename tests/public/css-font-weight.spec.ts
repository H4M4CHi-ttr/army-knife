import { expect, test } from "@playwright/test";
import { parsePublicAssets } from "../../scripts/public-assets";
import { cssFontWeightMessages } from "../../src/i18n/css-font-weight";

test("the published CSS font-weight tool runs against the verified Pages revision", async ({ page, request, baseURL }) => {
  const origin = new URL(baseURL!).origin;
  const manifest = await request.get(new URL("public-assets.json", baseURL!).href, { maxRedirects: 0 });
  expect(manifest.status()).toBe(200);
  const allowed = parsePublicAssets(await manifest.text(), process.env.ARMY_KNIFE_DEPLOYED_SHA ?? process.env.GITHUB_SHA);
  const requests: string[] = [];
  const errors: string[] = [];
  page.on("request", request => requests.push(request.url()));
  page.on("pageerror", error => errors.push(error.message));

  const response = await page.goto("./ja/tools/css-font-weight/");
  expect(response?.status()).toBe(200);
  const m = cssFontWeightMessages.ja;
  await expect(page.getByRole("heading", { level: 1 })).toHaveText(m["tool.css-font-weight.name"]);
  await expect(page.locator("#page-guide")).toContainText(m["cssFontWeight.scope"]);
  await page.getByTestId("css-font-weight-sample").focus();
  await page.keyboard.press("Enter");
  const result = page.getByTestId("css-font-weight-match");
  await expect(result).toHaveText(m["cssFontWeight.matched"].replace("{weight}", "475.25"));
  await expect(page.getByTestId("css-font-weight-phase")).toHaveText(m["cssFontWeight.phase.toward500"]);
  await page.getByRole("textbox", { name: m["cssFontWeight.input.request"] }).fill("500");
  await expect(result).toHaveText(m["cssFontWeight.matched"].replace("{weight}", "500"));
  await expect(page.getByTestId("css-font-weight-lines")).toHaveText(m["cssFontWeight.candidates"].replace("{lines}", "2"));
  await expect(page.getByTestId("css-font-weight-phase")).toHaveText(m["cssFontWeight.phase.exact"]);

  for (const value of requests) {
    const url = new URL(value);
    expect(url.origin).toBe(origin);
    expect(url.search).toBe("");
    expect(allowed.has(url.pathname)).toBe(true);
  }
  expect(errors).toEqual([]);
});
