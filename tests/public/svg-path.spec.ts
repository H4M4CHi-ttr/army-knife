import { expect, test } from "@playwright/test";
import { parsePublicAssets } from "../../scripts/public-assets";
import { svgPathMessages } from "../../src/i18n/svg-path";

test("the published SVG path viewer runs against the verified Pages revision", async ({ page, request, baseURL }) => {
  const origin = new URL(baseURL!).origin;
  const manifest = await request.get(new URL("public-assets.json", baseURL!).href, { maxRedirects: 0 });
  expect(manifest.status()).toBe(200);
  const allowed = parsePublicAssets(await manifest.text(), process.env.ARMY_KNIFE_DEPLOYED_SHA ?? process.env.GITHUB_SHA);
  const requests: string[] = [];
  const errors: string[] = [];
  page.on("request", request => requests.push(request.url()));
  page.on("pageerror", error => errors.push(error.message));

  const response = await page.goto("./ja/tools/svg-path/");
  expect(response?.status()).toBe(200);
  const m = svgPathMessages.ja;
  await expect(page.getByRole("heading", { level: 1 })).toHaveText(m["tool.svg-path.name"]);
  await expect(page.locator("#page-guide")).toContainText(m["svgPath.precision"]);
  await page.getByTestId("svg-path-sample").focus();
  await page.keyboard.press("Enter");
  const rows = page.getByTestId("svg-path-row");
  const input = page.getByRole("textbox", { name: m["svgPath.input"] });
  await expect(rows).toHaveCount(7);
  await input.fill("M-5 10 h30");
  await expect(rows.last().locator("td").last()).toHaveText("25, 10");
  await expect(page.getByTestId("svg-path-bounds").locator("dd")).toHaveText(["-5", "10", "30", "0"]);

  for (const value of requests) {
    const url = new URL(value);
    expect(url.origin).toBe(origin);
    expect(url.search).toBe("");
    expect(allowed.has(url.pathname)).toBe(true);
  }
  expect(errors).toEqual([]);
});
