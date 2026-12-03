import { readFile } from "node:fs/promises";
import { expect, test } from "@playwright/test";
import { parsePublicAssets } from "../../scripts/public-assets";
import { svgViewBoxMessages } from "../../src/i18n/svg-viewbox";

for (const locale of ["en", "ja", "zh-CN", "zh-TW", "ko"] as const) {
  test(`viewBox sample, keyboard and both themes in ${locale}`, async ({ page }, testInfo) => {
    const m = svgViewBoxMessages[locale];
    const response = await page.goto(`./${locale}/tools/svg-viewbox/`);
    expect(response?.status()).toBe(200);
    await expect(page.getByRole("heading", { level: 1 })).toHaveText(m["tool.svg-viewbox.name"]);
    await expect(page.locator("#page-guide")).toContainText(m["svgViewBox.precision"]);
    const sample = page.getByTestId("svg-viewbox-sample");
    const matrix = page.getByTestId("svg-viewbox-matrix");
    const mode = page.getByLabel(m["svgViewBox.mode"]);
    await sample.focus();
    await page.keyboard.press("Enter");
    await expect(matrix).toHaveText("matrix(1.2 0 0 1.2 60 0)");
    await mode.focus();
    await page.keyboard.press("ArrowDown");
    await expect(mode).toHaveValue("slice");
    await expect(matrix).toHaveText("matrix(2.4 0 0 2.4 0 -60)");
    const shapes = page.getByRole("img", { name: m["svgViewBox.preview"] }).locator("rect");
    await expect(shapes).toHaveCount(4);
    const visible = Number(await shapes.nth(2).getAttribute("height"));
    const fitted = Number(await shapes.nth(0).getAttribute("height"));
    expect(visible).toBeGreaterThan(0);
    expect(fitted).toBeCloseTo(2 * visible);

    for (const theme of ["dark", "light"] as const) {
      await page.getByTestId("settings-button").click();
      await page.getByTestId(`theme-${theme}`).click();
      await page.getByTestId("settings-close").click();
      await expect(page.locator("html")).toHaveClass(theme === "dark" ? /\bdark\b/ : /^(?!.*\bdark\b)/);
      await page.evaluate(() => document.fonts.ready);
      expect(await page.evaluate(() => document.documentElement.scrollWidth <= document.documentElement.clientWidth + 1)).toBe(true);
      const desktop = testInfo.project.name === "chromium-desktop" && locale === "en" && theme === "light";
      const small = testInfo.project.name === "chromium-small" && locale === "ja" && theme === "dark";
      if (desktop || small) {
        if (desktop) await mode.selectOption("meet");
        await testInfo.attach(`svg-viewbox-${locale}-${theme}`, {
          body: await page.screenshot({ fullPage: true }),
          contentType: "image/png",
        });
      }
    }

    const clear = page.getByTestId("svg-viewbox-clear");
    await clear.focus();
    await page.keyboard.press("Enter");
    await expect(page.getByRole("textbox", { name: m["svgViewBox.boxWidth"], exact: true })).toHaveValue("");
    await expect(matrix).toHaveCount(0);
  });
}

test("matches native SVG matrices for an offset viewBox", async ({ page }) => {
  await page.goto("./en/tools/svg-viewbox/");
  await page.getByTestId("svg-viewbox-sample").click();
  await page.locator("#svg-viewbox-minX").fill("-12.25");
  await page.locator("#svg-viewbox-minY").fill("4.5");
  const matrix = page.getByTestId("svg-viewbox-matrix");
  for (const [alignment, mode] of [["xMaxYMin", "meet"], ["xMinYMax", "slice"], ["none", "slice"]] as const) {
    await page.locator("#svg-viewbox-align").selectOption(alignment);
    if (alignment !== "none") await page.locator("#svg-viewbox-mode").selectOption(mode);
    else await expect(page.locator("#svg-viewbox-mode")).toBeDisabled();
    const native = await page.evaluate((aspectRatio) => {
      const ns = "http://www.w3.org/2000/svg";
      const svg = document.createElementNS(ns, "svg");
      svg.setAttribute("width", "240");
      svg.setAttribute("height", "120");
      svg.setAttribute("viewBox", "-12.25 4.5 100 100");
      svg.setAttribute("preserveAspectRatio", aspectRatio);
      const rect = document.createElementNS(ns, "rect");
      rect.setAttribute("width", "100");
      rect.setAttribute("height", "100");
      svg.append(rect);
      document.body.append(svg);
      const transform = rect.getCTM()!;
      svg.remove();
      return [transform.a, transform.b, transform.c, transform.d, transform.e, transform.f];
    }, `${alignment} ${mode}`);
    const rendered = (await matrix.innerText()).slice(7, -1).split(" ").map(Number);
    expect(rendered).toHaveLength(6);
    for (const [index, value] of native.entries()) expect(rendered[index]).toBeCloseTo(value, 4);
  }
});

test("rejects invalid values and keeps edits out of requests and storage", async ({ page, context, baseURL }) => {
  const allowed = parsePublicAssets(await readFile("dist/public-assets.json", "utf8"));
  const marker = "SYNTH_VIEWBOX_SECRET_7391";
  const requests: { url: string; method: string; headers: Record<string, string>; body: string | null }[] = [];
  const errors: string[] = [];
  context.on("request", request => requests.push({
    url: request.url(), method: request.method(), headers: request.headers(), body: request.postData(),
  }));
  page.on("pageerror", error => errors.push(error.message));
  page.on("console", message => {
    if (message.type() === "error" || message.text().includes(marker)) errors.push(message.text());
  });
  page.on("websocket", socket => errors.push(socket.url()));
  await page.goto("./en/tools/svg-viewbox/");
  const width = page.locator("#svg-viewbox-boxWidth");
  const matrix = page.getByTestId("svg-viewbox-matrix");
  await width.fill("1".repeat(25));
  await expect(width).toHaveValue("");
  await expect(width).toHaveAttribute("aria-invalid", "true");
  await page.getByTestId("svg-viewbox-clear").click();
  await expect(width).toHaveAttribute("aria-invalid", "false");
  await page.getByTestId("svg-viewbox-sample").click();
  await width.fill("491.427");
  await expect(matrix).toBeVisible();
  await width.fill("0");
  await expect(matrix).toHaveCount(0);
  await expect(width).toHaveAttribute("aria-invalid", "true");
  await width.fill("491.427");
  await expect(matrix).toBeVisible();
  await width.fill(marker);
  await expect(matrix).toHaveCount(0);
  await expect(page.getByRole("alert")).not.toContainText(marker);

  const storage = await page.evaluate(async () => ({
    preferences: { ...localStorage }, session: { ...sessionStorage }, url: location.href, cookie: document.cookie,
    databases: await indexedDB.databases(), caches: await caches.keys(),
  }));
  const privateData = /SYNTH_VIEWBOX_SECRET_7391|491\.427/;
  expect(Object.keys(storage.preferences).filter(key => key !== "army-knife:preferences:v1")).toEqual([]);
  expect(storage.session).toEqual({});
  expect(storage.databases).toEqual([]);
  expect(storage.caches).toEqual([]);
  expect(JSON.stringify(storage)).not.toMatch(privateData);
  await page.reload();
  await expect(width).toHaveValue("");
  await page.getByTestId("svg-viewbox-sample").click();
  await expect(matrix).toBeVisible();
  await page.locator(".back-link").click();
  await page.getByTestId("tool-card-svg-viewbox").click();
  await expect(width).toHaveValue("");
  await expect(matrix).toHaveCount(0);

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
