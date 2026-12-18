import { readFile } from "node:fs/promises";
import { expect, test } from "@playwright/test";
import { parsePublicAssets } from "../../scripts/public-assets";
import { dnsSerialMessages } from "../../src/i18n/dns-serial";

test("SOA serial comparison in all five languages", async ({ page }, info) => {
  const small = info.project.name.endsWith("-small");
  await page.emulateMedia({ colorScheme: small ? "dark" : "light" });
  for (const locale of ["en", "ja", "zh-CN", "zh-TW", "ko"] as const) {
    const m = dnsSerialMessages[locale];
    expect((await page.goto("./" + locale + "/tools/dns-serial/"))?.status()).toBe(200);
    await expect(page.locator("h1")).toHaveText(m["tool.dns-serial.name"]);
    await expect(page.locator("#page-guide")).toContainText(m["dnsSerial.example"]);
    const input = page.getByRole("textbox", { name: m["dnsSerial.current"] });
    const candidate = page.getByRole("textbox", { name: m["dnsSerial.candidate"] });
    const result = page.getByTestId("dns-serial-result");
    await page.getByTestId("dns-serial-sample").press("Enter");
    await expect(result).toContainText(m["dnsSerial.newer"]);
    await expect(page.getByTestId("dns-serial-distance")).toHaveText("3");
    await expect(result).toContainText("0 – 2147483645");
    await expect(page.locator("html")).toHaveClass(small ? /\bdark\b/ : /^(?!.*\bdark\b)/);
    await page.evaluate(() => document.fonts.ready);
    expect(await page.evaluate(() => document.documentElement.scrollWidth <= document.documentElement.clientWidth + 1)).toBe(true);
    if (info.project.name.startsWith("chromium") && locale === (small ? "ja" : "en")) {
      await info.attach("serial-" + locale, { body: await page.screenshot({ fullPage: true }), contentType: "image/png" });
    }
    await candidate.fill("2147483646");
    await expect(result).toContainText(m["dnsSerial.undefined"]);
    await input.fill("4294967296");
    await expect(page.getByRole("alert")).toContainText(m["dnsSerial.current"]);
    await expect(result).toHaveCount(0);
    await candidate.fill("-2");
    await expect(page.locator('input[aria-invalid="true"]')).toHaveCount(2);
    await candidate.fill("2147483646");
    await input.fill("2147483647");
    await expect(result).toContainText(m["dnsSerial.older"]);
    await page.getByTestId("dns-serial-clear").click();
    await expect(result).toHaveCount(0);
  }
});

test("SOA search, paste rejection and privacy", async ({ page, baseURL }) => {
  const assets = parsePublicAssets(await readFile("dist/public-assets.json", "utf8"));
  const requests: { url: URL; method: string; body: string | null }[] = [];
  const errors: string[] = [];
  page.on("request", request => requests.push({ url: new URL(request.url()), method: request.method(), body: request.postData() }));
  page.on("websocket", socket => errors.push(socket.url()));
  page.on("pageerror", error => errors.push(error.message));
  await page.goto("./en/");
  await page.locator(".global-search").fill("soa");
  await page.getByTestId("tool-card-dns-serial").click();
  await expect(page).toHaveURL(/\/en\/tools\/dns-serial\/$/);
  const input = page.locator("#dns-serial-input");
  const result = page.getByTestId("dns-serial-result");
  const marker = "3245678901";
  await page.locator("#dns-serial-candidate").fill(marker);
  await input.fill(marker);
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
    await expect(result).toContainText(dnsSerialMessages.en["dnsSerial.same"]);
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
