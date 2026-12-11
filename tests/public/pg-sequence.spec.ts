import { expect, test } from "@playwright/test";
import { parsePublicAssets } from "../../scripts/public-assets";
import { pgSequenceMessages } from "../../src/i18n/pg-sequence";

test("the published sequence headroom tool recomputes an edited snapshot", async ({ page, request, baseURL }) => {
  const manifest = await request.get(new URL("public-assets.json", baseURL!).href, { maxRedirects: 0 });
  expect(manifest.status()).toBe(200);
  const allowed = parsePublicAssets(await manifest.text(), process.env.ARMY_KNIFE_DEPLOYED_SHA ?? process.env.GITHUB_SHA);
  const requests: URL[] = [];
  page.on("request", request => requests.push(new URL(request.url())));
  const messages = pgSequenceMessages.ja;
  expect((await page.goto("./ja/"))?.status()).toBe(200);
  await page.getByTestId("tool-card-pg-sequence").click();
  await expect(page.getByRole("heading", { level: 1 })).toHaveText(messages["tool.pg-sequence.name"]);
  await expect(page).toHaveURL(/\/ja\/tools\/pg-sequence\/$/);
  await page.getByTestId("pg-sequence-sample").focus();
  await page.keyboard.press("Enter");
  const counts = page.getByTestId("pg-sequence-remaining");
  await expect(counts).toHaveText(["0", "2"]);
  const input = page.getByRole("textbox", { name: messages["pgSequence.input"] });
  await input.fill((await input.inputValue()).replace("9223372036854775802", "9223372036854775806"));
  await expect(counts).toHaveText(["0", "0"]);
  for (const url of requests) {
    expect(url.origin).toBe(new URL(baseURL!).origin);
    expect(url.search).toBe("");
    expect(allowed.has(url.pathname)).toBe(true);
  }
});
