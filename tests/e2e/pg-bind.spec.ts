import { readFile } from "node:fs/promises";
import { expect, test } from "@playwright/test";
import { parsePublicAssets } from "../../scripts/public-assets";
import { pgBindMessages } from "../../src/i18n/pg-bind";

for (const locale of ["en", "ja", "zh-CN", "zh-TW", "ko"] as const) {
  test(`PostgreSQL bind check in ${locale}`, async ({ page }) => {
    const messages = pgBindMessages[locale];
    expect((await page.goto(`./${locale}/tools/pg-bind/`))?.status()).toBe(200);
    await expect(page.locator("h1")).toHaveText(messages["tool.pg-bind.name"]);
    await expect(page.locator("#page-guide")).toContainText(messages["pgBind.scope"]);
    await page.getByTestId("pg-bind-sample").focus();
    await page.keyboard.press("Enter");
    await expect(page.getByTestId("pg-bind-order")).toHaveText("$3, $1, $3, $5");
    const rows = page.getByTestId("pg-bind-row");
    await expect(rows).toHaveCount(5);
    await expect(rows.nth(2)).toContainText(messages["pgBind.missing"]);
    await expect(rows.nth(3)).toContainText(messages["pgBind.unused"]);

    for (const theme of ["dark", "light"]) {
      await page.getByTestId("settings-button").click();
      await page.getByTestId(`theme-${theme}`).click();
      await page.getByTestId("settings-close").click();
      await expect(page.locator("html")).toHaveClass(theme === "dark" ? /\bdark\b/ : /^(?!.*\bdark\b)/);
      await page.evaluate(() => document.fonts.ready);
      expect(await page.evaluate(() => document.documentElement.scrollWidth <= document.documentElement.clientWidth + 1)).toBe(true);
    }
  });
}

test("clears stale output, keeps SQL only in memory, and requests only distribution assets", async ({ page, baseURL }) => {
  const assets = parsePublicAssets(await readFile("dist/public-assets.json", "utf8"));
  const requests: URL[] = [];
  const errors: string[] = [];
  page.on("request", request => requests.push(new URL(request.url())));
  page.on("pageerror", error => errors.push(error.message));
  await page.goto("./en/tools/pg-bind/");
  const editor = page.getByRole("textbox", { name: "PostgreSQL query" });
  const count = page.getByRole("textbox", { name: "Argument count" });
  const report = page.getByTestId("pg-bind-result");
  await count.fill("1");
  await editor.fill("SELECT $1, 'SYNTHETIC_PG_BIND_PRIVATE_415'");
  await expect(report).toContainText("Supplied");
  await editor.fill("SELECT $1, 'SYNTHETIC_PG_BIND_PRIVATE_415");
  await expect(report).toHaveCount(0);
  await expect(page.getByRole("alert")).toHaveText(pgBindMessages.en["pgBind.unclosed"]);
  await editor.fill("SELECT $2");
  await expect(report).toContainText("Missing");
  await count.fill("2");
  await expect(report).toContainText("Supplied");
  await editor.evaluate((field: HTMLTextAreaElement) => {
    field.select();
    const event = new Event("paste", { bubbles: true, cancelable: true });
    const text = "\r\n".repeat(4096) + " ";
    Object.defineProperty(event, "clipboardData", { value: { getData: () => text } });
    field.dispatchEvent(event);
  });
  await expect(page.getByRole("alert")).toHaveText(pgBindMessages.en["pgBind.size"]);
  await expect(report).toHaveCount(0);
  await expect(editor).toHaveValue("SELECT $2");
  await editor.fill("SELECT $1, 'SYNTHETIC_PG_BIND_PRIVATE_415'");
  expect(await page.evaluate(() => JSON.stringify([localStorage, sessionStorage]))).not.toContain("SYNTHETIC_PG_BIND_PRIVATE_415");
  await page.reload();
  await expect(editor).toHaveValue("");
  await expect(count).toHaveValue("");
  await expect(report).toHaveCount(0);
  for (const url of requests) {
    expect(url.origin).toBe(new URL(baseURL!).origin);
    expect(url.search).toBe("");
    expect(assets.has(url.pathname)).toBe(true);
  }
  expect(errors).toEqual([]);
});
