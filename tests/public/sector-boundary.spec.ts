import { expect, test } from "@playwright/test";
test("published sector inspector counts aligned and misaligned sectors", async ({page})=>{
  expect((await page.goto("./ja/"))?.status()).toBe(200);
  await page.getByTestId("tool-card-sector-boundary").click();
  await expect(page.getByTestId("sector-partial")).toHaveText("2");
  await page.locator("#sector-boundary-input").fill("5");
  await expect(page.getByTestId("sector-full")).toHaveText("1");
  await page.locator("#sector-bias").fill("");
  await expect(page.getByTestId("sector-touched")).toHaveText("不明");
});
