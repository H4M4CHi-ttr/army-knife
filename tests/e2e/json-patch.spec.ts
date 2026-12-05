import { readFile } from "node:fs/promises";
import { expect, test as base, type Route } from "@playwright/test";
import { parsePublicAssets } from "../../scripts/public-assets";
import { jsonPatchMessages } from "../../src/i18n/json-patch";
import { JSON_PATCH_EXAMPLE_RESULT, JSON_PATCH_TARGET_SAMPLE } from "../../src/lib/tools/json-patch-sample";

const marker = "PRIVATE_PATCH_6902";
const failingTarget = JSON_PATCH_TARGET_SAMPLE.replace('"a","b"', '"b","a"');
const route = "./en/tools/json-patch/";
const test = base.extend<{ audit: void }>({
  audit: [async ({ context, page, baseURL }, use) => {
    const assets = parsePublicAssets(await readFile("dist/public-assets.json", "utf8"));
    const requests: { url: string; method: string; headers: Record<string, string>; body: string | null }[] = [];
    const errors: string[] = [];
    context.on("request", request => requests.push({
      url: request.url(), method: request.method(), headers: request.headers(), body: request.postData(),
    }));
    page.on("pageerror", error => errors.push(error.message));
    page.on("websocket", socket => errors.push(socket.url()));
    page.on("console", message => {
      if (message.type() === "error" || message.text().includes(marker)) errors.push(message.text());
    });
    await use();

    for (const request of requests) {
      const url = new URL(request.url);
      expect(url.origin).toBe(new URL(baseURL!).origin);
      expect(url.search).toBe("");
      expect(assets.has(url.pathname)).toBe(true);
      expect(request.method).toBe("GET");
      expect(request.body).toBeNull();
    }
    expect(JSON.stringify(requests)).not.toContain(marker);
    expect(errors).toEqual([]);
  }, { auto: true }],
});

for (const locale of ["en", "ja", "zh-CN", "zh-TW", "ko"] as const) {
  test(`JSON Patch sample, failure, keyboard and themes in ${locale}`, async ({ page }, testInfo) => {
    const m = jsonPatchMessages[locale];
    const response = await page.goto(`./${locale}/tools/json-patch/`);
    expect(response?.status()).toBe(200);
    await expect(page.locator("h1")).toHaveText(m["tool.json-patch.name"]);
    await expect(page.locator("#page-guide")).toContainText(m["jsonPatch.limits"]);
    const sample = page.getByTestId("json-patch-sample");
    const target = page.getByLabel(m["jsonPatch.target"], { exact: true });
    const json = page.getByTestId("json-patch-json");
    const result = page.getByTestId("json-patch-result");

    await expect(result).toHaveCount(0);
    await sample.focus();
    await page.keyboard.press("Enter");
    await expect(json).toHaveText(JSON_PATCH_EXAMPLE_RESULT);
    await expect(page.getByTestId("json-patch-row")).toHaveCount(4);
    await json.focus();
    await expect(json).toBeFocused();

    for (const theme of ["light", "dark"] as const) {
      await page.getByTestId("settings-button").click();
      await page.getByTestId(`theme-${theme}`).click();
      await page.getByTestId("settings-close").click();
      await expect(page.locator("html")).toHaveClass(theme === "dark" ? /\bdark\b/ : /^(?!.*\bdark\b)/);
      await page.evaluate(() => document.fonts.ready);
      expect(await page.evaluate(() => document.documentElement.scrollWidth <= document.documentElement.clientWidth + 1)).toBe(true);
      if ((locale === "en" && theme === "light" && testInfo.project.name === "chromium-desktop") ||
        (locale === "ja" && theme === "dark" && testInfo.project.name === "chromium-small")) {
        await testInfo.attach(`json-patch-${locale}-${theme}`, {
          body: await page.screenshot({ fullPage: true }),
          contentType: "image/png",
        });
      }
    }

    await target.fill(failingTarget);
    await expect(page.getByTestId("json-patch-failure")).toContainText(m["jsonPatch.failure"].replace("{index}", "2"));
    await expect(page.getByTestId("json-patch-failure")).toContainText(m["errors.JSON_PATCH_TEST"]);
    await expect(page.getByTestId("json-patch-failure")).toContainText('"/items/0"');
    await expect(page.getByTestId("json-patch-row")).toHaveCount(1);
    await expect(result.locator(".output-actions")).toHaveCount(0);
    await expect(json).toHaveCount(0);
    const clear = page.getByTestId("json-patch-clear");
    await clear.focus();
    await page.keyboard.press("Enter");
    await expect(target).toHaveValue("");
    await expect(result).toHaveCount(0);
  });
}

test("exports complete inert JSON after a real worker run and clears private input on exit", async ({ page }) => {
  await page.goto(route);
  const target = page.locator("#json-patch-target");
  const patch = page.locator("#json-patch-patch");
  const result = page.getByTestId("json-patch-result");
  const text = `<img src="https://example.invalid/${marker}"><script>${marker}</script>`;
  await page.getByTestId("json-patch-sample").click();
  await target.fill(JSON.stringify({ note: text }).padEnd(2048));
  await expect(result).toHaveCount(0);
  await expect(page.getByTestId("apply-control")).toHaveAttribute("data-status", "pending");
  await page.getByTestId("json-patch-cancel").click();
  await expect(page.getByTestId("apply-control")).toHaveAttribute("data-status", "cancelled");
  await patch.fill(JSON.stringify([{ op: "copy", from: "/note", path: "/archive" }]));
  const worker = page.waitForEvent("worker");
  await page.getByTestId("apply-now").click();
  expect((await worker).url()).toMatch(/\/assets\/inspectors\.worker-/);
  const json = JSON.stringify({ note: text, archive: text });
  await expect(page.getByTestId("json-patch-json")).toHaveText(json);
  await expect(result.locator("img, script")).toHaveCount(0);

  const pending = page.waitForEvent("download");
  await result.getByRole("button", { name: "Download", exact: true }).click();
  const download = await pending;
  expect(download.suggestedFilename()).toBe("army-knife-patched.json");
  const chunks: Buffer[] = [];
  for await (const chunk of (await download.createReadStream())!) chunks.push(chunk);
  expect(Buffer.concat(chunks).toString("utf8")).toBe(json);

  const storage = await page.evaluate(async () => ({
    preferences: { ...localStorage }, session: { ...sessionStorage }, url: location.href, cookie: document.cookie,
    databases: await indexedDB.databases(), caches: await caches.keys(),
  }));
  expect(Object.keys(storage.preferences).filter(key => key !== "army-knife:preferences:v1")).toEqual([]);
  expect(storage.session).toEqual({});
  expect(storage.databases).toEqual([]);
  expect(storage.caches).toEqual([]);
  expect(JSON.stringify(storage)).not.toContain(marker);
  await page.reload();
  await expect(target).toHaveValue("");
  await expect(patch).toHaveValue("");
  await expect(result).toHaveCount(0);
  await page.getByTestId("json-patch-sample").click();
  await page.locator(".back-link").click();
  await page.getByTestId("tool-card-json-patch").click();
  await expect(target).toHaveValue("");
  await expect(patch).toHaveValue("");
  await expect(result).toHaveCount(0);
});

test("defers at the exact 800 ms boundary and cancels a running worker", async ({ page, context }) => {
  await page.goto(route);
  await page.clock.install();
  const target = page.locator("#json-patch-target");
  const patch = page.locator("#json-patch-patch");
  const control = page.getByTestId("apply-control");
  const json = page.getByTestId("json-patch-json");
  await target.fill("{}".padEnd(2046));
  await patch.fill("[]");
  await expect(control).toHaveAttribute("data-mode", "instant");
  await expect(json).toHaveText("{}");

  await page.clock.pauseAt(new Date(Date.now() + 2000));
  const workerModule = /\/assets\/inspectors\.worker-[^/]+\.js$/;
  let held: Route | undefined;
  const hold = (route: Route) => { held = route; };
  await context.route(workerModule, hold);
  try {
    await target.fill("{}".padEnd(2047));
    await expect(control).toHaveAttribute("data-status", "pending");
    await expect(json).toHaveCount(0);
    await page.clock.runFor(799);
    await expect(control).toHaveAttribute("data-status", "pending");
    await page.clock.runFor(1);
    await expect(control).toHaveAttribute("data-status", "running");
    await expect.poll(() => held?.request().url()).toMatch(workerModule);
    await control.getByRole("button", { name: "Cancel" }).click();
    await expect(control).toHaveAttribute("data-status", "cancelled");
    await expect(json).toHaveCount(0);
  } finally {
    await context.unroute(workerModule, hold);
    await held?.continue().catch(() => {});
  }
  await page.getByTestId("apply-now").click();
  await expect(json).toHaveText("{}");
});
