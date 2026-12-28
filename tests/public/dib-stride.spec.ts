import { expect,test } from "@playwright/test";
test("separate DIB row padding from unused pixel bits", async ({page})=>{
  expect((await page.goto("./ja/"))?.status()).toBe(200);
  await page.getByTestId("tool-card-dib-stride").click();
  await expect(page.getByTestId("dib-packed")).toHaveText("3 B");
  await expect(page.getByTestId("dib-pad")).toHaveText("1 B");
  await page.locator("#dib-stride-input").fill("7");
  await expect(page.getByTestId("dib-tail")).toHaveText("4 bit");
  await expect(page.getByTestId("dib-pad")).toHaveText("0 B");
  await expect(page.getByTestId("dib-total")).toHaveText("12 B");
  await page.locator("#dib-height").fill("0");
  await expect(page.getByTestId("dib-result")).toHaveCount(0);
});
