import { expect, test } from "@playwright/test";
import { LOCALES } from "../../src/lib/locales";
import { messages } from "../../src/i18n/messages";

for (const locales of [LOCALES.slice(0, 5), LOCALES.slice(5)]) {
  test("atlas bleed guide and edits for locales starting with " + locales[0], async ({ page }, info) => {
    await page.emulateMedia({ colorScheme: info.project.name.endsWith("-small") ? "dark" : "light" });
    for (const locale of locales) {
      expect((await page.goto("./" + locale + "/tools/atlas-bleed/"))?.status()).toBe(200);
      await expect(page.locator("h1")).toHaveText(messages[locale]["tool.atlas-bleed.name"]);
      await expect(page.locator("#page-guide")).toContainText(messages[locale]["atlas.example"]);
      await expect(page.getByTestId("atlas-required")).toHaveText("3 / 4 / 5 / 4 px");
      await expect(page.getByTestId("atlas-level-2").getByTestId("atlas-level-missing")).toHaveText("0 / 0 / 1 / 0");
      await page.locator("#atlas-x").fill("18");
      await expect(page.getByTestId("atlas-status")).toHaveText(messages[locale]["atlas.allCovered"]);
      expect(await page.evaluate(() => document.documentElement.scrollWidth <= document.documentElement.clientWidth + 1)).toBe(true);
    }
  });
}

test("search, keyboard, unsupported atlas edge and input privacy", async ({ page }) => {
  await page.goto("./en/");
  await page.locator(".global-search").fill("atlas bleed");
  await page.getByTestId("tool-card-atlas-bleed").click();
  await expect(page.getByTestId("atlas-result")).toBeVisible();
  const sent: string[] = [];
  page.on("request", r => sent.push(r.url() + " " + (r.postData() ?? "")));
  page.on("websocket", s => sent.push(s.url()));
  await page.locator("#atlas-bleed-input").focus();
  await page.keyboard.press("Tab");
  await expect(page.locator("#atlas-height")).toBeFocused();
  await page.locator("#atlas-left").fill("0");
  await page.locator("#atlas-x").fill("0");
  await expect(page.getByTestId("atlas-status")).toContainText(messages.en["atlas.outside"]);
  const marker = "123456789";
  await page.locator("#atlas-x").fill(marker);
  await expect(page.getByRole("alert")).toBeVisible();
  await expect(page.getByTestId("atlas-result")).toHaveCount(0);
  expect(await page.evaluate(() => JSON.stringify([location.href, localStorage, sessionStorage]))).not.toContain(marker);
  await page.reload();
  await expect(page.locator("#atlas-x")).toHaveValue("19");
  await expect(page.getByTestId("atlas-required")).toHaveText("3 / 4 / 5 / 4 px");
  expect(sent.join("\n")).not.toContain(marker);
});
