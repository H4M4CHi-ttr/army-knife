import { expect, test } from "@playwright/test";
import { parsePublicAssets } from "../../scripts/public-assets";
import { dnsSerialMessages } from "../../src/i18n/dns-serial";

test("published SOA comparison checks wraparound and undefined order", async ({ page, request, baseURL }) => {
  const manifest = await request.get(new URL("public-assets.json", baseURL!).href, { maxRedirects: 0 });
  expect(manifest.status()).toBe(200);
  const allowed = parsePublicAssets(await manifest.text(), process.env.ARMY_KNIFE_DEPLOYED_SHA ?? process.env.GITHUB_SHA);
  const requests: URL[] = [];
  page.on("request", request => requests.push(new URL(request.url())));
  expect((await page.goto("./ja/"))?.status()).toBe(200);
  await page.getByTestId("tool-card-dns-serial").click();
  await expect(page.locator("h1")).toHaveText(dnsSerialMessages.ja["tool.dns-serial.name"]);
  await expect(page).toHaveURL(/\/ja\/tools\/dns-serial\/$/);
  await page.getByTestId("dns-serial-sample").press("Enter");
  const result = page.getByTestId("dns-serial-result");
  await expect(result).toContainText(dnsSerialMessages.ja["dnsSerial.newer"]);
  await page.locator("#dns-serial-candidate").fill("2147483646");
  await expect(result).toContainText(dnsSerialMessages.ja["dnsSerial.undefined"]);
  await page.locator("#dns-serial-input").fill("4294967296");
  await expect(page.getByRole("alert")).toBeVisible();
  await expect(result).toHaveCount(0);
  for (const url of requests) {
    expect(url.origin).toBe(new URL(baseURL!).origin);
    expect(url.search).toBe("");
    expect(allowed.has(url.pathname)).toBe(true);
  }
});
