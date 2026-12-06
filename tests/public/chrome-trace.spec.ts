import { expect, test } from "@playwright/test";
import { parsePublicAssets } from "../../scripts/public-assets";
import { chromeTraceMessages } from "../../src/i18n/chrome-trace";

test("published Chrome Trace processes a synthetic recording locally", async ({ page, request, baseURL }) => {
  const origin = new URL(baseURL!).origin;
  const manifest = await request.get(new URL("public-assets.json", baseURL!).href, { maxRedirects: 0 });
  expect(manifest.status()).toBe(200);
  const assets = parsePublicAssets(await manifest.text(), process.env.ARMY_KNIFE_DEPLOYED_SHA ?? process.env.GITHUB_SHA);
  const requests: string[] = [];
  const errors: string[] = [];
  page.on("request", request => requests.push(request.url()));
  page.on("pageerror", error => errors.push(error.message));

  expect((await page.goto("./ja/"))?.status()).toBe(200);
  await page.getByTestId("tool-card-chrome-trace").focus();
  await page.keyboard.press("Enter");
  await expect(page).toHaveURL(new URL("ja/tools/chrome-trace/", baseURL!).href);
  const m = chromeTraceMessages.ja;
  await expect(page.locator("h1")).toHaveText(m["tool.chrome-trace.name"]);
  await page.getByLabel(m["chromeTrace.input"], { exact: true }).setInputFiles("tests/fixtures/chrome-trace/devtools-156.json");
  await expect(page.getByTestId("chrome-trace-task")).toHaveCount(2);
  await expect(page.getByTestId("chrome-trace-task").first()).toContainText("131718");
  await page.getByTestId("chrome-trace-clear").click();
  await expect(page.getByTestId("chrome-trace-result")).toHaveCount(0);

  for (const value of requests) {
    const url = new URL(value);
    expect(url.origin).toBe(origin);
    expect(url.search).toBe("");
    expect(assets.has(url.pathname)).toBe(true);
  }
  expect(errors).toEqual([]);
});
