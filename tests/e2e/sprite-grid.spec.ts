import { expect, test } from "@playwright/test";
import { LOCALES } from "../../src/lib/locales";
import { messages } from "../../src/i18n/messages";

for (const locales of [LOCALES.slice(0, 5), LOCALES.slice(5)]) {
  test("sprite frame guide and edits for locales starting with " + locales[0], async ({ page }, info) => {
    await page.emulateMedia({ colorScheme: info.project.name.endsWith("-small") ? "dark" : "light" });
    for (const locale of locales) {
      expect((await page.goto("./" + locale + "/tools/sprite-grid/"))?.status()).toBe(200);
      await expect(page.locator("h1")).toHaveText(messages[locale]["tool.sprite-grid.name"]);
      await expect(page.locator("#page-guide")).toContainText(messages[locale]["sprite.example"]);
      await expect(page.getByTestId("sprite-rect")).toHaveText("19, 19, 16, 16");
      await page.locator("#sprite-index").fill("8");
      await expect(page.getByTestId("sprite-rect")).toHaveCount(0);
      await expect(page.getByText(messages[locale]["sprite.missing"], { exact: true })).toBeVisible();
      expect(await page.evaluate(() => document.documentElement.scrollWidth <= document.documentElement.clientWidth + 1)).toBe(true);
    }
  });
}

test("search, keyboard, input privacy and stale crop recovery", async ({ page }) => {
  await page.goto("./en/");
  await page.locator(".global-search").fill("sprite sheet");
  await page.getByTestId("tool-card-sprite-grid").click();
  await expect(page.getByTestId("sprite-rect")).toBeVisible();
  const sent: string[] = [];
  page.on("request", r => sent.push(r.url() + " " + (r.postData() ?? "")));
  page.on("websocket", s => sent.push(s.url()));
  await page.locator("#sprite-grid-input").focus();
  await page.keyboard.press("Tab");
  await expect(page.locator("#sprite-height")).toBeFocused();
  const marker = "4132789020";
  await page.locator("#sprite-index").fill(marker);
  await expect(page.getByTestId("sprite-rect")).toHaveCount(0);
  expect(await page.evaluate(() => JSON.stringify([location.href, localStorage, sessionStorage]))).not.toContain(marker);
  await page.locator("#sprite-grid-input").fill("bad");
  await expect(page.getByRole("alert")).toBeVisible();
  await page.reload();
  await expect(page.locator("#sprite-index")).toHaveValue("5");
  await expect(page.getByTestId("sprite-rect")).toHaveText("19, 19, 16, 16");
  expect(sent.join("\n")).not.toContain(marker);
});
