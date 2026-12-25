import { readFile } from "node:fs/promises";
import { expect, test } from "@playwright/test";
import { parsePublicAssets } from "../../scripts/public-assets";
import { LOCALES } from "../../src/lib/locales";
import { messages } from "../../src/i18n/messages";

for (const group of [LOCALES.slice(0, 5), LOCALES.slice(5)]) {
  test("CPU affinity, keyboard and layout from " + group[0], async ({ page }, info) => {
    const small = info.project.name.endsWith("-small");
    await page.emulateMedia({ colorScheme: small ? "dark" : "light" });
    for (const locale of group) {
      const m = messages[locale];
      expect((await page.goto("./" + locale + "/tools/cpu-affinity/"))?.status()).toBe(200);
      await expect(page.locator("h1")).toHaveText(m["tool.cpu-affinity.name"]);
      await expect(page.locator("#page-guide")).toContainText(m["affinity.example"]);
      await expect(page.getByTestId("affinity-result")).toContainText(m["affinity.rule"]);
      await expect(page.getByTestId("affinity-hex").locator("code")).toHaveText("0xd0f");
      await expect(page.locator("html")).toHaveClass(small ? /\bdark\b/ : /^(?!.*\bdark\b)/);
      await page.evaluate(() => document.fonts.ready);
      expect(await page.evaluate(() => document.documentElement.scrollWidth <= document.documentElement.clientWidth + 1)).toBe(true);
      if (info.project.name.startsWith("chromium") && locale === (small ? "ja" : "en")) {
        await page.evaluate(() => window.scrollTo({ top: 0, behavior: "instant" }));
        await info.attach("taskset-" + locale, { body: await page.screenshot({ fullPage: true }), contentType: "image/png" });
      }
      await page.locator("#cpu-affinity-input").press("Tab");
      const swap = page.getByTestId("affinity-swap");
      await expect(swap).toBeFocused();
      await swap.press("Enter");
      await expect(page.locator("#cpu-affinity-input")).toHaveValue("0xd0f");
      await swap.press("Enter");
      await expect(page.locator("#cpu-affinity-input")).toHaveValue("0-3,8,10-11");
    }
  });
}

test("CPU affinity search, invalid edits and privacy", async ({ page, baseURL }) => {
  const assets = parsePublicAssets(await readFile("dist/public-assets.json", "utf8"));
  const requests: { url: URL; method: string; body: string | null }[] = [];
  const errors: string[] = [];
  page.on("request", request => requests.push({ url: new URL(request.url()), method: request.method(), body: request.postData() }));
  page.on("websocket", socket => errors.push(socket.url()));
  page.on("pageerror", error => errors.push(error.message));
  await page.goto("./en/");
  await page.locator(".global-search").fill("taskset");
  await page.getByTestId("tool-card-cpu-affinity").click();
  await expect(page).toHaveURL(/\/en\/tools\/cpu-affinity\/$/);
  const input = page.locator("#cpu-affinity-input");
  const result = page.getByTestId("affinity-result");
  await page.evaluate(() => {
    Object.defineProperty(navigator, "clipboard", { value: {
      writeText: async (value: string) => { Object.assign(window, { copiedMask: value }); },
    } });
  });
  const marker = "0x8000000000000001";
  for (const invalid of ["4-2", "1\n", "0x0", "256", "0".repeat(1025)]) {
    await input.fill(invalid);
    await expect(input).toHaveValue(invalid.length > 1024 ? "" : invalid);
    await expect(page.getByRole("alert")).toBeVisible();
    await expect(result).toHaveCount(0);
    await input.fill(marker);
    await expect(page.getByTestId("affinity-list").locator("code")).toHaveText("0,63");
  }
  for (const [key, value] of [["list", "0,63"], ["hex", marker]]) {
    const copy = page.getByTestId("affinity-" + key).getByRole("button");
    await copy.press("Enter");
    await expect(copy).toHaveText(messages.en["actions.copied"]);
    expect(await page.evaluate(() => (window as Window & { copiedMask?: string }).copiedMask)).toBe(value);
  }
  const longMask = "0x" + "b6d".repeat(21) + "b";
  await input.fill(longMask);
  await page.getByTestId("affinity-swap").press("Enter");
  await expect(page.getByTestId("affinity-hex").locator("code")).toHaveText(longMask);
  expect((await input.inputValue()).length).toBe(609);
  expect(await page.evaluate(() => document.documentElement.scrollWidth <= document.documentElement.clientWidth + 1)).toBe(true);
  await page.getByTestId("affinity-swap").press("Enter");
  await expect(input).toHaveValue(longMask);
  await input.fill(marker);
  expect(await page.evaluate(() => JSON.stringify([location.href, localStorage, sessionStorage]))).not.toContain(marker);
  await page.reload();
  await expect(input).toHaveValue("0-3,8,10-11");
  await expect(page.getByTestId("affinity-hex").locator("code")).toHaveText("0xd0f");
  expect(errors).toEqual([]);
  for (const { url, method, body } of requests) {
    expect(url.origin).toBe(new URL(baseURL!).origin);
    expect(url.search).toBe("");
    expect(assets.has(url.pathname)).toBe(true);
    expect(method).toBe("GET");
    expect(body).toBeNull();
  }
});
