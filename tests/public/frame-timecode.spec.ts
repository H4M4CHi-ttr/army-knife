import { expect, test } from "@playwright/test";
import { parsePublicAssets } from "../../scripts/public-assets";
import { frameTimecodeMessages } from "../../src/i18n/frame-timecode";

test("published timecode converter steps past the skipped frame labels", async ({ page, request, baseURL }) => {
  const manifest = await request.get(new URL("public-assets.json", baseURL!).href, { maxRedirects: 0 });
  expect(manifest.status()).toBe(200);
  const allowed = parsePublicAssets(await manifest.text(), process.env.ARMY_KNIFE_DEPLOYED_SHA ?? process.env.GITHUB_SHA);
  const requests: URL[] = [];
  page.on("request", request => requests.push(new URL(request.url())));
  expect((await page.goto("./ja/"))?.status()).toBe(200);
  await page.getByTestId("tool-card-frame-timecode").click();
  await expect(page.locator("h1")).toHaveText(frameTimecodeMessages.ja["tool.frame-timecode.name"]);
  await expect(page).toHaveURL(/\/ja\/tools\/frame-timecode\/$/);
  await page.getByTestId("frame-sample").press("Enter");
  await expect(page.getByTestId("frame-output")).toHaveText("00:00:59;29");
  await page.getByTestId("frame-next").press("Enter");
  await expect(page.getByTestId("frame-output")).toHaveText("00:01:00;02");
  await page.locator("#frame-timecode-input").fill("00:01:00;00");
  await expect(page.getByRole("alert")).toBeVisible();
  await expect(page.getByTestId("frame-result")).toHaveCount(0);
  for (const url of requests) {
    expect(url.origin).toBe(new URL(baseURL!).origin);
    expect(url.search).toBe("");
    expect(allowed.has(url.pathname)).toBe(true);
  }
});
