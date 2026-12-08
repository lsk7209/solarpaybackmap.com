// Screening assumptions for a newly completed U.S. residential installation.
export const DEFAULT_OUTPUT_VALUE_FACTOR = "0.85";

export const OUTPUT_VALUE_SCENARIOS = Object.freeze({
  "1": "100% of retail",
  "0.85": "85% of retail",
  "0.55": "55% of retail",
  "0.35": "35% of retail",
});

export function getOutputValueScenarioLabel(value) {
  return OUTPUT_VALUE_SCENARIOS[Object.hasOwn(OUTPUT_VALUE_SCENARIOS, value) ? value : DEFAULT_OUTPUT_VALUE_FACTOR];
}

export function calculateNewResidentialScenario({ systemKw, costW, rate, production, valueFactor }) {
  const key = Object.hasOwn(OUTPUT_VALUE_SCENARIOS, valueFactor) ? valueFactor : DEFAULT_OUTPUT_VALUE_FACTOR;
  const gross = systemKw * 1000 * costW;
  // IRS Form 5695: §25D does not apply to expenditures after 2025-12-31.
  // Do not assume a federal credit or another incentive for a new installation.
  const annual = systemKw * production * (rate / 100) * Number(key);
  const payback = annual > 0 ? gross / annual : null;
  const net25 = annual * 25 * 0.94 - gross;
  return { gross, annual, payback, net25 };
}
