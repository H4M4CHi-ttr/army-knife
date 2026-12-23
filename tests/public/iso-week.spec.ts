import { expect, test } from "@playwright/test";
import { parsePublicAssets } from "../../scripts/public-assets";
import { messages } from "../../src/i18n/messages";

test("published ISO week date converts both ways", async ({ page, request, baseURL }) => {
  const manifest = await request.get(new URL("public-assets.json", baseURL!).href, { maxRedirects: 0 });
  expect(manifest.status()).toBe(200);
  const allowed = parsePublicAssets(await manifest.text(), process.env.ARMY_KNIFE_DEPLOYED_SHA ?? process.env.GITHUB_SHA);
  const requests: URL[] = [];
  page.on("request", request => requests.push(new URL(request.url())));
  expect((await page.goto("./ja/"))?.status()).toBe(200);
  await page.getByTestId("tool-card-iso-week").click();
  await expect(page.locator("h1")).toHaveText(messages.ja["tool.iso-week.name"]);
  await expect(page).toHaveURL(/\/ja\/tools\/iso-week\/$/);
  const input = page.locator("#iso-week-input");
  const result = page.getByTestId("week-result");
  await expect(result).toContainText("2020-W53-5");
  await input.fill("2020-W01-1");
  await expect(result).toContainText("2019-12-30");
  await result.getByRole("button").last().press("Enter");
  await expect(input).toHaveValue("2020-01-05");
  await input.fill("2021-W53-1");
  await expect(page.getByRole("alert")).toBeVisible();
  await expect(result).toHaveCount(0);
  for (const url of requests) {
    expect(url.origin).toBe(new URL(baseURL!).origin);
    expect(url.search).toBe("");
    expect(allowed.has(url.pathname)).toBe(true);
  }
});
