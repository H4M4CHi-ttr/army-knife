import { readFile } from "node:fs/promises";
import { expect, test, type Page } from "@playwright/test";
import { parsePublicAssets } from "../../scripts/public-assets";
import { LOCALES } from "../../src/lib/locales";
import { messages } from "../../src/i18n/messages";

async function checkOrder(page: Page, expected: string) {
  await expect(page.getByTestId("stack-order")).toHaveText(expected.split("").join(" → "));
  const painted = await page.getByTestId("stack-stage").evaluate(stage => {
    stage.scrollIntoView({ block: "center", behavior: "instant" });
    const { left, top, width, height } = stage.getBoundingClientRect();
    return document.elementsFromPoint(left + width / 2, top + height / 2)
      .map(element => element.getAttribute("data-layer")).filter(Boolean).reverse().join("");
  });
  expect(painted).toBe(expected);
}

for (const group of [LOCALES.slice(0, 5), LOCALES.slice(5)]) {
  test("stacking order, keyboard and layout from " + group[0], async ({ page }, info) => {
    const small = info.project.name.endsWith("-small");
    await page.emulateMedia({ colorScheme: small ? "dark" : "light" });
    for (const locale of group) {
      const m = messages[locale];
      expect((await page.goto("./" + locale + "/tools/stacking-context/"))?.status()).toBe(200);
      await expect(page.locator("h1")).toHaveText(m["tool.stacking-context.name"]);
      await expect(page.locator("#page-guide")).toContainText(m["stack.example"]);
      await expect(page.getByTestId("stack-result")).toContainText(m["stack.group"]);
      await checkOrder(page, "ABC");
      await expect(page.locator("html")).toHaveClass(small ? /\bdark\b/ : /^(?!.*\bdark\b)/);
      await page.evaluate(() => document.fonts.ready);
      expect(await page.evaluate(() => document.documentElement.scrollWidth <= document.documentElement.clientWidth + 1)).toBe(true);
      if (info.project.name.startsWith("chromium") && locale === (small ? "ja" : "en")) {
        await page.evaluate(() => window.scrollTo({ top: 0, behavior: "instant" }));
        await info.attach("stack-" + locale, { body: await page.screenshot({ fullPage: true }), contentType: "image/png" });
      }
      await page.getByTestId("stack-toggle").press("Enter");
      await checkOrder(page, "ACB");
      await expect(page.getByTestId("stack-result")).toContainText(m["stack.free"]);
    }
  });
}

test("stacking context search, native order, invalid edits and privacy", async ({ page, baseURL }) => {
  const assets = parsePublicAssets(await readFile("dist/public-assets.json", "utf8"));
  const requests: { url: URL; method: string; body: string | null }[] = [];
  const errors: string[] = [];
  page.on("request", request => requests.push({ url: new URL(request.url()), method: request.method(), body: request.postData() }));
  page.on("websocket", socket => errors.push(socket.url()));
  page.on("pageerror", error => errors.push(error.message));
  await page.goto("./en/");
  await page.locator(".global-search").fill("z-index");
  await page.getByTestId("tool-card-stacking-context").click();
  await expect(page).toHaveURL(/\/en\/tools\/stacking-context\/$/);
  const input = page.locator("#stacking-context-input");
  const result = page.getByTestId("stack-result");
  const child = page.locator("#stacking-context-B");
  const sibling = page.locator("#stacking-context-C");
  for (const [a, b, c, expected] of [
    ["auto", "-2", "-1", "BCA"], ["auto", "1", "1", "ABC"],
    ["auto", "auto", "-1", "CAB"], ["0", "-2", "-1", "CAB"],
    ["-1", "9999", "-1", "ABC"], ["-2", "-1", "-3", "CAB"],
  ]) {
    await input.fill(a);
    await child.fill(b);
    await sibling.fill(c);
    await checkOrder(page, expected);
  }
  await child.fill("invalid");
  await expect(result).toHaveCount(0);
  await page.getByTestId("stack-reset").click();
  await checkOrder(page, "ABC");
  const marker = "-8271";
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
    await checkOrder(page, "ABC");
  }
  expect(await page.evaluate(() => JSON.stringify([location.href, localStorage, sessionStorage]))).not.toContain(marker);
  await page.reload();
  await expect(input).toHaveValue("0");
  await checkOrder(page, "ABC");
  expect(errors).toEqual([]);
  for (const { url, method, body } of requests) {
    expect(url.origin).toBe(new URL(baseURL!).origin);
    expect(url.search).toBe("");
    expect(assets.has(url.pathname)).toBe(true);
    expect(method).toBe("GET");
    expect(body).toBeNull();
  }
});
