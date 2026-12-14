import { readFile } from "node:fs/promises";
import { expect, test } from "@playwright/test";
import { parsePublicAssets } from "../../scripts/public-assets";
import { cssSelectorMessages } from "../../src/i18n/css-selector";
import { CSS_SELECTOR_LIMITS as limits, CSS_SELECTOR_SAMPLE, CSS_SELECTOR_TARGET_CARD } from "../../src/lib/tools/css-selector-input";

const fragment = "#css-selector-input";
const selector = "#css-selector-expression";
const m = cssSelectorMessages.en;

for (const locale of ["en", "ja", "zh-CN", "zh-TW", "ko"] as const) {
  test(`selector sample, keyboard, and themes in ${locale}`, async ({ page }, testInfo) => {
    const messages = cssSelectorMessages[locale];
    const response = await page.goto(`./${locale}/tools/css-selector/`);
    expect(response?.status()).toBe(200);
    await expect(page.getByRole("heading", { level: 1 })).toHaveText(messages["tool.css-selector.name"]);
    await expect(page.locator("#page-guide")).toContainText(messages["cssSelector.scope"]);
    await expect(page.locator(fragment)).toHaveAccessibleName(messages["cssSelector.html"]);
    await expect(page.locator(selector)).toHaveAccessibleName(messages["cssSelector.selector"]);
    await page.getByTestId("css-selector-sample").focus();
    await page.keyboard.press("Enter");
    await expect(page.getByTestId("css-selector-count")).toHaveText(messages["cssSelector.one"]);
    await expect(page.getByTestId("css-selector-match").locator("th")).toHaveText("article[1] › span[2]");
    await expect(page.getByTestId("css-selector-match").locator("td")).toHaveText("$12");

    for (const theme of ["dark", "light"] as const) {
      await page.getByTestId("settings-button").click();
      await page.getByTestId(`theme-${theme}`).click();
      await page.getByTestId("settings-close").click();
      await expect(page.locator("html")).toHaveClass(theme === "dark" ? /\bdark\b/ : /^(?!.*\bdark\b)/);
      await page.evaluate(() => document.fonts.ready);
      expect(await page.evaluate(() => document.documentElement.scrollWidth <= document.documentElement.clientWidth + 1)).toBe(true);
      if ((testInfo.project.name === "chromium-desktop" && locale === "en" && theme === "light") ||
          (testInfo.project.name === "chromium-small" && locale === "ja" && theme === "dark")) {
        await testInfo.attach(`css-selector-${locale}-${theme}`, {
          body: await page.screenshot({ fullPage: true }), contentType: "image/png",
        });
      }
    }
    await page.getByTestId("css-selector-clear").focus();
    await page.keyboard.press("Enter");
    await expect(page.locator(fragment)).toHaveValue("");
    await expect(page.locator(selector)).toHaveValue("");
    await expect(page.getByTestId("css-selector-count")).toHaveCount(0);
  });
}

test("opens from home and distinguishes a targeted match from a fallback price", async ({ page }) => {
  await page.addInitScript(() => {
    Object.defineProperty(navigator, "clipboard", { value: {
      writeText: async (text: string) => { Reflect.set(window, "cssSelectorCopied", text); },
    } });
  });
  await page.goto("./en/");
  await page.getByTestId("tool-card-css-selector").click();
  await expect(page).toHaveURL(/\/en\/tools\/css-selector\/$/);
  await page.getByTestId("css-selector-sample").click();
  const rows = page.getByTestId("css-selector-match");
  const count = page.getByTestId("css-selector-count");
  const html = page.locator(fragment);
  const expression = page.locator(selector);
  await expect(count).toHaveText(m["cssSelector.one"]);
  await expect(rows.locator("td")).toHaveText("$12");
  await page.getByRole("button", { name: "Copy", exact: true }).click();
  const copied = await page.evaluate(() => Reflect.get(window, "cssSelectorCopied"));
  expect(JSON.parse(copied)).toEqual({
    count: 1, omitted: 0, rows: [{ path: "article[1] › span[2]", text: "$12", shortened: false }],
  });

  await html.fill(CSS_SELECTOR_SAMPLE.html.replace(CSS_SELECTOR_TARGET_CARD, ""));
  await expect(count).toHaveText(m["cssSelector.zero"]);
  await expect(rows).toHaveCount(0);
  await html.fill(CSS_SELECTOR_SAMPLE.html);
  await expression.fill(".price");
  await expect(count).toHaveText("Multiple matches (2)");
  await expect(rows.locator("td")).toHaveText(["$12", "$24"]);
  await expression.fill("article:has(>");
  await expect(page.getByTestId("css-selector-error")).toHaveText(m["cssSelector.syntax"]);
  await expect(count).toHaveCount(0);
  await expression.fill(".price");
  await expect(count).toHaveText("Multiple matches (2)");

  await html.fill("<table><tr><td>$24</td></tr></table>");
  await expression.fill("table > tbody > tr > td");
  await expect(rows.locator("th")).toHaveText("table[1] › tbody[1] › tr[1] › td[1]");
});

test("clears stale output on rejected inputs, marks previews, and cancels deferred analysis", async ({ page }) => {
  await page.goto("./en/tools/css-selector/");
  await page.clock.install({ time: new Date("2026-12-10T00:00:00Z") });
  await page.clock.pauseAt(new Date("2026-12-10T00:01:00Z"));
  await page.getByTestId("css-selector-sample").click();
  const html = page.locator(fragment);
  const expression = page.locator(selector);
  const count = page.getByTestId("css-selector-count");
  const status = page.getByTestId("apply-control");
  const apply = page.getByTestId("apply-now");
  await expect(count).toHaveText(m["cssSelector.one"]);

  const prevented = await html.evaluate((editor, limit) => {
    const event = new Event("paste", { bubbles: true, cancelable: true });
    Object.defineProperty(event, "clipboardData", { value: { getData: () => " ".repeat(limit + 1) } });
    editor.dispatchEvent(event);
    return event.defaultPrevented;
  }, limits.htmlBytes);
  expect(prevented).toBe(true);
  await expect(html).toHaveValue(CSS_SELECTOR_SAMPLE.html);
  await expect(page.getByRole("alert")).toBeVisible();
  await expect(count).toHaveCount(0);

  await expression.fill("*");
  await html.fill("<b>Tea</b>".repeat(limits.rows + 1));
  await expect(count).toHaveText(`Multiple matches (${limits.rows + 1})`);
  await expect(page.getByTestId("css-selector-match")).toHaveCount(limits.rows);
  await expect(page.getByTestId("css-selector-omitted")).toContainText("omitting 1");
  await html.fill("<b>" + "x".repeat(limits.textCharacters + 1) + "</b>");
  await expect(page.getByTestId("css-selector-shortened")).toHaveText(m["cssSelector.shortened"]);

  await html.fill("<b></b>".repeat(limits.elements + 1));
  await expect(page.getByTestId("css-selector-error")).toContainText("at most 250 elements");
  await expect(count).toHaveCount(0);
  await html.fill("<b>Tea</b>");
  await expect(count).toHaveText(m["cssSelector.one"]);
  await expression.fill("#" + "茶".repeat(171));
  await expect(page.getByTestId("css-selector-error")).toContainText("size limit");
  await expect(count).toHaveCount(0);
  await expression.fill(CSS_SELECTOR_SAMPLE.selector);
  const padded = "<!--" + " ".repeat(limits.instantCharacters + 1) + "-->" + CSS_SELECTOR_SAMPLE.html;
  await html.fill(padded);
  await expect(status).toHaveAttribute("data-status", "pending");
  await expect(apply).toContainText("0.8s");
  await page.clock.fastForward(799);
  await expect(count).toHaveCount(0);
  await page.getByTestId("css-selector-cancel").click();
  await page.clock.fastForward(800);
  await expect(status).toHaveAttribute("data-status", "cancelled");
  await expect(count).toHaveCount(0);
  await page.getByTestId("auto-apply-toggle").uncheck();
  await html.fill(padded.replace(CSS_SELECTOR_TARGET_CARD, ""));
  await expect(status).toHaveAttribute("data-status", "manual");
  await apply.focus();
  await page.keyboard.press("Enter");
  await expect(count).toHaveText(m["cssSelector.zero"]);
  await page.getByTestId("auto-apply-toggle").check();
  await html.fill(padded);
  await page.clock.fastForward(800);
  await expect(count).toHaveText(m["cssSelector.one"]);
});

test("terminates a running worker and applies the next fragment", async ({ page }) => {
  await page.addInitScript(() => {
    const post = Worker.prototype.postMessage;
    const terminate = Worker.prototype.terminate;
    const held = new WeakSet<Worker>();
    let captured = false;
    Worker.prototype.postMessage = function (...args: unknown[]) {
      if ((args[0] as { kind?: string } | undefined)?.kind === "css-selector" && !captured) {
        captured = true;
        held.add(this);
        document.documentElement.dataset.selectorWorker = "running";
        return;
      }
      Reflect.apply(post, this, args);
    };
    Worker.prototype.terminate = function () {
      terminate.call(this);
      if (held.has(this)) document.documentElement.dataset.selectorWorker = "terminated";
    };
  });
  await page.goto("./en/tools/css-selector/");
  const padded = "<!--" + " ".repeat(limits.instantCharacters + 1) + "-->" + CSS_SELECTOR_SAMPLE.html;
  const status = page.getByTestId("apply-control");
  const apply = page.getByTestId("apply-now");
  const count = page.getByTestId("css-selector-count");
  await page.locator(selector).fill(CSS_SELECTOR_SAMPLE.selector);
  await page.locator(fragment).fill(padded);
  await apply.click();
  await expect(page.locator("html")).toHaveAttribute("data-selector-worker", "running");
  await expect(status).toHaveAttribute("data-status", "running");
  await status.getByRole("button", { name: "Cancel" }).click();
  await expect(page.locator("html")).toHaveAttribute("data-selector-worker", "terminated");
  await expect(status).toHaveAttribute("data-status", "cancelled");
  await expect(count).toHaveCount(0);
  await page.locator(fragment).fill(padded.replace(CSS_SELECTOR_TARGET_CARD, ""));
  await apply.click();
  await expect(count).toHaveText(m["cssSelector.zero"]);
});

test("keeps resource references inactive and input out of storage and requests", async ({ page, context, baseURL }) => {
  const marker = "SYNTH_CSS_SELECTOR_7391";
  const allowed = parsePublicAssets(await readFile("dist/public-assets.json", "utf8"));
  await context.route(url => url.pathname.includes(marker), route => route.abort());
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
  await page.addInitScript(() => {
    const violations: string[] = [];
    Object.defineProperty(window, "cssSelectorCspViolations", { value: violations });
    document.addEventListener("securitypolicyviolation", event => violations.push(event.blockedURI));
  });
  await page.goto("./en/tools/css-selector/");
  const html = page.locator(fragment);
  const prefix = `/army-knife/${marker}`;
  const inert = `<div id="${marker}">
    <script>console.log("${marker}")</script><script src="${prefix}.js"></script>
    <link rel="stylesheet" href="${prefix}.css">
    <style>@import url("https://assets.example.test/${marker}.css");</style>
    <img src="${prefix}.png" onerror="console.log('${marker}')">
    <iframe src="${prefix}.html"></iframe>
    <svg><image href="https://assets.example.test/${marker}.svg"/></svg>
    <p>&lt;img src="${prefix}.png"&gt;</p>
  </div>`;
  await page.locator(selector).fill(`#${marker} p`);
  await html.fill(inert);
  const rows = page.getByTestId("css-selector-match");
  await expect(rows.locator("td")).toHaveText(`<img src="${prefix}.png">`);
  await page.locator(selector).fill(`#${marker} img[onerror]`);
  await expect(rows.locator("th")).toHaveText("div[1] › img[5]");
  await page.locator(selector).fill(`#${marker} p`);
  await html.fill("<!--" + " ".repeat(limits.instantCharacters + 1) + "-->" + inert);
  await page.getByTestId("apply-now").click();
  await expect(rows.locator("td")).toHaveText(`<img src="${prefix}.png">`);
  await expect(page.locator(`[id="${marker}"], img[src*="${marker}"], iframe[src*="${marker}"], link[href*="${marker}"]`)).toHaveCount(0);
  await page.evaluate(() => new Promise(resolve => requestAnimationFrame(() => requestAnimationFrame(resolve))));
  expect(await page.evaluate(() => Reflect.get(window, "cssSelectorCspViolations"))).toEqual([]);
  const storage = await page.evaluate(async () => ({
    local: { ...localStorage }, session: { ...sessionStorage }, url: location.href, cookie: document.cookie,
    databases: await indexedDB.databases(), caches: await caches.keys(),
  }));
  expect(Object.keys(storage.local).filter(key => key !== "army-knife:preferences:v1")).toEqual([]);
  expect(storage.session).toEqual({});
  expect(storage.databases).toEqual([]);
  expect(storage.caches).toEqual([]);
  expect(JSON.stringify(storage)).not.toContain(marker);

  await page.reload();
  await expect(html).toHaveValue("");
  await expect(page.locator(selector)).toHaveValue("");
  await expect(rows).toHaveCount(0);
  await page.getByTestId("css-selector-sample").click();
  await page.locator(".back-link").click();
  await page.getByTestId("tool-card-css-selector").click();
  await expect(html).toHaveValue("");
  await expect(rows).toHaveCount(0);

  for (const request of requests) {
    const url = new URL(request.url);
    expect(url.origin).toBe(new URL(baseURL!).origin);
    expect(url.search).toBe("");
    expect(allowed.has(url.pathname), url.pathname).toBe(true);
    expect(request.method).toBe("GET");
    expect(request.body).toBeNull();
  }
  expect(JSON.stringify(requests)).not.toContain(marker);
  expect(errors).toEqual([]);
});
