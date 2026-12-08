import assert from "node:assert/strict";
import test from "node:test";
import { readFileSync } from "node:fs";
import { calculateNewResidentialScenario, DEFAULT_OUTPUT_VALUE_FACTOR, OUTPUT_VALUE_SCENARIOS, getOutputValueScenarioLabel } from "../lib/residential-calculator.js";

const defaults = { systemKw: 7, costW: 3.1, rate: 18, production: 1350 };
const run = (valueFactor) => calculateNewResidentialScenario({ ...defaults, valueFactor });

test("a new 7 kW installation uses full quote cost, not a federal credit", () => {
  const result = run(DEFAULT_OUTPUT_VALUE_FACTOR);
  assert.equal(result.gross, 21700);
  assert.equal(Math.round(result.annual), 1446);
  assert.equal(result.payback.toFixed(1), "15.0");
  assert.equal(run("0.55").payback.toFixed(1), "23.2");
  assert.equal(calculateNewResidentialScenario({ ...defaults, production: 0 }).payback, null);
});

test("each select value maps to the same summary label and assumed value", () => {
  for (const [key, expected] of [["1", 1701], ["0.85", 1446], ["0.55", 936], ["0.35", 595]]) {
    assert.ok(Object.hasOwn(OUTPUT_VALUE_SCENARIOS, key));
    assert.equal(getOutputValueScenarioLabel(key), String(Math.round(Number(key) * 100)) + "% of retail");
    assert.equal(Math.round(run(key).annual), expected);
  }
  const source = readFileSync(new URL("../components/Calculator.jsx", import.meta.url), "utf8");
  assert.ok(source.includes("setExportFactor(e.target.value)"));
  assert.ok(source.includes("Object.entries(OUTPUT_VALUE_SCENARIOS)"));
  assert.ok(source.includes("getExportScenarioLabel(exportFactor)"));
});
