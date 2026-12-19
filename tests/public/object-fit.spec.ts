import { expect, test } from "@playwright/test";
import { parsePublicAssets } from "../../scripts/public-assets";
import { objectFitMessages } from "../../src/i18n/object-fit";

test("published CSS object-fit switches from crop to letterboxing", async ({ page, request, baseURL }) => {
  const manifest = await request.get(new URL("public-assets.json", baseURL!).href, { maxRedirects: 0 });
  expect(manifest.status()).toBe(200);
  const allowed = parsePublicAssets(await manifest.text(), process.env.ARMY_KNIFE_DEPLOYED_SHA ?? process.env.GITHUB_SHA);
  const requests: URL[] = [];
  page.on("request", request => requests.push(new URL(request.url())));
  expect((await page.goto("./ja/"))?.status()).toBe(200);
  await page.getByTestId("tool-card-object-fit").click();
  await expect(page.locator("h1")).toHaveText(objectFitMessages.ja["tool.object-fit.name"]);
  await expect(page).toHaveURL(/\/ja\/tools\/object-fit\/$/);
  await page.getByTestId("object-fit-sample").press("Enter");
  const result = page.getByTestId("object-fit-result");
  await expect(page.getByTestId("fit-crop")).toHaveText("350, 0 · 900 × 900 px");
  await page.locator("#object-fit-mode").selectOption("contain");
  await expect(page.getByTestId("fit-crop")).toHaveText("0, 0 · 1600 × 900 px");
  await page.locator("#object-fit-input").fill("16385");
  await expect(page.getByRole("alert")).toBeVisible();
  await expect(result).toHaveCount(0);
  for (const url of requests) {
    expect(url.origin).toBe(new URL(baseURL!).origin);
    expect(url.search).toBe("");
    expect(allowed.has(url.pathname)).toBe(true);
  }
});
