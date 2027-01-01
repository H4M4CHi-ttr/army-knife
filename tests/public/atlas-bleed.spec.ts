import { expect, test } from "@playwright/test";

test("opens atlas bleed and distinguishes a one-pixel shift", async ({ page }) => {
  expect((await page.goto("./ja/"))?.status()).toBe(200);
  await page.getByTestId("tool-card-atlas-bleed").click();
  await expect(page.getByTestId("atlas-required")).toHaveText("3 / 4 / 5 / 4 px");
  await expect(page.getByTestId("atlas-level-2").getByTestId("atlas-level-missing")).toHaveText("0 / 0 / 1 / 0");
  await page.locator("#atlas-x").fill("18");
  await expect(page.getByTestId("atlas-status")).toHaveText("この計算モデルでは全指定レベルをカバー");
});
