import { expect, test } from "@playwright/test";
import { parsePublicAssets } from "../../scripts/public-assets";
import { messages } from "../../src/i18n/messages";

test("published z-index demo changes the front layer when A becomes auto", async ({ page, request, baseURL }) => {
  const manifest = await request.get(new URL("public-assets.json", baseURL!).href, { maxRedirects: 0 });
  expect(manifest.status()).toBe(200);
  const allowed = parsePublicAssets(await manifest.text(), process.env.ARMY_KNIFE_DEPLOYED_SHA ?? process.env.GITHUB_SHA);
  const requests: URL[] = [];
  page.on("request", request => requests.push(new URL(request.url())));
  expect((await page.goto("./ja/"))?.status()).toBe(200);
  await page.getByTestId("tool-card-stacking-context").click();
  await expect(page.locator("h1")).toHaveText(messages.ja["tool.stacking-context.name"]);
  await expect(page).toHaveURL(/\/ja\/tools\/stacking-context\/$/);
  const order = page.getByTestId("stack-order");
  await expect(order).toHaveText("A → B → C");
  await page.getByTestId("stack-toggle").press("Enter");
  await expect(order).toHaveText("A → C → B");
  await page.locator("#stacking-context-B").fill("1.5");
  await expect(page.getByRole("alert")).toBeVisible();
  await expect(order).toHaveCount(0);
  for (const url of requests) {
    expect(url.origin).toBe(new URL(baseURL!).origin);
    expect(url.search).toBe("");
    expect(allowed.has(url.pathname)).toBe(true);
  }
});
