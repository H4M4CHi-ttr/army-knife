import { readFile } from "node:fs/promises";
import { expect, test } from "@playwright/test";
import { parsePublicAssets } from "../../scripts/public-assets";
import { LOCALES } from "../../src/lib/locales";
import { messages } from "../../src/i18n/messages";

for (const locales of [LOCALES.slice(0,5), LOCALES.slice(5)]) {
  test("mipmap example and guide from " + locales[0], async ({page}, info) => {
    await page.emulateMedia({colorScheme: info.project.name.endsWith("-small") ? "dark" : "light"});
    for (const locale of locales) {
      expect((await page.goto("./"+locale+"/tools/mipmap/"))?.status()).toBe(200);
      await expect(page.locator("h1")).toHaveText(messages[locale]["tool.mipmap.name"]);
      await expect(page.locator("#page-guide")).toContainText(messages[locale]["mip.example"]);
      await expect(page.getByTestId("mip-total")).toHaveText("80 B");
      await expect(page.getByTestId("mip-result").locator("tbody tr").last()).toContainText("1 × 1");
      await page.locator("#mip-format").selectOption("BC3");
      await expect(page.getByTestId("mip-total")).toHaveText("160 B");
      expect(await page.evaluate(()=>document.documentElement.scrollWidth <= document.documentElement.clientWidth+1)).toBe(true);
    }
  });
}
test("search, keyboard navigation, invalidation, reset and private local editing", async ({page, baseURL}) => {
  const allowed = parsePublicAssets(await readFile("dist/public-assets.json","utf8"));
  const requests: {url:URL; method:string; body:string|null}[] = [];
  const errors:string[] = [];
  page.on("request", r=>requests.push({url:new URL(r.url()), method:r.method(), body:r.postData()}));
  page.on("websocket",s=>errors.push(s.url())); page.on("pageerror",e=>errors.push(e.message));
  await page.goto("./en/"); await page.locator(".global-search").fill("mipmap");
  await page.getByTestId("tool-card-mipmap").click();
  await expect(page).toHaveURL(/\/en\/tools\/mipmap\/$/);
  const width=page.locator("#mipmap-input"), height=page.locator("#mip-height");
  await width.focus(); await width.press("Tab"); await expect(height).toBeFocused();
  await height.fill("0"); await expect(page.getByRole("alert")).toBeVisible();
  await expect(page.getByTestId("mip-result")).toHaveCount(0);
  const marker="54321"; await width.fill(marker); await height.fill("1");
  await expect(page.getByTestId("mip-result")).toBeVisible();
  expect(await page.evaluate(()=>JSON.stringify([location.href,localStorage,sessionStorage]))).not.toContain(marker);
  await page.reload(); await expect(width).toHaveValue("12");
  expect(errors).toEqual([]);
  for (const {url,method,body} of requests) {
    expect(url.origin).toBe(new URL(baseURL!).origin); expect(url.search).toBe(""); expect(allowed.has(url.pathname)).toBe(true);
    expect(method).toBe("GET"); expect(body).toBeNull();
  }
});
