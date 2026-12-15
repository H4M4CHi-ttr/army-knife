import assert from "node:assert/strict";
import { existsSync, mkdirSync, mkdtempSync, readFileSync, rmSync, writeFileSync } from "node:fs";
import { tmpdir } from "node:os";
import { join } from "node:path";
import { test } from "node:test";
import { selectShardReports } from "./select-shard-reports.mjs";

function withTempWorkspace(run) {
  const root = mkdtempSync(join(tmpdir(), "army-knife-shards-"));
  try {
    run(root);
  } finally {
    rmSync(root, { recursive: true, force: true });
  }
}

function writeArtifact(baseDir, artifactName, filename, content) {
  const dir = join(baseDir, artifactName);
  mkdirSync(dir, { recursive: true });
  writeFileSync(join(dir, filename), content, "utf8");
}

test("selects latest attempt per shard across partial re-runs and ignores stale test-results", () => {
  withTempWorkspace((root) => {
    const blobs = join(root, "blobs");
    const results = join(root, "results");
    const outBlobs = join(root, "out-blobs");
    const outResults = join(root, "out-results");

    // Attempt 1: chromium passed, firefox failed (wrote stale trace)
    writeArtifact(blobs, "public-blob-100-d1-chromium-a1", "public-chromium.zip", "chromium-a1");
    writeArtifact(blobs, "public-blob-100-d1-firefox-a1", "public-firefox.zip", "firefox-a1-fail");
    writeArtifact(results, "public-results-100-d1-firefox-a1", "stale-trace.zip", "old-failure");

    // Attempt 2: only firefox re-ran and passed
    writeArtifact(blobs, "public-blob-100-d1-firefox-a2", "public-firefox.zip", "firefox-a2-pass");
    writeArtifact(results, "public-results-100-d1-firefox-a2", "fresh-shot.png", "new-pass");

    // Attempt 10 verifies numeric comparison (10 > 2, not lexicographical)
    writeArtifact(blobs, "public-blob-100-d1-firefox-a10", "public-firefox.zip", "firefox-a10-pass");

    const summary = selectShardReports({
      blobSource: blobs,
      resultsSource: results,
      blobDest: outBlobs,
      resultsDest: outResults,
      blobPrefix: "public-blob-100-d1-",
      resultsPrefix: "public-results-100-d1-",
      expectedShards: ["chromium", "firefox"],
      maxAttempt: 10,
      requireComplete: true,
    });

    assert.equal(summary.hasReport, true);
    assert.deepEqual(summary.missing, []);
    assert.deepEqual(
      summary.selected.map(({ shardKey, attempt }) => ({ shardKey, attempt })),
      [
        { shardKey: "chromium", attempt: 1 },
        { shardKey: "firefox", attempt: 10 },
      ],
    );
    assert.equal(readFileSync(join(outBlobs, "chromium.zip"), "utf8"), "chromium-a1");
    assert.equal(readFileSync(join(outBlobs, "firefox.zip"), "utf8"), "firefox-a10-pass");
    assert.equal(existsSync(join(outResults, "stale-trace.zip")), false);
    assert.equal(existsSync(join(outResults, "fresh-shot.png")), false);
  });
});

test("keeps matching attempt test-results when latest attempt uploaded them", () => {
  withTempWorkspace((root) => {
    const blobs = join(root, "blobs");
    const results = join(root, "results");
    const outBlobs = join(root, "out-blobs");
    const outResults = join(root, "out-results");

    writeArtifact(blobs, "blob-1-b1-chromium-1-of-2-a1", "report.zip", "c1-a1");
    writeArtifact(results, "results-1-b1-chromium-1-of-2-a1", "c1-a1.png", "keep-c1");
    writeArtifact(blobs, "blob-1-b1-chromium-2-of-2-a1", "report.zip", "c2-a1");
    writeArtifact(results, "results-1-b1-chromium-2-of-2-a1", "stale.zip", "drop-c2-a1");
    writeArtifact(blobs, "blob-1-b1-chromium-2-of-2-a2", "report.zip", "c2-a2");
    writeArtifact(results, "results-1-b1-chromium-2-of-2-a2", "fresh.png", "keep-c2-a2");

    selectShardReports({
      blobSource: blobs,
      resultsSource: results,
      blobDest: outBlobs,
      resultsDest: outResults,
      blobPrefix: "blob-1-b1-",
      resultsPrefix: "results-1-b1-",
      expectedShards: ["chromium-1-of-2", "chromium-2-of-2"],
      maxAttempt: 2,
      requireComplete: true,
    });

    assert.equal(readFileSync(join(outResults, "c1-a1.png"), "utf8"), "keep-c1");
    assert.equal(readFileSync(join(outResults, "fresh.png"), "utf8"), "keep-c2-a2");
    assert.equal(existsSync(join(outResults, "stale.zip")), false);
  });
});

test("fails when requireComplete is true and any expected shard or all shards are missing", () => {
  withTempWorkspace((root) => {
    const blobs = join(root, "blobs");
    const outBlobs = join(root, "out-blobs");
    const outResults = join(root, "out-results");

    // Zero shards present (e.g. aggregator-only rerun after artifacts expired)
    assert.throws(
      () =>
        selectShardReports({
          blobSource: blobs,
          resultsSource: "",
          blobDest: outBlobs,
          resultsDest: outResults,
          blobPrefix: "blob-1-b1-",
          resultsPrefix: "",
          expectedShards: ["chromium-1-of-2", "chromium-2-of-2"],
          maxAttempt: 2,
          requireComplete: true,
        }),
      /Missing 2 of 2 expected shard reports: chromium-1-of-2, chromium-2-of-2/,
    );

    // Only 1 of 2 shards present
    writeArtifact(blobs, "blob-1-b1-chromium-1-of-2-a1", "report.zip", "c1");
    assert.throws(
      () =>
        selectShardReports({
          blobSource: blobs,
          resultsSource: "",
          blobDest: outBlobs,
          resultsDest: outResults,
          blobPrefix: "blob-1-b1-",
          resultsPrefix: "",
          expectedShards: ["chromium-1-of-2", "chromium-2-of-2"],
          maxAttempt: 2,
          requireComplete: true,
        }),
      /Missing 1 of 2 expected shard reports: chromium-2-of-2/,
    );
  });
});

test("allows partial reports when requireComplete is false (failed E2E run) and ignores other builds", () => {
  withTempWorkspace((root) => {
    const blobs = join(root, "blobs");
    const outBlobs = join(root, "out-blobs");
    const outResults = join(root, "out-results");

    // Stale artifact from build_attempt=1 must be ignored when selecting build_attempt=2
    writeArtifact(blobs, "blob-1-b1-chromium-1-of-2-a1", "report.zip", "stale-build");
    writeArtifact(blobs, "blob-1-b2-chromium-1-of-2-a2", "report.zip", "current-build");

    const summary = selectShardReports({
      blobSource: blobs,
      resultsSource: "",
      blobDest: outBlobs,
      resultsDest: outResults,
      blobPrefix: "blob-1-b2-",
      resultsPrefix: "",
      expectedShards: ["chromium-1-of-2", "chromium-2-of-2"],
      maxAttempt: 2,
      requireComplete: false,
    });

    assert.equal(summary.hasReport, true);
    assert.deepEqual(summary.missing, ["chromium-2-of-2"]);
    assert.equal(readFileSync(join(outBlobs, "chromium-1-of-2.zip"), "utf8"), "current-build");
    assert.equal(existsSync(join(outBlobs, "chromium-2-of-2.zip")), false);
  });
});

test("rejects unexpected shards or malformed shard directories without exactly one zip", () => {
  withTempWorkspace((root) => {
    const blobs = join(root, "blobs");
    const outBlobs = join(root, "out-blobs");
    const outResults = join(root, "out-results");

    writeArtifact(blobs, "blob-1-b1-webkit-a1", "report.zip", "bad");
    assert.throws(
      () =>
        selectShardReports({
          blobSource: blobs,
          resultsSource: "",
          blobDest: outBlobs,
          resultsDest: outResults,
          blobPrefix: "blob-1-b1-",
          resultsPrefix: "",
          expectedShards: ["chromium"],
          maxAttempt: 1,
          requireComplete: true,
        }),
      /Unexpected shard artifact/,
    );

    rmSync(blobs, { recursive: true, force: true });
    mkdirSync(join(blobs, "blob-1-b1-chromium-a1"), { recursive: true });
    assert.throws(
      () =>
        selectShardReports({
          blobSource: blobs,
          resultsSource: "",
          blobDest: outBlobs,
          resultsDest: outResults,
          blobPrefix: "blob-1-b1-",
          resultsPrefix: "",
          expectedShards: ["chromium"],
          maxAttempt: 1,
          requireComplete: true,
        }),
      /must contain exactly 1 blob zip/,
    );
  });
});
