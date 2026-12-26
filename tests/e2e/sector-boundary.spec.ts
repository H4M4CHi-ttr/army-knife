import { readFile } from "node:fs/promises";
import { expect, test } from "@playwright/test";
import { parsePublicAssets } from "../../scripts/public-assets";
import { LOCALES } from "../../src/lib/locales";
import { messages } from "../../src/i18n/messages";

for (const locales of [LOCALES.slice(0,5), LOCALES.slice(5)]) {
  test("sector geometry, guides and layout from " + locales[0], async ({page}, info) => {
    const small = info.project.name.endsWith("-small");
    await page.emulateMedia({colorScheme:small ? "dark" : "light"});
    for (const locale of locales) {
      expect((await page.goto("./"+locale+"/tools/sector-boundary/"))?.status()).toBe(200);
      await expect(page.locator("h1")).toHaveText(messages[locale]["tool.sector-boundary.name"]);
      await expect(page.locator("#page-guide")).toContainText(messages[locale]["sector.example"]);
      await expect(page.getByTestId("sector-partial")).toHaveText("2");
      if (info.project.name.startsWith("chromium") && locale === (small ? "ja" : "en")) {
        await page.getByTestId("sector-result").scrollIntoViewIfNeeded();
        await info.attach("sector-boundary-" + locale, {body: await page.screenshot(), contentType: "image/png"});
      }
      await page.locator("#sector-boundary-input").fill("5");
      await expect(page.getByTestId("sector-full")).toHaveText("1");
      await page.locator("#sector-bias").fill("");
      await expect(page.getByTestId("sector-touched")).toHaveText(messages[locale]["sector.unknown"]);
      await page.locator("#sector-length").fill("0");
      await expect(page.getByTestId("sector-touched")).toHaveText("0");
      expect(await page.evaluate(()=>document.documentElement.scrollWidth <= document.documentElement.clientWidth+1)).toBe(true);
    }
  });
}

test("sector search, keyboard, invalid entries and local-only state", async ({page,baseURL})=>{
  const allowed=parsePublicAssets(await readFile("dist/public-assets.json","utf8"));
  const requests: {url:URL; method:string; body:string|null}[]=[];
  const errors:string[]=[];
  page.on("request",r=>requests.push({url:new URL(r.url()),method:r.method(),body:r.postData()}));
  page.on("websocket",s=>errors.push(s.url())); page.on("pageerror",e=>errors.push(e.message));
  await page.goto("./en/");
  await page.locator(".global-search").fill("512e");
  await page.getByTestId("tool-card-sector-boundary").click();
  await expect(page).toHaveURL(/\/en\/tools\/sector-boundary\/$/);
  const input=page.locator("#sector-boundary-input");
  await input.focus(); await input.press("Tab"); await expect(page.locator("#sector-length")).toBeFocused();
  const marker="9007199254740993";
  await input.fill(marker); await page.locator("#sector-format").selectOption("4Kn");
  await expect(page.getByTestId("sector-result")).toHaveCount(0);
  await page.locator("#sector-bias").fill("0");
  await expect(page.getByTestId("sector-result")).toContainText("36893488147419107328");
  await input.fill("1".repeat(21)); await expect(page.getByRole("alert")).toBeVisible();
  await expect(page.getByTestId("sector-result")).toHaveCount(0);
  await input.fill(marker);
  expect(await page.evaluate(()=>JSON.stringify([location.href,localStorage,sessionStorage]))).not.toContain(marker);
  await page.reload(); await expect(input).toHaveValue("0");
  expect(errors).toEqual([]);
  for (const {url,method,body} of requests) {
    expect(url.origin).toBe(new URL(baseURL!).origin); expect(url.search).toBe(""); expect(allowed.has(url.pathname)).toBe(true); expect(method).toBe("GET"); expect(body).toBeNull();
  }
});
