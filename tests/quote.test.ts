import assert from "node:assert/strict";
import { test } from "node:test";
import { calculateEstimate, createQuote, updateSelection } from "../src/lib/quote.ts";

test("reports a 200 USD partial estimate with three pending amounts", () => {
  const estimate = calculateEstimate(createQuote(200));
  assert.equal(estimate.initialUSD, 200);
  assert.equal(estimate.partial, true);
  assert.equal(Object.values(estimate.lines).filter((line) => line.status === "pending").length, 3);
});

test("includes the first month once and returns recurring price separately", () => {
  const quote = { ...createQuote(200), planId: "residencial", firstMonthUSD: 45, monthlyUSD: 45 };
  const estimate = calculateEstimate(quote);
  assert.equal(estimate.initialUSD, 245);
  assert.equal(estimate.monthlyUSD, 45);
  assert.equal(estimate.partial, true);
});

test("removes stale prices when changing kit, department and plan", () => {
  const quote = {
    ...createQuote(200),
    department: "San Salvador",
    equipment: "compra" as const,
    kitUSD: 100,
    travelUSD: 40,
    planId: "residencial",
    firstMonthUSD: 45,
    monthlyUSD: 45,
  };
  const updated = updateSelection(quote, { equipment: "propio", department: "Santa Ana", planId: null });
  const estimate = calculateEstimate(updated);
  assert.equal(updated.kitUSD, null);
  assert.equal(updated.travelUSD, null);
  assert.equal(updated.firstMonthUSD, null);
  assert.equal(updated.monthlyUSD, null);
  assert.equal(estimate.lines.kit.status, "available");
  assert.equal(estimate.initialUSD, 200);
  assert.equal(quote.kitUSD, 100);
});

test("treats zero as confirmed and excludes an inapplicable first month", () => {
  const quote = { ...createQuote(200), kitUSD: 0, travelUSD: 15.25, firstMonthUSD: 0 };
  const estimate = calculateEstimate(quote);
  assert.equal(estimate.partial, false);
  assert.equal(estimate.initialUSD, 215.25);
  assert.deepEqual(estimate.lines.kit, { status: "priced", amountUSD: 0 });
  const excluded = calculateEstimate({ ...quote, firstMonthUSD: 45, firstMonthApplies: false });
  assert.equal(excluded.lines.firstMonth.status, "excluded");
  assert.equal(excluded.initialUSD, 215.25);
});
