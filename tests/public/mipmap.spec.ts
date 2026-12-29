import {expect,test} from "@playwright/test";
test("opens the mip planner and accounts for the block-compressed tail",async({page})=>{
  expect((await page.goto("./ja/"))?.status()).toBe(200);
  await page.getByTestId("tool-card-mipmap").click();
  await expect(page.getByTestId("mip-total")).toHaveText("80 B");
  await page.locator("#mip-format").selectOption("RGBA8");
  await expect(page.getByTestId("mip-total")).toHaveText("508 B");
  await page.locator("#mipmap-input").fill("1"); await page.locator("#mip-height").fill("1");
  await page.locator("#mip-format").selectOption("BC3");
  await expect(page.getByTestId("mip-total")).toHaveText("16 B");
});
