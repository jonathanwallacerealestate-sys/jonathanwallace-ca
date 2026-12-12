/**
 * Worked examples for the mortgage calculator.
 * Run: node scripts/check_mortgage_math.mjs
 *
 * External check: a $500,000 mortgage at 5% for 25 years, semi-annual
 * compounding, is $2,908.02 a month. Published by TNAADO, MapleLeafCalc,
 * and Calcenzo. TNAADO also publishes bi-weekly $1,340.68 and accelerated
 * bi-weekly $1,454.01 (559 payments).
 */
import {
  calculate,
  formatCAD,
  minimumDownCents,
  ontarioLttCents,
} from "../assets/js/mortgage-calculator.js";

let failed = 0;

function assert(cond, message) {
  if (!cond) {
    failed += 1;
    console.error("FAIL:", message);
  }
}

function money(cents) {
  return formatCAD(cents);
}

const conventional = calculate({
  price: 625000,
  down: 20,
  downMode: "percent",
  rate: 5,
  amortization: 25,
  frequency: "monthly",
  term: 5,
  firstTime: false,
  newBuild: false,
});
assert(conventional.ok, "conventional example should calculate");
assert(conventional.mortgageCents === 50000000, "conventional mortgage is $500,000, got " + money(conventional.mortgageCents));
assert(conventional.premiumCents === 0, "20% down has no insurance premium");
assert(conventional.paymentCents === 290802, "monthly payment is $2,908.02, got " + money(conventional.paymentCents));
assert(conventional.lttCents === 897500, "LTT on $625,000 is $8,975, got " + money(conventional.lttCents));
assert(conventional.lttRebateCents === 0, "no first-time rebate");
assert(conventional.cashToCloseCents === 13397500, "cash is down + LTT = $133,975, got " + money(conventional.cashToCloseCents));
assert(conventional.stressRate === 0.07, "stress rate at 5% is 7%, got " + conventional.stressRate);
assert(conventional.schedule.payoffPayments === 300, "25 years monthly is 300 payments");
assert(conventional.paymentCents * 300 - 50000000 === 37240600, "level-payment interest is $372,406");
assert(Math.abs(conventional.schedule.totalInterestCents - 37240600) <= 500, "rounded schedule interest stays within $5 of $372,406, got " + money(conventional.schedule.totalInterestCents));
assert(conventional.schedule.finalPaymentCents === 291102, "last payment is $2,911.02 after cent rounding, got " + money(conventional.schedule.finalPaymentCents));

const biweekly = calculate({
  price: 625000,
  down: 125000,
  downMode: "dollars",
  rate: 5,
  amortization: 25,
  frequency: "bi-weekly",
  firstTime: false,
});
assert(biweekly.ok && biweekly.paymentCents === 134068, "bi-weekly payment is $1,340.68, got " + (biweekly.ok ? money(biweekly.paymentCents) : biweekly.errors[0].message));

const accel = calculate({
  price: 625000,
  down: 20,
  downMode: "percent",
  rate: 5,
  amortization: 25,
  frequency: "accelerated-bi-weekly",
  firstTime: false,
});
assert(accel.ok && accel.paymentCents === 145401, "accelerated bi-weekly is $1,454.01, got " + (accel.ok ? money(accel.paymentCents) : "error"));
assert(accel.ok && accel.schedule.payoffPayments === 559, "accelerated payoff is 559 payments, got " + (accel.ok ? accel.schedule.payoffPayments : "error"));

const weekly = calculate({
  price: 625000,
  down: 20,
  downMode: "percent",
  rate: 5,
  amortization: 25,
  frequency: "weekly",
  firstTime: false,
});
const semi = calculate({
  price: 625000,
  down: 20,
  downMode: "percent",
  rate: 5,
  amortization: 25,
  frequency: "semi-monthly",
  firstTime: false,
});
assert(weekly.ok && semi.ok, "weekly and semi-monthly should calculate");

const insured = calculate({
  price: 600000,
  down: 35000,
  downMode: "dollars",
  rate: 5,
  amortization: 25,
  frequency: "monthly",
  term: 5,
  firstTime: false,
  newBuild: false,
});
assert(insured.ok, "insured example should calculate");
assert(insured.loanCents === 56500000, "base loan $565,000");
assert(insured.premiumRate === 0.04, "95%-band premium is 4.00%, got " + insured.premiumRate);
assert(insured.premiumCents === 2260000, "premium $22,600, got " + money(insured.premiumCents));
assert(insured.mortgageCents === 58760000, "mortgage with premium $587,600, got " + money(insured.mortgageCents));
assert(insured.pstCents === 180800, "Ontario RST $1,808, got " + money(insured.pstCents));
assert(insured.lttCents === 847500, "LTT on $600,000 is $8,475, got " + money(insured.lttCents));
assert(insured.cashToCloseCents === 3500000 + 847500 + 180800, "cash is down + LTT + RST, got " + money(insured.cashToCloseCents));
assert(insured.premiumProduct === "cmhc-purchase", "25-year insured uses the Purchase schedule");

const firstTime = calculate({
  price: 450000,
  down: 5,
  downMode: "percent",
  rate: 5,
  amortization: 30,
  frequency: "monthly",
  firstTime: true,
  newBuild: false,
});
assert(firstTime.ok, "first-time example should calculate: " + (firstTime.ok ? "" : firstTime.errors[0].message));
assert(firstTime.loanCents === 42750000, "base loan $427,500");
assert(firstTime.premiumRate === 0.042, "Home Start premium is 4.20%, got " + firstTime.premiumRate);
assert(firstTime.premiumCents === 1795500, "premium $17,955, got " + money(firstTime.premiumCents));
assert(firstTime.mortgageCents === 44545500, "mortgage $445,455, got " + money(firstTime.mortgageCents));
assert(firstTime.pstCents === 143640, "RST $1,436.40, got " + money(firstTime.pstCents));
assert(firstTime.lttCents === 547500, "LTT before rebate $5,475, got " + money(firstTime.lttCents));
assert(firstTime.lttRebateCents === 400000, "rebate capped at $4,000");
assert(firstTime.netLttCents === 147500, "net LTT $1,475, got " + money(firstTime.netLttCents));
assert(firstTime.cashToCloseCents === 2250000 + 147500 + 143640, "cash $25,411.40, got " + money(firstTime.cashToCloseCents));
assert(firstTime.premiumProduct === "cmhc-home-start", "30-year insured uses Home Start");

const rebateWipe = calculate({
  price: 368000,
  down: 20,
  downMode: "percent",
  rate: 5,
  amortization: 25,
  frequency: "monthly",
  firstTime: true,
});
assert(rebateWipe.ok, "rebate example should calculate");
assert(ontarioLttCents(36800000) === 399500, "LTT at $368,000 is $3,995, got " + money(ontarioLttCents(36800000)));
assert(rebateWipe.netLttCents === 0, "first-time buyer pays no LTT at $368,000, got " + money(rebateWipe.netLttCents));

const lowRate = calculate({
  price: 400000,
  down: 20,
  downMode: "percent",
  rate: 3,
  amortization: 25,
  frequency: "monthly",
  firstTime: false,
});
assert(lowRate.ok && lowRate.stressRate === 0.0525, "3% contract qualifies at the 5.25% floor, got " + lowRate.stressRate);

const midRate = calculate({
  price: 400000,
  down: 20,
  downMode: "percent",
  rate: 4,
  amortization: 25,
  frequency: "monthly",
  firstTime: false,
});
assert(midRate.ok && midRate.stressRate === 0.06, "4% contract qualifies at 6%");

const shortDown = calculate({
  price: 700000,
  down: 40000,
  downMode: "dollars",
  rate: 5,
  amortization: 25,
  frequency: "monthly",
  firstTime: false,
});
assert(!shortDown.ok && shortDown.errors[0].code === "min-down", " $40,000 down on $700,000 is below the minimum");
assert(minimumDownCents(70000000) === 4500000, "minimum down on $700,000 is $45,000, got " + money(minimumDownCents(70000000)));

const capped = calculate({
  price: 1500000,
  down: 200000,
  downMode: "dollars",
  rate: 5,
  amortization: 25,
  frequency: "monthly",
  firstTime: true,
});
assert(!capped.ok && capped.errors[0].code === "price-cap", "$1,500,000 with under 20% down is not insurable");

const blocked30 = calculate({
  price: 500000,
  down: 5,
  downMode: "percent",
  rate: 5,
  amortization: 30,
  frequency: "monthly",
  firstTime: false,
  newBuild: false,
});
assert(!blocked30.ok && blocked30.errors[0].code === "amortization-30", "30-year insured needs a first-time buyer or a new build");

const newBuild = calculate({
  price: 500000,
  down: 5,
  downMode: "percent",
  rate: 5,
  amortization: 30,
  frequency: "monthly",
  firstTime: false,
  newBuild: true,
});
assert(newBuild.ok && newBuild.premiumProduct === "cmhc-home-start", "new build can use 30-year insured without the LTT rebate");
assert(newBuild.ok && newBuild.lttRebateCents === 0, "new-build checkbox does not grant the land transfer tax refund");

const sameTwentyFive = calculate({
  price: 450000,
  down: 5,
  downMode: "percent",
  rate: 5,
  amortization: 25,
  frequency: "monthly",
  firstTime: true,
});
assert(sameTwentyFive.ok && sameTwentyFive.premiumRate === 0.04, "a first-time buyer on 25 years pays the standard 4% premium, not Home Start");

// Closing costs, new-home HST relief, cash to close (default closing costs total $8,196.50).
{
  const a = calculate({ price: 450000, down: 5, downMode: "percent", rate: 5, amortization: 30, frequency: "monthly", firstTime: true });
  assert(a.closingCostsCents === 819650, "default closing costs are $8,196.50");
  assert(a.totalCashToCloseCents === 2250000 + 147500 + 143640 + 819650, "first-time $450,000 cash to close $33,607.90, got " + money(a.totalCashToCloseCents));
  assert(a.hbtcCents === 150000, "first-time credit is $1,500");
  const b = calculate({ price: 650000, down: 20, downMode: "percent", rate: 5, amortization: 25, frequency: "monthly" });
  assert(b.paymentCents === 302435, "repeat buyer payment is $3,024.35, got " + money(b.paymentCents));
  assert(b.totalCashToCloseCents === 14767150, "repeat buyer cash to close $147,671.50, got " + money(b.totalCashToCloseCents));
  const c = calculate({ price: 699000, down: 44900, downMode: "dollars", rate: 5, amortization: 30, frequency: "monthly", firstTime: true, newBuild: true });
  assert(c.ok, "new build example calculates");
  assert(c.rebate.hstCents === 9087000, "13% HST on $699,000 is $90,870, got " + money(c.rebate.hstCents));
  assert(c.rebate.totalCents === 9087000, "full HST relief under $1,000,000");
  // Relief paid after closing is not taken off cash to close: the buyer pays the full 13% HST.
  assert(c.totalCashToCloseCents === 4490000 + 645500 + 219778 + 819650 + 9087000, "new build cash to close $152,619.28, got " + money(c.totalCashToCloseCents));
  assert(c.hstReliefAfterClosingCents === 9087000 && c.hstReliefAtClosingCents === 0, "relief shows as after closing by default");
  const cc = calculate({ price: 699000, down: 44900, downMode: "dollars", rate: 5, amortization: 30, frequency: "monthly", firstTime: true, newBuild: true, builderCredits: true });
  assert(cc.totalCashToCloseCents === 4490000 + 645500 + 219778 + 819650, "builder credit toggle: cash to close $61,749.28, got " + money(cc.totalCashToCloseCents));
  assert(cc.hstReliefAtClosingCents === 9087000 && cc.hstReliefAfterClosingCents === 0, "builder credit moves relief to closing");
  const noMortgageLegal = calculate({ price: 699000, down: 44900, downMode: "dollars", rate: 5, amortization: 30, frequency: "monthly", firstTime: true, newBuild: true, mortgageLegal: "0" });
  assert(noMortgageLegal.closingCostsCents === 729250, "mortgage lawyer fee is an editable line");
  const inc = calculate({ price: 699000, down: 44900, downMode: "dollars", rate: 5, amortization: 30, frequency: "monthly", firstTime: true, newBuild: true, hstIncluded: true });
  // Price includes HST and the builder takes the full relief: the price before HST is still $699,000.
  assert(inc.lttCents === c.lttCents, "first-time buyer, builder takes relief: LTT is on $699,000, got " + money(inc.lttCents));
  assert(inc.lttCents === 1045500, "LTT on $699,000 is $10,455, got " + money(inc.lttCents));
  const incRepeat = calculate({ price: 699000, down: 44900, downMode: "dollars", rate: 5, amortization: 30, frequency: "monthly", firstTime: false, newBuild: true, hstIncluded: true, inWindow: false });
  assert(incRepeat.lttCents < c.lttCents, "repeat buyer, price with HST: LTT is on a lower price without HST, got " + money(incRepeat.lttCents));
  const hi = calculate({ price: 1113000, down: 400000, downMode: "dollars", rate: 5, amortization: 25, frequency: "monthly", firstTime: true, newBuild: true, hstIncluded: true });
  assert(hi.rebate.federalCents === 5000000 && hi.rebate.provincialCents === 8000000 && hi.rebate.hstCents === 14300000, "$1.1M before HST ($1,113,000 with HST, relief to builder): $50,000 + $80,000 in the window, got " + money(hi.rebate.federalCents) + " + " + money(hi.rebate.provincialCents));
  const hiLate = calculate({ price: 1139000, down: 400000, downMode: "dollars", rate: 5, amortization: 25, frequency: "monthly", firstTime: true, newBuild: true, hstIncluded: true, inWindow: false });
  assert(hiLate.rebate.federalCents === 4000000 && hiLate.rebate.provincialCents === 6400000, "$1.1M before HST outside the window: $40,000 + $64,000, got " + money(hiLate.rebate.federalCents) + " + " + money(hiLate.rebate.provincialCents));
  const nb5 = calculate({ price: 699000, down: 5, downMode: "percent", rate: 5, amortization: 30, frequency: "monthly", firstTime: true, newBuild: true });
  assert(!nb5.ok, "5% down is under the minimum at $699,000");
  const late = calculate({ price: 699000, down: 44900, downMode: "dollars", rate: 5, amortization: 30, frequency: "monthly", firstTime: true, newBuild: true, inWindow: false });
  assert(late.rebate.federalCents === 3495000 && late.rebate.provincialCents === 5592000, "outside the window a first-time buyer gets the federal 5% part and the Ontario first-time buyer 8% part");
  const mid = calculate({ price: 1250000, down: 250000, downMode: "dollars", rate: 5, amortization: 25, frequency: "monthly", firstTime: true, newBuild: true, inWindow: false });
  assert(mid.rebate.federalCents === 2500000, "federal rebate is half of $50,000 at $1,250,000");
  assert(mid.rebate.provincialCents === 4000000, "Ontario first-time buyer rebate is half of $80,000 at $1,250,000");
  const lateRepeat = calculate({ price: 699000, down: 44900, downMode: "dollars", rate: 5, amortization: 30, frequency: "monthly", firstTime: false, newBuild: true, inWindow: false });
  assert(lateRepeat.rebate.federalCents === 0 && lateRepeat.rebate.provincialCents === 2400000, "outside the window a repeat buyer gets the Ontario new housing rebate, $24,000");
  const nearCap = calculate({ price: 1450000, down: 400000, downMode: "dollars", rate: 5, amortization: 25, frequency: "monthly", firstTime: true, newBuild: true, inWindow: false });
  assert(nearCap.rebate.provincialCents === 2400000, "Ontario first-time buyer rebate keeps a $24,000 minimum at $1,450,000, got " + money(nearCap.rebate.provincialCents));
  const over = calculate({ price: 1600000, down: 400000, downMode: "dollars", rate: 5, amortization: 25, frequency: "monthly", firstTime: true, newBuild: true, inWindow: false });
  assert(over.rebate.federalCents === 0 && over.rebate.provincialCents === 2400000, "at $1,500,000 or more only the $24,000 Ontario new housing rebate applies");
  const lowPrice = calculate({ price: 200000, down: 40000, downMode: "dollars", rate: 5, amortization: 25, frequency: "monthly", firstTime: false, newBuild: true, inWindow: false });
  assert(lowPrice.rebate.provincialCents === Math.round(lowPrice.rebate.hstCents * 8 / 13 * 0.75) || Math.abs(lowPrice.rebate.provincialCents - lowPrice.rebate.hstCents * 8 / 13 * 0.75) < 2, "low price: 75% of the 8% part");
  const bad = calculate({ price: 450000, down: 5, downMode: "percent", rate: 5, amortization: 30, frequency: "monthly", firstTime: true, legal: "-5" });
  assert(!bad.ok, "negative closing cost is refused");
}

if (failed) {
  console.error(failed + " assertion(s) failed");
  process.exit(1);
}

function dump(label, result) {
  console.log("\n" + label);
  console.log("  payment", money(result.paymentCents), result.paymentLabel);
  console.log("  mortgage", money(result.mortgageCents));
  console.log("  premium", money(result.premiumCents), result.premiumProduct, result.premiumRate);
  console.log("  pst", money(result.pstCents));
  console.log("  ltt", money(result.lttCents), "rebate", money(result.lttRebateCents), "net", money(result.netLttCents));
  console.log("  cash", money(result.cashToCloseCents));
  console.log("  stress", (result.stressRate * 100).toFixed(2) + "%", money(result.stressPaymentCents));
  console.log("  interest", money(result.schedule.totalInterestCents), "payments", result.schedule.payoffPayments);
  if (result.term) {
    console.log("  term balance", money(result.term.balanceCents), "principal", money(result.term.principalCents), "interest", money(result.term.interestCents));
  }
  console.log("  year 1 balance", money(result.schedule.years[0].balanceCents));
}

dump("1. Conventional $625,000, 20% down, 5%, 25 years, monthly", conventional);
dump("1b. Bi-weekly", biweekly);
dump("1c. Accelerated bi-weekly", accel);
dump("1d. Weekly", weekly);
dump("1e. Semi-monthly", semi);
dump("2. Insured $600,000, $35,000 down, 5%, 25 years, monthly", insured);
dump("3. First-time $450,000, 5% down, 5%, 30 years, monthly", firstTime);
console.log("\nAll mortgage math checks passed.");
