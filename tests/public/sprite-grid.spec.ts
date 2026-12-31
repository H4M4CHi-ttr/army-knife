import { expect, test } from "@playwright/test";

test("opens the frame locator and crosses a row boundary", async ({ page }) => {
  expect((await page.goto("./ja/"))?.status()).toBe(200);
  await page.getByTestId("tool-card-sprite-grid").click();
  await expect(page.getByTestId("sprite-grid")).toHaveText("4 × 2 = 8");
  await page.locator("#sprite-index").fill("4");
  await expect(page.getByTestId("sprite-rect")).toHaveText("2, 19, 16, 16");
});
