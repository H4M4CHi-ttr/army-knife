import { expect, test } from "@playwright/test";
import { parsePublicAssets } from "../../scripts/public-assets";
import { cssSelectorMessages } from "../../src/i18n/css-selector";
import { CSS_SELECTOR_SAMPLE, CSS_SELECTOR_TARGET_CARD } from "../../src/lib/tools/css-selector-input";

test("the published selector tester preserves a zero-match result on the verified Pages revision", async ({ page, request, baseURL }) => {
  const origin = new URL(baseURL!).origin;
  const manifest = await request.get(new URL("public-assets.json", baseURL!).href, { maxRedirects: 0 });
  expect(manifest.status()).toBe(200);
  const allowed = parsePublicAssets(await manifest.text(), process.env.ARMY_KNIFE_DEPLOYED_SHA ?? process.env.GITHUB_SHA);
  const requests: string[] = [];
  const errors: string[] = [];
  page.on("request", request => requests.push(request.url()));
  page.on("pageerror", error => errors.push(error.message));

  const response = await page.goto("./ja/");
  expect(response?.status()).toBe(200);
  await page.getByTestId("tool-card-css-selector").click();
  const m = cssSelectorMessages.ja;
  await expect(page.getByRole("heading", { level: 1 })).toHaveText(m["tool.css-selector.name"]);
  await page.getByTestId("css-selector-sample").focus();
  await page.keyboard.press("Enter");
  const count = page.getByTestId("css-selector-count");
  const rows = page.getByTestId("css-selector-match");
  await expect(count).toHaveText(m["cssSelector.one"]);
  await expect(rows.locator("td")).toHaveText("$12");
  await page.locator("#css-selector-input").fill(CSS_SELECTOR_SAMPLE.html.replace(CSS_SELECTOR_TARGET_CARD, ""));
  await expect(count).toHaveText(m["cssSelector.zero"]);
  await expect(rows).toHaveCount(0);

  for (const value of requests) {
    const url = new URL(value);
    expect(url.origin).toBe(origin);
    expect(url.search).toBe("");
    expect(allowed.has(url.pathname), url.pathname).toBe(true);
  }
  expect(errors).toEqual([]);
});
