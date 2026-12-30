import { readFile } from "node:fs/promises";
import { expect, test } from "@playwright/test";
import { parsePublicAssets } from "../../scripts/public-assets";
import { LOCALES } from "../../src/lib/locales";
import { messages } from "../../src/i18n/messages";

for (const locales of [LOCALES.slice(0, 5), LOCALES.slice(5)]) {
  test("dense accessor guide and example in locales starting with " + locales[0], async ({ page }, info) => {
    await page.emulateMedia({ colorScheme: info.project.name.endsWith("-small") ? "dark" : "light" });
    for (const locale of locales) {
      expect((await page.goto("./" + locale + "/tools/gltf-accessor/"))?.status()).toBe(200);
      await expect(page.locator("h1")).toHaveText(messages[locale]["tool.gltf-accessor.name"]);
      await expect(page.locator("#page-guide")).toContainText(messages[locale]["gltf.example"]);
      await expect(page.getByTestId("gltf-range")).toHaveText("[76, 136)");
      await page.locator("#gltf-viewLength").fill("71");
      await expect(page.getByRole("status").filter({ hasText: messages[locale]["gltf.overflow"] })).toContainText("1 B");
      expect(await page.evaluate(() => document.documentElement.scrollWidth <= document.documentElement.clientWidth + 1)).toBe(true);
    }
  });
}

test("keyboard, matrix padding, stale result and input privacy", async ({ page, baseURL }) => {
  const allowed = parsePublicAssets(await readFile("dist/public-assets.json", "utf8"));
  const requests: { url: URL; method: string; body: string | null }[] = [];
  const errors: string[] = [];
  page.on("request", r => requests.push({ url: new URL(r.url()), method: r.method(), body: r.postData() }));
  page.on("websocket", s => errors.push(s.url())); page.on("pageerror", e => errors.push(e.message));
  await page.goto("./en/");
  await page.locator(".global-search").fill("glTF accessor");
  await page.getByTestId("tool-card-gltf-accessor").click();
  await expect(page).toHaveURL(/\/en\/tools\/gltf-accessor\/$/);
  await page.locator("#gltf-type").focus();
  await page.locator("#gltf-type").press("Tab");
  await expect(page.locator("#gltf-component")).toBeFocused();
  await page.locator("#gltf-type").selectOption("MAT3");
  await page.locator("#gltf-component").selectOption("5123");
  await page.locator("#gltf-accessor-input").fill("2");
  await page.locator("#gltf-offset").fill("0");
  await page.locator("#gltf-viewLength").fill("48");
  await page.locator("#gltf-stride").fill("");
  await expect(page.getByTestId("gltf-span")).toHaveText("48 B");
  await expect(page.getByTestId("gltf-element")).toHaveText("24 B");
  await expect(page.getByTestId("gltf-stride")).toHaveText("24 B");
  await page.locator("#gltf-stride").fill("4");
  await expect(page.getByRole("alert")).toBeVisible();
  await expect(page.getByTestId("gltf-result")).toHaveCount(0);
  await page.locator("#gltf-stride").fill("");
  const marker = "4132789020";
  await page.locator("#gltf-accessor-input").fill(marker);
  await expect(page.getByTestId("gltf-result")).toBeVisible();
  expect(await page.evaluate(() => JSON.stringify([location.href, localStorage, sessionStorage]))).not.toContain(marker);
  await page.reload();
  await expect(page.locator("#gltf-accessor-input")).toHaveValue("3");
  expect(errors).toEqual([]);
  for (const { url, method, body } of requests) {
    expect(url.origin).toBe(new URL(baseURL!).origin);
    expect(url.search).toBe("");
    expect(allowed.has(url.pathname)).toBe(true);
    expect(method).toBe("GET");
    expect(body).toBeNull();
  }
});
