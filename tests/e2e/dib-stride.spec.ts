import { readFile } from "node:fs/promises";
import { expect, test } from "@playwright/test";
import { parsePublicAssets } from "../../scripts/public-assets";
import { LOCALES } from "../../src/lib/locales";
import { messages } from "../../src/i18n/messages";

for (const locales of [LOCALES.slice(0,5), LOCALES.slice(5)]) {
  test("DIB stride and guide from " + locales[0], async ({ page }, info) => {
    await page.emulateMedia({ colorScheme: info.project.name.endsWith("-small") ? "dark" : "light" });
    for (const locale of locales) {
      expect((await page.goto("./"+locale+"/tools/dib-stride/"))?.status()).toBe(200);
      await expect(page.locator("h1")).toHaveText(messages[locale]["tool.dib-stride.name"]);
      await expect(page.locator("#page-guide")).toContainText(messages[locale]["dib.example"]);
      await expect(page.getByTestId("dib-tail")).toHaveText("4 bit");
      await expect(page.getByTestId("dib-total")).toHaveText("12 B");
      await page.locator("#dib-depth").selectOption("24");
      await expect(page.getByTestId("dib-stride")).toHaveText("16 B");
      await expect(page.getByTestId("dib-total")).toHaveText("48 B");
      expect(await page.evaluate(()=>document.documentElement.scrollWidth <= document.documentElement.clientWidth+1)).toBe(true);
    }
  });
}
test("DIB search, keyboard editing, invalidation and local-only calculations", async ({page,baseURL})=>{
  const allowed=parsePublicAssets(await readFile("dist/public-assets.json","utf8"));
  const requests: {url:URL; method:string; body:string|null}[]=[];
  const errors:string[]=[];
  page.on("request",r=>requests.push({url:new URL(r.url()),method:r.method(),body:r.postData()}));
  page.on("websocket",s=>errors.push(s.url())); page.on("pageerror",e=>errors.push(e.message));
  await page.goto("./en/"); await page.locator(".global-search").fill("DIB stride");
  await page.getByTestId("tool-card-dib-stride").click();
  await expect(page).toHaveURL(/\/en\/tools\/dib-stride\/$/);
  const width=page.locator("#dib-stride-input"), height=page.locator("#dib-height");
  await width.focus(); await width.press("Tab"); await expect(height).toBeFocused();
  await height.fill("0"); await expect(page.getByRole("alert")).toBeVisible();
  await expect(page.getByTestId("dib-result")).toHaveCount(0);
  const marker="2147483647"; await height.fill(marker); await width.fill(marker);
  await page.locator("#dib-depth").selectOption("32");
  await expect(page.getByTestId("dib-total")).toHaveText("18446744056529682436 B");
  expect(await page.evaluate(()=>JSON.stringify([location.href,localStorage,sessionStorage]))).not.toContain(marker);
  await width.fill(marker+"0"); await expect(page.getByTestId("dib-result")).toHaveCount(0);
  await page.reload(); await expect(width).toHaveValue("5");
  expect(errors).toEqual([]);
  for (const {url,method,body} of requests) {
    expect(url.origin).toBe(new URL(baseURL!).origin); expect(url.search).toBe(""); expect(allowed.has(url.pathname)).toBe(true); expect(method).toBe("GET"); expect(body).toBeNull();
  }
});
