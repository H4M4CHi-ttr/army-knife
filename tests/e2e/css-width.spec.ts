import { readFile } from "node:fs/promises";
import { expect, test, type Page } from "@playwright/test";
import { parsePublicAssets } from "../../scripts/public-assets";
import { LOCALES } from "../../src/lib/locales";
import { messages } from "../../src/i18n/messages";

async function checkGeometry(page: Page) {
  // Compare with actual layout in the browser, independently of the calculator.
  for (const sizing of ["content-box", "border-box"]) {
    const actual = await page.evaluate(boxSizing => {
      const value = (key: string) => (document.getElementById("css-width-" + key) as HTMLInputElement).value;
      const box = document.createElement("div");
      const child = document.createElement("div");
      const max = value("max-width");
      Object.assign(box.style, {
        position: "fixed", visibility: "hidden", boxSizing,
        width: value("input") + "px", minWidth: value("min-width") + "px",
        maxWidth: max === "none" ? "none" : max + "px",
        padding: value("padding") + "px", border: value("border-width") + "px solid",
      });
      box.append(child);
      document.body.append(box);
      const total = box.getBoundingClientRect().width;
      const content = child.getBoundingClientRect().width;
      box.remove();
      return { total, content };
    }, sizing);
    await expect(page.getByTestId(sizing + "-total")).toHaveText(actual.total + " px");
    await expect(page.getByTestId(sizing + "-content")).toHaveText(actual.content + " px");
  }
}

for (const group of [LOCALES.slice(0, 5), LOCALES.slice(5)]) {
  test("CSS width constraints, keyboard and layout from " + group[0], async ({ page }, info) => {
    const small = info.project.name.endsWith("-small");
    await page.emulateMedia({ colorScheme: small ? "dark" : "light" });
    for (const locale of group) {
      const m = messages[locale];
      expect((await page.goto("./" + locale + "/tools/css-width/"))?.status()).toBe(200);
      await expect(page.locator("h1")).toHaveText(m["tool.css-width.name"]);
      await expect(page.locator("#page-guide")).toContainText(m["widthCalc.example"]);
      await expect(page.getByTestId("width-conflict")).toHaveText(m["widthCalc.conflict"]);
      await expect(page.getByTestId("content-box-total")).toHaveText("356 px");
      await expect(page.getByTestId("border-box-total")).toHaveText("320 px");
      await expect(page.locator("html")).toHaveClass(small ? /\bdark\b/ : /^(?!.*\bdark\b)/);
      await page.evaluate(() => document.fonts.ready);
      expect(await page.evaluate(() => document.documentElement.scrollWidth <= document.documentElement.clientWidth + 1)).toBe(true);
      if (info.project.name.startsWith("chromium") && locale === (small ? "ja" : "en")) {
        await page.evaluate(() => window.scrollTo({ top: 0, behavior: "instant" }));
        await info.attach("width-" + locale, { body: await page.screenshot({ fullPage: true }), contentType: "image/png" });
      }
      await page.locator("#css-width-min-width").fill("0");
      await expect(page.getByTestId("width-rule")).toHaveText("max-width → 280 px");
      await page.getByTestId("width-reset").press("Enter");
      await expect(page.getByTestId("width-rule")).toHaveText("min-width → 320 px");
    }
  });
}

test("width search, native geometry, invalid edits and privacy", async ({ page, baseURL }) => {
  const assets = parsePublicAssets(await readFile("dist/public-assets.json", "utf8"));
  const requests: { url: URL; method: string; body: string | null }[] = [];
  const errors: string[] = [];
  page.on("request", request => requests.push({ url: new URL(request.url()), method: request.method(), body: request.postData() }));
  page.on("websocket", socket => errors.push(socket.url()));
  page.on("pageerror", error => errors.push(error.message));
  await page.goto("./en/");
  await page.locator(".global-search").fill("min-width");
  await page.getByTestId("tool-card-css-width").click();
  await expect(page).toHaveURL(/\/en\/tools\/css-width\/$/);
  const input = page.locator("#css-width-input");
  const result = page.getByTestId("width-result");
  await checkGeometry(page);
  for (const values of [
    ["0", "0", "0", "0", "0"], ["24", "0", "none", "10", "2"],
    ["80", "0", "12", "16", "2"], ["10", "40", "100", "2", "4"],
    ["9999", "9999", "none", "9999", "9999"],
  ]) {
    for (const [i, field] of ["input", "min-width", "max-width", "padding", "border-width"].entries()) {
      await page.locator("#css-width-" + field).fill(values[i]);
    }
    await checkGeometry(page);
  }
  await expect(page.getByTestId("width-floor")).toBeVisible();
  await input.fill("none");
  await expect(result).toHaveCount(0);
  await page.getByTestId("width-reset").click();
  const marker = "8721";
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
    await checkGeometry(page);
  }
  expect(await page.evaluate(() => JSON.stringify([location.href, localStorage, sessionStorage]))).not.toContain(marker);
  await page.reload();
  await expect(input).toHaveValue("400");
  await checkGeometry(page);
  expect(errors).toEqual([]);
  for (const { url, method, body } of requests) {
    expect(url.origin).toBe(new URL(baseURL!).origin);
    expect(url.search).toBe("");
    expect(assets.has(url.pathname)).toBe(true);
    expect(method).toBe("GET");
    expect(body).toBeNull();
  }
});
