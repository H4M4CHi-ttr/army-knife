import { readFile } from "node:fs/promises";
import { expect, test } from "@playwright/test";
import { parsePublicAssets } from "../../scripts/public-assets";
import { svgPathMessages } from "../../src/i18n/svg-path";
import { svgPathInputLimit } from "../../src/lib/tools/svg-path";

for (const locale of ["en", "ja", "zh-CN", "zh-TW", "ko"] as const) {
  test(`path sample, keyboard, and themes in ${locale}`, async ({ page }, testInfo) => {
    const m = svgPathMessages[locale];
    const response = await page.goto(`./${locale}/tools/svg-path/`);
    expect(response?.status()).toBe(200);
    await expect(page.getByRole("heading", { level: 1 })).toHaveText(m["tool.svg-path.name"]);
    await expect(page.locator("#page-guide")).toContainText(m["svgPath.precision"]);
    await page.getByTestId("svg-path-sample").focus();
    await page.keyboard.press("Enter");
    await expect(page.getByTestId("svg-path-row")).toHaveCount(7);
    await expect(page.getByTestId("svg-path-row").last().locator("td").last()).toHaveText("15, 80");
    await expect(page.getByRole("img", { name: m["svgPath.preview"] })).toBeVisible();

    for (const theme of ["dark", "light"] as const) {
      await page.getByTestId("settings-button").click();
      await page.getByTestId(`theme-${theme}`).click();
      await page.getByTestId("settings-close").click();
      await expect(page.locator("html")).toHaveClass(theme === "dark" ? /\bdark\b/ : /^(?!.*\bdark\b)/);
      await page.evaluate(() => document.fonts.ready);
      expect(await page.evaluate(() => document.documentElement.scrollWidth <= document.documentElement.clientWidth + 1)).toBe(true);
      if ((testInfo.project.name === "chromium-desktop" && locale === "en" && theme === "light") ||
          (testInfo.project.name === "chromium-small" && locale === "ja" && theme === "dark")) {
        await testInfo.attach(`svg-path-${locale}-${theme}`, {
          body: await page.screenshot({ fullPage: true }), contentType: "image/png",
        });
      }
    }
    await page.getByTestId("svg-path-clear").focus();
    await page.keyboard.press("Enter");
    await expect(page.getByRole("textbox", { name: m["svgPath.input"] })).toHaveValue("");
    await expect(page.getByTestId("svg-path-row")).toHaveCount(0);
  });
}

test("matches native curve geometry and handles lines and zero-length paths", async ({ page }) => {
  await page.goto("./en/tools/svg-path/");
  const input = page.locator("#svg-path-input");
  const bounds = page.getByTestId("svg-path-bounds").locator("dd");
  const preview = page.getByRole("img", { name: "Path preview" });
  const sample = "m1e1 5 q10 40 40 0 t40 0 a20 30 35 0110 40";
  await input.fill(sample);
  await expect(page.getByTestId("svg-path-row").last().locator("td").last()).toHaveText("100, 45");
  await expect(bounds).toHaveCount(4);
  const native = await page.evaluate((data) => {
    const ns = "http://www.w3.org/2000/svg";
    const svg = document.createElementNS(ns, "svg");
    const path = document.createElementNS(ns, "path");
    path.setAttribute("d", data);
    svg.append(path);
    document.body.append(svg);
    const { x, y, width, height } = path.getBBox();
    svg.remove();
    return [x, y, width, height];
  }, sample);
  const rendered = (await bounds.allTextContents()).map(Number);
  for (const [index, expected] of native.entries()) expect(rendered[index]).toBeCloseTo(expected, 3);
  await input.fill("M5 15 A0 2 0 0 1 35 15");
  await expect(bounds).toHaveText(["5", "15", "30", "0"]);
  await expect(preview).toHaveAttribute("viewBox", "2 12 36 6");
  await input.fill("M5 8 V20");
  await expect(bounds).toHaveText(["5", "8", "0", "12"]);
  for (const data of ["M20 30", "M0 0 L0 0 M20 20 L20 20", "M0 0 A5 5 0 0 1 0 0"]) {
    await input.fill(data);
    await expect(page.getByTestId("svg-path-no-preview")).toBeVisible();
    await expect(preview).toHaveCount(0);
    await expect(bounds).toHaveCount(0);
  }
  await input.fill("M2 3 Q9 9 2 3");
  await expect(preview).toBeVisible();
});

test("invalidates results on malformed and oversized edits and keeps inputs in memory", async ({ page, context, baseURL }) => {
  const allowed = parsePublicAssets(await readFile("dist/public-assets.json", "utf8"));
  const marker = "SYNTH_SVG_PATH_7391";
  const sample = "M 491.427 5 L 501.327 60";
  const requests: { url: string; method: string; headers: Record<string, string>; body: string | null }[] = [];
  const errors: string[] = [];
  context.on("request", request => requests.push({
    url: request.url(), method: request.method(), headers: request.headers(), body: request.postData(),
  }));
  page.on("pageerror", error => errors.push(error.message));
  page.on("websocket", socket => errors.push(socket.url()));
  page.on("console", message => {
    if (message.type() === "error" || message.text().includes(marker) || message.text().includes("491.427")) errors.push(message.text());
  });

  await page.goto("./en/tools/svg-path/");
  const input = page.locator("#svg-path-input");
  const rows = page.getByTestId("svg-path-row");
  await input.fill(sample);
  await expect(rows).toHaveCount(2);
  const prevented = await input.evaluate((editor, limit) => {
    const event = new Event("paste", { bubbles: true, cancelable: true });
    Object.defineProperty(event, "clipboardData", {
      value: { getData: (type: string) => type === "text/plain" ? " ".repeat(limit + 1) : "" },
    });
    editor.dispatchEvent(event);
    return event.defaultPrevented;
  }, svgPathInputLimit);
  expect(prevented).toBe(true);
  await expect(input).toHaveValue(sample);
  await expect(input).toHaveAttribute("aria-invalid", "true");
  await expect(rows).toHaveCount(0);
  await input.fill("M0 0" + " 1 2".repeat(256));
  await expect(page.getByRole("alert")).toContainText("More than 256 command groups");
  await expect(rows).toHaveCount(0);
  await input.fill(sample + " ");
  await expect(rows).toHaveCount(2);
  await input.fill(`<svg xmlns="http://www.w3.org/2000/svg" onload="console.error('${marker}')"><image href="https://example.invalid/${marker}"/></svg>`);
  await expect(page.getByRole("alert")).toContainText("Invalid path syntax");
  await expect(page.getByRole("alert")).not.toContainText(marker);
  await expect(page.getByTestId("svg-path-preview")).toHaveCount(0);
  await expect(rows).toHaveCount(0);

  const privateData = /SYNTH_SVG_PATH_7391|491\.427/;
  const storage = await page.evaluate(async () => ({
    preferences: { ...localStorage }, session: { ...sessionStorage }, url: location.href, cookie: document.cookie,
    databases: await indexedDB.databases(), caches: await caches.keys(),
  }));
  expect(Object.keys(storage.preferences).filter(key => key !== "army-knife:preferences:v1")).toEqual([]);
  expect(storage.session).toEqual({});
  expect(storage.databases).toEqual([]);
  expect(storage.caches).toEqual([]);
  expect(JSON.stringify(storage)).not.toMatch(privateData);

  await page.reload();
  await expect(input).toHaveValue("");
  await input.fill(sample);
  await expect(rows).toHaveCount(2);
  await page.locator(".back-link").click();
  await page.getByTestId("tool-card-svg-path").click();
  await expect(input).toHaveValue("");
  await expect(rows).toHaveCount(0);

  for (const request of requests) {
    const url = new URL(request.url);
    expect(url.origin).toBe(new URL(baseURL!).origin);
    expect(url.search).toBe("");
    expect(allowed.has(url.pathname)).toBe(true);
    expect(request.method).toBe("GET");
    expect(request.body).toBeNull();
  }
  expect(JSON.stringify(requests)).not.toMatch(privateData);
  expect(errors).toEqual([]);
});
