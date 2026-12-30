import { expect, test } from "@playwright/test";

test("opens the glTF accessor planner and measures matrix padding", async ({ page }) => {
  expect((await page.goto("./ja/"))?.status()).toBe(200);
  await page.getByTestId("tool-card-gltf-accessor").click();
  await expect(page.getByTestId("gltf-range")).toHaveText("[76, 136)");
  await page.locator("#gltf-type").selectOption("MAT3");
  await page.locator("#gltf-component").selectOption("5123");
  await page.locator("#gltf-accessor-input").fill("2");
  await page.locator("#gltf-offset").fill("0");
  await page.locator("#gltf-viewLength").fill("48");
  await page.locator("#gltf-stride").fill("");
  await expect(page.getByTestId("gltf-span")).toHaveText("48 B");
  await expect(page.getByTestId("gltf-element")).toHaveText("24 B");
  await expect(page.getByTestId("gltf-gap")).toHaveText("0 B");
});
