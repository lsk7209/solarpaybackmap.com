import { readFileSync } from "node:fs";
import { resolve } from "node:path";

const sourcePath = resolve(process.cwd(), "lib/solar-data.js");
const source = readFileSync(sourcePath, "utf8");
const failures = [];
const reviewedMatch = source.match(/const DATA_REVIEWED = "(\d{4}-\d{2}-\d{2})"/);

if (!reviewedMatch) {
  failures.push("lib/solar-data.js must declare DATA_REVIEWED as an ISO date.");
} else {
  const reviewedAt = new Date(`${reviewedMatch[1]}T00:00:00Z`);
  const ageDays = Math.floor((Date.now() - reviewedAt.getTime()) / 86_400_000);
  if (Number.isNaN(reviewedAt.getTime()) || ageDays > 90) {
    failures.push(`solar dataset review is ${ageDays} days old; refresh source data before deployment.`);
  }
}

for (const [label, pattern] of [
  ["EIA rate source with a data vintage", /const RATE_SOURCE = "[^"\n]*EIA[^"\n]*20\d{2}[^"\n]*"/],
  ["LBNL cost source with a data vintage", /const COST_SOURCE = "[^"\n]*LBNL[^"\n]*20\d{2}[^"\n]*"/],
  ["DSIRE policy source with a current-tariff warning", /const POLICY_SOURCE = "[^"\n]*DSIRE[^"\n]*verify the current utility tariff[^"\n]*"/],
]) {
  if (!pattern.test(source)) failures.push(`missing ${label}.`);
}

if (/\?\?/.test(source)) {
  failures.push("lib/solar-data.js contains unresolved source-text corruption.");
}

if (!/sourceDate: DATA_REVIEWED/.test(source)) {
  failures.push("each state entry must expose DATA_REVIEWED as sourceDate.");
}

if (failures.length > 0) {
  console.error(failures.join("\n"));
  process.exit(1);
}

console.log(`solar data freshness audit ok: reviewed ${reviewedMatch[1]}, within 90 days.`);
