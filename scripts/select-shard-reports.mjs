import { cpSync, existsSync, mkdirSync, readdirSync, rmSync } from "node:fs";
import { join, resolve } from "node:path";
import { fileURLToPath } from "node:url";

function escapeRegex(value) {
  return value.replace(/[.*+?^${}()|[\]\\]/g, "\\$&");
}

/**
 * Selects the latest attempt (up to maxAttempt) for each expected shard from
 * downloaded GitHub Actions artifact directories, copies each winning blob ZIP
 * and its matching attempt's test-results into clean destination directories,
 * and enforces completeness when required.
 */
export function selectShardReports({
  blobSource,
  resultsSource,
  blobDest,
  resultsDest,
  blobPrefix,
  resultsPrefix,
  expectedShards,
  maxAttempt,
  requireComplete,
}) {
  if (!Number.isInteger(maxAttempt) || maxAttempt < 1) {
    throw new Error(`Invalid maxAttempt: ${maxAttempt}`);
  }
  const expectedSet = new Set(expectedShards);
  if (expectedSet.size === 0 || expectedSet.size !== expectedShards.length) {
    throw new Error("Expected shards must be a non-empty list of unique keys.");
  }

  const pattern = new RegExp(`^${escapeRegex(blobPrefix)}(.+)-a(\\d+)$`);
  const winners = new Map();

  if (existsSync(blobSource)) {
    for (const entry of readdirSync(blobSource, { withFileTypes: true })) {
      if (!entry.isDirectory()) continue;
      const match = pattern.exec(entry.name);
      if (!match) continue;
      const shardKey = match[1];
      const attempt = Number(match[2]);
      if (!expectedSet.has(shardKey)) {
        throw new Error(`Unexpected shard artifact: ${entry.name}`);
      }
      if (!Number.isInteger(attempt) || attempt < 1 || attempt > maxAttempt) continue;
      const previous = winners.get(shardKey);
      if (!previous || attempt > previous.attempt) {
        winners.set(shardKey, { attempt, dirName: entry.name });
      }
    }
  }

  rmSync(blobDest, { recursive: true, force: true });
  rmSync(resultsDest, { recursive: true, force: true });
  mkdirSync(blobDest, { recursive: true });
  mkdirSync(resultsDest, { recursive: true });

  const selected = [];
  const missing = [];
  for (const shardKey of expectedShards) {
    const winner = winners.get(shardKey);
    if (!winner) {
      missing.push(shardKey);
      continue;
    }
    const sourceDir = join(blobSource, winner.dirName);
    const zips = readdirSync(sourceDir, { withFileTypes: true })
      .filter((entry) => entry.isFile() && entry.name.endsWith(".zip"))
      .map((entry) => entry.name);
    if (zips.length !== 1) {
      throw new Error(
        `Shard artifact ${winner.dirName} must contain exactly 1 blob zip (found ${zips.length}).`,
      );
    }
    cpSync(join(sourceDir, zips[0]), join(blobDest, `${shardKey}.zip`));

    if (resultsSource && resultsPrefix) {
      const resultsDir = join(resultsSource, `${resultsPrefix}${shardKey}-a${winner.attempt}`);
      if (existsSync(resultsDir)) {
        cpSync(resultsDir, resultsDest, { recursive: true });
      }
    }
    selected.push({ shardKey, attempt: winner.attempt, zip: `${shardKey}.zip` });
  }

  if (requireComplete && missing.length > 0) {
    throw new Error(
      `Missing ${missing.length} of ${expectedShards.length} expected shard reports: ${missing.join(", ")}`,
    );
  }

  return { selected, missing, hasReport: selected.length > 0 };
}

function parseArgs(argv) {
  const options = {};
  for (let index = 0; index < argv.length; index += 1) {
    const key = argv[index];
    if (!key.startsWith("--")) throw new Error(`Unexpected argument: ${key}`);
    const value = argv[++index];
    if (value === undefined) throw new Error(`Missing value for ${key}`);
    options[key.slice(2)] = value;
  }
  const required = [
    "blob-source",
    "blob-dest",
    "results-dest",
    "blob-prefix",
    "expected",
    "max-attempt",
    "require-complete",
  ];
  for (const name of required) {
    if (!options[name]) throw new Error(`Missing required option: --${name}`);
  }
  return {
    blobSource: options["blob-source"],
    resultsSource: options["results-source"] ?? "",
    blobDest: options["blob-dest"],
    resultsDest: options["results-dest"],
    blobPrefix: options["blob-prefix"],
    resultsPrefix: options["results-prefix"] ?? "",
    expectedShards: options.expected.split(",").filter(Boolean),
    maxAttempt: Number(options["max-attempt"]),
    requireComplete: options["require-complete"] === "true",
  };
}

if (process.argv[1] && fileURLToPath(import.meta.url) === resolve(process.argv[1])) {
  const result = selectShardReports(parseArgs(process.argv.slice(2)));
  console.log(
    `Selected ${result.selected.length}/${result.selected.length + result.missing.length} shard reports` +
      (result.missing.length ? ` (missing: ${result.missing.join(", ")})` : ""),
  );
  for (const item of result.selected) {
    console.log(`  - ${item.shardKey} (attempt ${item.attempt})`);
  }
}
