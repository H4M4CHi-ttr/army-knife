import { expect, test } from "@playwright/test";
test("locate the final byte of a packed 24-bit stereo frame", async ({page})=>{
  expect((await page.goto("./ja/"))?.status()).toBe(200);
  await page.getByTestId("tool-card-pcm-offset").click();
  await expect(page.getByTestId("pcm-frame")).toHaveText("1");
  await expect(page.getByTestId("pcm-channel")).toHaveText("2");
  await expect(page.getByTestId("pcm-sampleByte")).toHaveText("2");
  await page.locator("#pcm-offset-input").fill("12");
  await expect(page.getByTestId("pcm-range")).toHaveText("[12, 18) B");
  await page.locator("#pcm-channels").fill("0");
  await expect(page.getByTestId("pcm-result")).toHaveCount(0);
});
