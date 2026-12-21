import { expect, test } from "@playwright/test";
import { parsePublicAssets } from "../../scripts/public-assets";
import { messages } from "../../src/i18n/messages";

test("published CSS widths respond to conflicting constraints and small boxes", async ({ page, request, baseURL }) => {
  const manifest = await request.get(new URL("public-assets.json", baseURL!).href, { maxRedirects: 0 });
  expect(manifest.status()).toBe(200);
  const allowed = parsePublicAssets(await manifest.text(), process.env.ARMY_KNIFE_DEPLOYED_SHA ?? process.env.GITHUB_SHA);
  const requests: URL[] = [];
  page.on("request", request => requests.push(new URL(request.url())));
  expect((await page.goto("./ja/"))?.status()).toBe(200);
  await page.getByTestId("tool-card-css-width").click();
  await expect(page.locator("h1")).toHaveText(messages.ja["tool.css-width.name"]);
  await expect(page).toHaveURL(/\/ja\/tools\/css-width\/$/);
  const total = page.getByTestId("border-box-total");
  await expect(page.getByTestId("content-box-total")).toHaveText("356 px");
  await expect(total).toHaveText("320 px");
  await page.locator("#css-width-min-width").fill("0");
  await expect(total).toHaveText("280 px");
  await page.locator("#css-width-max-width").fill("12");
  await expect(total).toHaveText("36 px");
  await expect(page.getByTestId("border-box-content")).toHaveText("0 px");
  await page.getByTestId("width-reset").press("Enter");
  await expect(total).toHaveText("320 px");
  for (const url of requests) {
    expect(url.origin).toBe(new URL(baseURL!).origin);
    expect(url.search).toBe("");
    expect(allowed.has(url.pathname)).toBe(true);
  }
});
