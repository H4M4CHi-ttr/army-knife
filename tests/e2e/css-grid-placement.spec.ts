import { readFile } from "node:fs/promises";
import { expect, test } from "@playwright/test";
import { parsePublicAssets } from "../../scripts/public-assets";
import { cssGridPlacementMessages } from "../../src/i18n/css-grid-placement";

for (const locale of ["en", "ja", "zh-CN", "zh-TW", "ko"] as const) {
  test(`Grid placement sample, keyboard and themes in ${locale}`, async ({ page }, testInfo) => {
    const m = cssGridPlacementMessages[locale];
    const response = await page.goto(`./${locale}/tools/css-grid-placement/`);
    expect(response?.status()).toBe(200);
    await expect(page.getByRole("heading", { level: 1 })).toHaveText(m["tool.css-grid-placement.name"]);
    await expect(page.locator("#page-guide")).toContainText(m["cssGrid.limits"]);
    const sample = page.getByTestId("css-grid-placement-sample");
    const row = page.getByLabel("grid-row", { exact: true });
    const result = page.getByTestId("css-grid-placement-result");
    const diagram = page.getByRole("region", { name: m["cssGrid.preview"] });
    await sample.focus();
    await page.keyboard.press("Enter");
    await expect(row).toHaveValue("-6 / span 3");
    await expect(page.getByTestId("css-grid-placement-rowsAxis")).toContainText("-6 → 2 · -3");
    await expect(page.getByTestId("css-grid-placement-columnsAxis")).toContainText("2 · -3 → 6");
    await expect(diagram.locator(".column-line.boundary")).toHaveText(["1 · -4", "4 · -1"]);
    await expect(diagram.locator(".row-line.boundary")).toHaveText(["1 · -4", "4 · -1"]);
    await row.focus();
    await page.keyboard.press("ControlOrMeta+a");
    await page.keyboard.insertText("-1");
    await expect(page.getByTestId("css-grid-placement-rowsAxis")).toContainText("4 · -1 → 5");
    await sample.click();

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
        await testInfo.attach(`css-grid-placement-${locale}-${theme}`, {
          body: await page.screenshot({ fullPage: true }),
          contentType: "image/png",
        });
      }
    }

    await row.fill("1 / 25");
    await page.getByLabel("grid-column", { exact: true }).fill("1 / 25");
    await diagram.focus();
    await expect(diagram).toBeFocused();
    expect(await diagram.evaluate(element => element.scrollWidth > element.clientWidth)).toBe(true);
    expect(await diagram.evaluate(element => element.scrollHeight > element.clientHeight)).toBe(true);
    expect(await page.evaluate(() => document.documentElement.scrollWidth <= document.documentElement.clientWidth + 1)).toBe(true);
    await page.keyboard.press("ArrowRight");
    await expect.poll(() => diagram.evaluate(element => element.scrollLeft)).toBeGreaterThan(0);
    const clear = page.getByTestId("css-grid-placement-clear");
    await clear.focus();
    await page.keyboard.press("Enter");
    await expect(row).toHaveValue("");
    await expect(result).toHaveCount(0);
  });
}

test("matches native Grid geometry for numeric shorthand edge cases", async ({ page }) => {
  await page.goto("./en/tools/css-grid-placement/");
  await page.getByTestId("css-grid-placement-sample").click();
  const geometry = await page.evaluateHandle(() => {
    const grid = document.createElement("div");
    const item = document.createElement("div");
    Object.assign(grid.style, {
      display: "inline-grid", position: "absolute", width: "max-content",
      gridTemplate: "repeat(3, 10px) / repeat(3, 10px)",
      gridAutoRows: "10px", gridAutoColumns: "10px", direction: "ltr", writingMode: "horizontal-tb",
      visibility: "hidden", gap: "0", margin: "0", border: "0", padding: "0",
    });
    grid.append(item);
    document.body.append(grid);
    return { grid, item };
  });
  for (const [row, column] of [
    ["-6 / span 3", "2 / 6"],
    ["6 / -6", "span 2 / 1"],
    ["-1 / 4", "+2"],
    ["-7 / -6", "6 / 7"],
    ["1 / -1", "3 span / 5"],
    ["2 / 2", "-4 / 1"],
  ]) {
    await page.locator("#css-grid-placement-row").fill(row);
    await page.locator("#css-grid-placement-column").fill(column);
    const native = await geometry.evaluate(({ grid, item }, [row, column]) => {
      item.style.gridRow = row;
      item.style.gridColumn = column;
      const bounds = grid.getBoundingClientRect();
      const cell = item.getBoundingClientRect();
      return [bounds.width, bounds.height, cell.x - bounds.x, cell.y - bounds.y, cell.width, cell.height]
        .map(value => value / 10);
    }, [row, column]);
    // Wait for Vue to render both edits, then measure all preview boxes
    // together. Firefox can report fractional DOMRects, so compare in
    // track units to three decimal places.
    await expect(async () => {
      const preview = await page.evaluate(() => {
        const tracks = document.querySelector('[data-testid="css-grid-placement-tracks"]');
        const item = tracks?.querySelector('[data-testid="css-grid-placement-item"]');
        const explicit = tracks?.querySelector('[data-testid="css-grid-placement-explicit"]');
        if (!tracks || !item || !explicit) return [];
        const bounds = tracks.getBoundingClientRect();
        const cell = item.getBoundingClientRect();
        const trackWidth = explicit.getBoundingClientRect().width / 3;
        return [bounds.width, bounds.height, cell.x - bounds.x, cell.y - bounds.y, cell.width, cell.height]
          .map(value => value / trackWidth);
      });
      expect(preview).toHaveLength(native.length);
      for (const [index, value] of native.entries()) {
        expect(preview[index], `grid-row: ${row}, grid-column: ${column}, geometry index: ${index}`).toBeCloseTo(value, 3);
      }
    }).toPass({ timeout: 5000 });
  }
});

test("invalid edits remove the preview and inputs stay out of requests and storage", async ({ page, context, baseURL }) => {
  const allowed = parsePublicAssets(await readFile("dist/public-assets.json", "utf8"));
  const marker = "SYNTH_GRID_SECRET_7284";
  const privateData = /SYNTH_GRID_SECRET_7284|0000013/;
  const requests: { url: string; method: string; headers: Record<string, string>; body: string | null }[] = [];
  const errors: string[] = [];
  context.on("request", request => requests.push({
    url: request.url(), method: request.method(), headers: request.headers(), body: request.postData(),
  }));
  page.on("pageerror", error => errors.push(error.message));
  page.on("websocket", socket => errors.push(socket.url()));
  page.on("console", message => {
    if (message.type() === "error" || privateData.test(message.text())) errors.push(message.text());
  });

  await page.goto("./en/tools/css-grid-placement/");
  const row = page.getByLabel("grid-row", { exact: true });
  const result = page.getByTestId("css-grid-placement-result");
  await page.getByTestId("css-grid-placement-sample").click();
  await row.fill("2 / 0000013");
  await expect(result).toBeVisible();
  await row.fill("1 / 26");
  await expect(row).toHaveAttribute("aria-invalid", "true");
  await expect(page.getByRole("alert")).toHaveText(cssGridPlacementMessages.en["cssGrid.tracks"]);
  await expect(result).toHaveCount(0);
  await row.fill("2 / 0000013");
  await expect(result).toBeVisible();
  await row.fill(marker);
  await expect(page.getByRole("alert")).toHaveText(cssGridPlacementMessages.en["cssGrid.syntax"]);
  await expect(result).toHaveCount(0);
  await row.fill(marker.repeat(3));
  await expect(row).toHaveValue("");
  await expect(page.getByRole("alert")).toHaveText(cssGridPlacementMessages.en["cssGrid.length"]);

  const storage = await page.evaluate(async () => ({
    preferences: { ...localStorage }, session: { ...sessionStorage }, url: location.href, cookie: document.cookie,
    databases: await indexedDB.databases(), caches: await caches.keys(),
  }));
  expect(Object.keys(storage.preferences).filter(key => key !== "army-knife:preferences:v1")).toEqual([]);
  expect(storage.session).toEqual({});
  expect(storage.databases).toEqual([]);
  expect(storage.caches).toEqual([]);
  expect(JSON.stringify(storage)).not.toMatch(privateData);
  await page.getByTestId("css-grid-placement-sample").click();
  await row.fill("2 / 0000013");
  await page.reload();
  await expect(row).toHaveValue("");
  await page.getByTestId("css-grid-placement-sample").click();
  await page.locator(".back-link").click();
  await page.getByTestId("tool-card-css-grid-placement").click();
  await expect(row).toHaveValue("");
  await expect(result).toHaveCount(0);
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
