import { readFile } from "node:fs/promises";
import { expect, test } from "@playwright/test";
import { parsePublicAssets } from "../../scripts/public-assets";
import { pgNumericMessages } from "../../src/i18n/pg-numeric";

test("rounding, overflow and recovery in all five languages", async ({ page }, info) => {
  const small = info.project.name.endsWith("-small");
  await page.emulateMedia({ colorScheme: small ? "dark" : "light" });
  for (const locale of ["en", "ja", "zh-CN", "zh-TW", "ko"] as const) {
    const m = pgNumericMessages[locale];
    expect((await page.goto("./" + locale + "/tools/pg-numeric/"))?.status()).toBe(200);
    await expect(page.locator("h1")).toHaveText(m["tool.pg-numeric.name"]);
    await expect(page.locator("#page-guide")).toContainText(m["pgNumeric.example"]);
    const input = page.getByRole("textbox", { name: m["pgNumeric.value"] });
    const precision = page.getByRole("textbox", { name: m["pgNumeric.precision"] });
    const scale = page.getByRole("textbox", { name: m["pgNumeric.scale"] });
    const result = page.getByTestId("pg-numeric-result");
    await page.getByTestId("pg-numeric-sample").press("Enter");
    await expect(result).toContainText(m["pgNumeric.overflow"]);
    await expect(result.getByRole("button")).toHaveCount(0);
    await expect(page.getByTestId("pg-numeric-output")).toHaveText("1000.00");
    await expect(page.getByTestId("pg-numeric-min")).toHaveText("6");
    await expect(page.locator("html")).toHaveClass(small ? /\bdark\b/ : /^(?!.*\bdark\b)/);
    await page.evaluate(() => document.fonts.ready);
    expect(await page.evaluate(() => document.documentElement.scrollWidth <= document.documentElement.clientWidth + 1)).toBe(true);
    if ((locale === "en" && !small) || (locale === "ja" && small)) {
      await info.attach("pg-numeric-" + locale, { body: await page.screenshot({ fullPage: true }), contentType: "image/png" });
    }
    await precision.fill("6");
    await expect(result).toContainText(m["pgNumeric.rounded"]);
    await expect(result.getByRole("button")).toBeVisible();
    await scale.fill("1001");
    await expect(scale).toHaveAttribute("aria-invalid", "true");
    await expect(page.getByRole("alert")).toHaveText(m["pgNumeric.scaleError"]);
    await expect(result).toHaveCount(0);
    await scale.fill("-3");
    await input.fill("-98500");
    await expect(page.getByTestId("pg-numeric-output")).toHaveText("-99000");
    await page.getByTestId("pg-numeric-clear").press("Space");
    await expect(input).toHaveValue("");
    await expect(result).toHaveCount(0);
  }
});

test("local search, bounded decimal input, explicit copy and no value persistence", async ({ page, baseURL }) => {
  const assets = parsePublicAssets(await readFile("dist/public-assets.json", "utf8"));
  const requests: { url: URL; method: string; body: string | null }[] = [];
  const errors: string[] = [];
  page.on("request", request => requests.push({ url: new URL(request.url()), method: request.method(), body: request.postData() }));
  page.on("websocket", socket => errors.push(socket.url()));
  page.on("pageerror", error => errors.push(error.message));
  await page.goto("./en/");
  await page.locator(".global-search").fill("numeric scale");
  await page.getByTestId("tool-card-pg-numeric").click();
  await expect(page).toHaveURL(/\/en\/tools\/pg-numeric\/$/);
  await page.evaluate(() => {
    Object.defineProperty(navigator, "clipboard", { value: {
      writeText: async (value: string) => { document.documentElement.dataset.copied = value; },
    } });
  });
  const input = page.locator("#pg-numeric-input");
  const precision = page.locator("#pg-numeric-precision");
  const scale = page.locator("#pg-numeric-scale");
  const result = page.getByTestId("pg-numeric-result");
  const output = page.getByTestId("pg-numeric-output");
  await precision.fill("0");
  await expect(page.getByRole("alert")).toContainText("precision");
  await precision.fill("1000");
  await scale.fill("1000");
  await input.fill("9".repeat(2048));
  await expect(page.getByTestId("pg-numeric-min")).toHaveText(pgNumericMessages.en["pgNumeric.impossible"]);
  expect(await page.evaluate(() => document.documentElement.scrollWidth <= document.documentElement.clientWidth + 1)).toBe(true);
  await page.getByTestId("pg-numeric-clear").click();
  await input.fill("-0.005");
  await expect(output).toHaveText("-0.01");
  for (const invalid of ["12\n34", "9".repeat(2049)]) {
    await input.evaluate((field, text) => {
      const paste = new Event("paste", { bubbles: true, cancelable: true });
      Object.defineProperty(paste, "clipboardData", { value: { getData: () => text } });
      field.dispatchEvent(paste);
    }, invalid);
    await expect(input).toHaveValue("");
    await expect(page.getByRole("alert")).toBeVisible();
    await expect(result).toHaveCount(0);
    await input.fill("1.2300");
    await expect(output).toHaveText("1.23");
    await expect(result).toContainText(pgNumericMessages.en["pgNumeric.same"]);
  }
  await expect(page.locator("html")).not.toHaveAttribute("data-copied");
  await result.getByRole("button", { name: "Copy" }).click();
  await expect(page.locator("html")).toHaveAttribute("data-copied", "1.23");
  const marker = "9007199254740993.015";
  await precision.fill("18");
  await input.fill(marker);
  await expect(output).toHaveText("9007199254740993.02");
  expect(await page.evaluate(() => JSON.stringify([location.href, localStorage, sessionStorage]))).not.toContain(marker);
  await page.reload();
  await expect(input).toHaveValue("");
  await expect(precision).toHaveValue("5");
  expect(errors).toEqual([]);
  for (const { url, method, body } of requests) {
    expect(url.origin).toBe(new URL(baseURL!).origin);
    expect(url.search).toBe("");
    expect(assets.has(url.pathname)).toBe(true);
    expect(method).toBe("GET");
    expect(body).toBeNull();
  }
});
