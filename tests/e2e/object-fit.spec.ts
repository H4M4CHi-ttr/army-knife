import { readFile } from "node:fs/promises";
import { expect, test } from "@playwright/test";
import { parsePublicAssets } from "../../scripts/public-assets";
import { objectFitMessages } from "../../src/i18n/object-fit";

test("CSS object-fit in all five languages", async ({ page }, info) => {
  const small = info.project.name.endsWith("-small");
  await page.emulateMedia({ colorScheme: small ? "dark" : "light" });
  for (const locale of ["en", "ja", "zh-CN", "zh-TW", "ko"] as const) {
    const m = objectFitMessages[locale];
    expect((await page.goto("./" + locale + "/tools/object-fit/"))?.status()).toBe(200);
    await expect(page.locator("h1")).toHaveText(m["tool.object-fit.name"]);
    await expect(page.locator("#page-guide")).toContainText(m["objectFit.example"]);
    const input = page.getByRole("textbox", { name: m["objectFit.width"] });
    const result = page.getByTestId("object-fit-result");
    await page.getByTestId("object-fit-sample").press("Enter");
    const crop = page.getByTestId("fit-crop");
    await expect(crop).toHaveText("350, 0 · 900 × 900 px");
    const preview = page.getByTestId("fit-preview");
    const box = await preview.boundingBox();
    expect(box!.width).toBeGreaterThan(100);
    expect(box!.width).toBeCloseTo(box!.height, 0);
    await expect(page.locator("html")).toHaveClass(small ? /\bdark\b/ : /^(?!.*\bdark\b)/);
    await page.evaluate(() => document.fonts.ready);
    expect(await page.evaluate(() => document.documentElement.scrollWidth <= document.documentElement.clientWidth + 1)).toBe(true);
    if (info.project.name.startsWith("chromium") && locale === (small ? "ja" : "en")) {
      await info.attach("fit-" + locale, { body: await page.screenshot({ fullPage: true }), contentType: "image/png" });
    }
    await page.locator("#object-fit-x").press("End");
    await expect(crop).toHaveText("700, 0 · 900 × 900 px");
    await expect(page.getByTestId("fit-css")).toContainText("object-position: 100% 50%");
    await page.locator("#object-fit-mode").selectOption("contain");
    await expect(crop).toHaveText("0, 0 · 1600 × 900 px");
    const image = await preview.locator("rect").first().boundingBox();
    expect(image!.height / box!.height).toBeCloseTo(9 / 16, 2);
    await input.fill("16385");
    await expect(page.getByRole("alert")).toContainText(m["objectFit.width"]);
    await expect(result).toHaveCount(0);
    await input.fill("1600");
    await expect(result).toBeVisible();
    await page.locator("#object-fit-mode").selectOption("cover");
    await input.fill("1");
    await page.locator("#object-fit-height").fill("16384");
    await page.locator("#object-fit-boxWidth").fill("16384");
    await page.locator("#object-fit-boxHeight").fill("1");
    await expect(crop).toContainText("1 × <0.001 px");
    expect(await page.evaluate(() => document.documentElement.scrollWidth <= document.documentElement.clientWidth + 1)).toBe(true);
    await page.getByTestId("object-fit-clear").click();
    await expect(result).toHaveCount(0);
  }
});

test("Image placement search, paste rejection and privacy", async ({ page, baseURL }) => {
  const assets = parsePublicAssets(await readFile("dist/public-assets.json", "utf8"));
  const requests: { url: URL; method: string; body: string | null }[] = [];
  const errors: string[] = [];
  page.on("request", request => requests.push({ url: new URL(request.url()), method: request.method(), body: request.postData() }));
  page.on("websocket", socket => errors.push(socket.url()));
  page.on("pageerror", error => errors.push(error.message));
  await page.goto("./en/");
  await page.locator(".global-search").fill("object-fit");
  await page.getByTestId("tool-card-object-fit").click();
  await expect(page).toHaveURL(/\/en\/tools\/object-fit\/$/);
  const input = page.locator("#object-fit-input");
  const result = page.getByTestId("object-fit-result");
  await page.getByTestId("object-fit-sample").click();
  const marker = "13791";
  await page.evaluate(() => {
    Object.defineProperty(navigator, "clipboard", { value: {
      writeText: async (value: string) => { document.documentElement.dataset.copied = value; },
    } });
  });
  await expect(page.locator("html")).not.toHaveAttribute("data-copied");
  await result.getByRole("button", { name: "Copy" }).click();
  await expect(page.locator("html")).toHaveAttribute("data-copied", "object-fit: cover;\nobject-position: 50% 50%;");
  for (const invalid of ["12\n34", "00000000000"]) {
    await input.evaluate((field, text) => {
      const paste = new Event("paste", { bubbles: true, cancelable: true });
      Object.defineProperty(paste, "clipboardData", { value: { getData: () => text } });
      field.dispatchEvent(paste);
    }, invalid);
    await expect(input).toHaveValue("");
    await expect(page.getByRole("alert")).toBeVisible();
    await expect(result).toHaveCount(0);
    await input.fill(marker);
    await expect(result).toBeVisible();
  }
  expect(await page.evaluate(() => JSON.stringify([location.href, localStorage, sessionStorage]))).not.toContain(marker);
  await page.reload();
  await expect(input).toHaveValue("");
  await expect(result).toHaveCount(0);
  expect(errors).toEqual([]);
  for (const { url, method, body } of requests) {
    expect(url.origin).toBe(new URL(baseURL!).origin);
    expect(url.search).toBe("");
    expect(assets.has(url.pathname)).toBe(true);
    expect(method).toBe("GET");
    expect(body).toBeNull();
  }
});
