import { readFile } from "node:fs/promises";
import { expect, test } from "@playwright/test";
import { parsePublicAssets } from "../../scripts/public-assets";
import { LOCALES } from "../../src/lib/locales";
import { messages } from "../../src/i18n/messages";

for (const locales of [LOCALES.slice(0,5), LOCALES.slice(5)]) {
  test("PCM frame positions and layout from " + locales[0], async ({page}, info) => {
    await page.emulateMedia({ colorScheme: info.project.name.endsWith("-small") ? "dark" : "light" });
    for (const locale of locales) {
      expect((await page.goto("./"+locale+"/tools/pcm-offset/"))?.status()).toBe(200);
      await expect(page.locator("h1")).toHaveText(messages[locale]["tool.pcm-offset.name"]);
      await expect(page.locator("#page-guide")).toContainText(messages[locale]["pcm.example"]);
      await expect(page.getByTestId("pcm-range")).toHaveText("[6, 12) B");
      await page.locator("#pcm-bits").selectOption("32");
      await expect(page.getByTestId("pcm-channel")).toHaveText("1");
      await expect(page.getByTestId("pcm-sampleByte")).toHaveText("3");
      await page.locator("#pcm-offset-input").fill("16");
      await expect(page.getByTestId("pcm-frame")).toHaveText("2");
      expect(await page.evaluate(()=>document.documentElement.scrollWidth <= document.documentElement.clientWidth+1)).toBe(true);
    }
  });
}
test("PCM search, invalidation, keyboard, bounds and privacy", async ({page,baseURL})=>{
  const allowed=parsePublicAssets(await readFile("dist/public-assets.json","utf8"));
  const requests: {url:URL; method:string; body:string|null}[]=[];
  const errors:string[]=[];
  page.on("request",r=>requests.push({url:new URL(r.url()),method:r.method(),body:r.postData()}));
  page.on("websocket",s=>errors.push(s.url())); page.on("pageerror",e=>errors.push(e.message));
  await page.goto("./en/"); await page.locator(".global-search").fill("interleaved PCM");
  await page.getByTestId("tool-card-pcm-offset").click();
  await expect(page).toHaveURL(/\/en\/tools\/pcm-offset\/$/);
  const input=page.locator("#pcm-offset-input"), channels=page.locator("#pcm-channels");
  await input.focus(); await input.press("Tab"); await expect(channels).toBeFocused();
  await channels.fill("65"); await expect(page.getByRole("alert")).toBeVisible();
  await expect(page.getByTestId("pcm-result")).toHaveCount(0);
  await channels.fill("1"); await page.locator("#pcm-bits").selectOption("8");
  const marker="99999999999999999999";
  await input.fill(marker); await expect(page.getByTestId("pcm-range")).toHaveText("[99999999999999999999, 100000000000000000000) B");
  expect(await page.evaluate(()=>JSON.stringify([location.href,localStorage,sessionStorage]))).not.toContain(marker);
  await input.fill(marker+"1"); await expect(page.getByTestId("pcm-result")).toHaveCount(0);
  await page.reload(); await expect(input).toHaveValue("11");
  expect(errors).toEqual([]);
  for (const {url,method,body} of requests) {
    expect(url.origin).toBe(new URL(baseURL!).origin); expect(url.search).toBe(""); expect(allowed.has(url.pathname)).toBe(true); expect(method).toBe("GET"); expect(body).toBeNull();
  }
});
