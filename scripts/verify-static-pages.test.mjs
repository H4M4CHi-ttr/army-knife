import assert from "node:assert/strict";
import test from "node:test";
import { mkdirSync, mkdtempSync, readFileSync, writeFileSync, rmSync } from "node:fs";
import { tmpdir } from "node:os";
import { join } from "node:path";
import { writeStaticPages, pages, BASE_PATH } from "./static-pages.ts";
import { verifyStaticPages } from "./verify-static-pages.mjs";

async function fixture(run) {
  const root = mkdtempSync(join(tmpdir(), "army-knife-pages-"));
  try {
    mkdirSync(root, { recursive: true });
    writeFileSync(
      join(root, "index.html"),
      '<!doctype html><html lang="ja"><head><meta name="description" content="original" /><title>original</title></head><body><div id="app"></div></body></html>',
    );
    writeStaticPages(root);
    await run(root);
  } finally {
    rmSync(root, { recursive: true, force: true });
  }
}
const pageFile = (root) => join(root, pages[1].path.slice(BASE_PATH.length), "index.html");
test("all catalog/language documents and their reciprocal links verify", () =>
  fixture(async (root) => {
    const result = await verifyStaticPages(root);
    assert.equal(result.ok, true, result.errors.join("\n"));
    assert.equal(result.pages, pages.length);
  }));
test("missing document cannot pass via sitemap or a hash route", () =>
  fixture(async (root) => {
    rmSync(pageFile(root));
    const result = await verifyStaticPages(root);
    assert.equal(result.ok, false);
    assert.match(result.errors.join("\n"), /real file|ENOENT/);
  }));
test("wrong canonical and nonreciprocal language URL are rejected", () =>
  fixture(async (root) => {
    const file = pageFile(root);
    writeFileSync(
      file,
      readFileSync(file, "utf8")
        .replace('rel="canonical"', 'rel="missing-canonical"')
        .replace('hreflang="ko"', 'hreflang="unknown"'),
    );
    const errors = (await verifyStaticPages(root)).errors.join("\n");
    assert.match(errors, /canonical.*real document URL/);
    assert.match(errors, /hreflang ko/);
  }));
test("missing sitemap URL and mount-only explanation are rejected", () =>
  fixture(async (root) => {
    const sitemap = join(root, "sitemap.xml");
    writeFileSync(sitemap, readFileSync(sitemap, "utf8").replace(/<url>[\s\S]*?<\/url>/, ""));
    const file = pageFile(root);
    writeFileSync(
      file,
      readFileSync(file, "utf8")
        .replace('<div id="app"></div>', '<div id="app">')
        .replace("</article>", "</article></div>"),
    );
    const result = await verifyStaticPages(root);
    assert.match(result.errors.join("\n"), /Sitemap/);
    assert.match(result.errors.join("\n"), /survive Vue mounting/);
  }));
test("duplicate <loc> within the same sitemap <url> is rejected", () =>
  fixture(async (root) => {
    const sitemap = join(root, "sitemap.xml");
    writeFileSync(
      sitemap,
      readFileSync(sitemap, "utf8").replace(/<loc>([^<]+)<\/loc>/, "<loc>$1</loc><loc>$1</loc>"),
    );
    const result = await verifyStaticPages(root);
    assert.equal(result.ok, false);
    assert.match(result.errors.join("\n"), /exactly one <loc>/);
    assert.match(result.errors.join("\n"), /canonical URL exactly once/);
  }));
