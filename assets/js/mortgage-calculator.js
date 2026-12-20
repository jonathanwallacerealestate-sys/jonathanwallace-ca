/**
 * Canadian fixed-rate mortgage estimate for jonathanwallace.ca.
 *
 * Interest: quoted annual rate compounded semi-annually, not in advance
 * (Interest Act, s. 6). Periodic rate i = (1 + r/2)^(2/m) - 1.
 *
 * Default insurance: CMHC homeowner premium schedule when the down payment
 * is under 20% and the price is below $1,500,000. A 30-year insured
 * amortization uses the CMHC Home Start schedule (0.20 percentage points
 * higher) and is only offered here for a first-time buyer or a newly built
 * home. Ontario retail sales tax of 8% on the premium is cash at closing
 * and is not added to the mortgage.
 *
 * Land transfer tax: Ontario Ministry of Finance brackets for one or two
 * single-family residences, minus the first-time homebuyer refund of up to
 * $4,000. Toronto's municipal land transfer tax is not included.
 *
 * The stress-test rate is the greater of the contract rate plus 2 percentage
 * points or 5.25% (FCAC and OSFI). It is information only.
 */

const FREQUENCIES = {
  monthly: { ppy: 12, accelerated: false, label: "a month" },
  "semi-monthly": { ppy: 24, accelerated: false, label: "twice a month" },
  "bi-weekly": { ppy: 26, accelerated: false, label: "every two weeks" },
  "accelerated-bi-weekly": { ppy: 26, accelerated: true, label: "every two weeks, accelerated" },
  weekly: { ppy: 52, accelerated: false, label: "a week" },
};

const AMORTIZATIONS = [5, 10, 15, 20, 25, 30];

export function formatCAD(cents) {
  const sign = cents < 0 ? "-" : "";
  const abs = Math.abs(Math.round(cents));
  const dollars = Math.floor(abs / 100);
  const rem = abs % 100;
  return sign + "$" + dollars.toLocaleString("en-CA") + "." + String(rem).padStart(2, "0");
}

export function formatRate(decimal) {
  return (Math.round(decimal * 10000) / 100).toFixed(2) + "%";
}

function parseNumber(value) {
  if (typeof value === "number") return value;
  if (value == null) return NaN;
  const cleaned = String(value).replace(/[$,%\s]/g, "").replace(/,/g, "");
  if (cleaned === "") return NaN;
  return Number(cleaned);
}

function toCents(dollars) {
  if (!Number.isFinite(dollars)) return NaN;
  return Math.round(dollars * 100 + (dollars >= 0 ? 1e-8 : -1e-8));
}

/** Ontario land transfer tax, in cents, for one or two single-family residences. */
export function ontarioLttCents(priceCents) {
  const p = priceCents;
  let tax;
  if (p <= 5500000) tax = p * 0.005;
  else if (p <= 25000000) tax = p * 0.01 - 27500;
  else if (p <= 40000000) tax = p * 0.015 - 152500;
  else if (p <= 200000000) tax = p * 0.02 - 352500;
  else tax = p * 0.025 - 1352500;
  return Math.round(tax);
}

/** Minimum down payment in cents. At or above $1,500,000 the minimum is 20%. */
export function minimumDownCents(priceCents) {
  const cap = 150000000;
  const band = 50000000;
  if (priceCents >= cap) return Math.round(priceCents * 0.2);
  if (priceCents <= band) return Math.round(priceCents * 0.05);
  return Math.round(2500000 + (priceCents - band) * 0.1);
}

/**
 * CMHC premium rate on the base loan. homeStart adds the 30-year schedule.
 * Returns null when the loan-to-value is above 95%.
 */
export function cmhcPremiumRate(loanCents, priceCents, homeStart) {
  const loan = loanCents;
  const price = priceCents;
  let rate;
  if (loan * 100 <= price * 65) rate = 0.006;
  else if (loan * 100 <= price * 75) rate = 0.017;
  else if (loan * 5 <= price * 4) rate = 0.024;
  else if (loan * 100 <= price * 85) rate = 0.028;
  else if (loan * 10 <= price * 9) rate = 0.031;
  else if (loan * 20 <= price * 19) rate = 0.04;
  else return null;
  if (homeStart && loan * 5 > price * 4) rate = Math.round((rate + 0.002) * 1000) / 1000;
  return rate;
}

export const CLOSING_DEFAULTS = {
  legal: 2250,
  mortgageLegal: 800,
  disbursements: 500,
  titleInsurance: 500,
  inspection: 600,
  appraisal: 650,
  adjustments: 1000,
  moving: 1500,
};

/**
 * New-home HST relief in cents, an estimate. priceCents is the price BEFORE HST.
 * Federal 5% part: First-Time Home Buyers' GST/HST Rebate (first-time buyers, agreements
 * from 2025 to 2030), or the Ontario New Home Affordability Payment (any eligible buyer,
 * agreements signed April 1, 2026 to March 31, 2027). Ontario 8% part: Ontario Enhanced
 * New Housing Rebate, same window, up to $80,000. Outside the window, a first-time buyer
 * gets the Ontario first-time buyer rebate for the 8% part, up to $80,000 at $1,000,000 or
 * less. From $1,000,000 to $1,500,000 it falls on a straight line but never below $24,000
 * (RC7190-ON, Section 1.2). Any other buyer of a new main home, and anyone at $1,500,000
 * or more, gets the Ontario new housing rebate: 75% of the 8% part, up to $24,000.
 */
export function newHomeRebateCents(priceCents, opts) {
  opts = opts || {};
  const out = { totalCents: 0, federalCents: 0, provincialCents: 0, hstCents: 0, unsupported: false };
  const hst = Math.round(priceCents * 0.13);
  const fedPart = Math.round(hst * 5 / 13);
  const provPart = hst - fedPart;
  const onhr = Math.min(2400000, Math.round(provPart * 0.75));
  out.hstCents = hst;
  const inWindow = opts.inWindow !== false;
  let federal = 0;
  let provincial = 0;
  if (priceCents >= 150000000) {
    provincial = onhr;
  } else if (inWindow) {
    federal = priceCents <= 100000000 ? Math.min(fedPart, 5000000) : 5000000;
    provincial = Math.min(provPart, 8000000);
  } else if (opts.firstTime) {
    if (priceCents <= 100000000) {
      federal = Math.min(fedPart, 5000000);
      provincial = Math.min(provPart, 8000000);
    } else {
      const phase = (150000000 - priceCents) / 50000000;
      federal = Math.round(5000000 * phase);
      provincial = Math.max(onhr, Math.round(Math.min(8000000, provPart) * phase));
    }
  } else {
    provincial = onhr;
  }
  out.federalCents = federal;
  out.provincialCents = provincial;
  out.totalCents = federal + provincial;
  return out;
}

/**
 * Price before HST when the builder's price already includes HST and the buyer assigns the
 * relief to the builder: price = 1.13 x V - relief(V). Solved by repeating
 * V = (price + relief(V)) / 1.13.
 */
export function priceBeforeHstCents(priceCents, opts) {
  let v = priceCents / 1.13;
  for (let i = 0; i < 50; i++) {
    const next = (priceCents + newHomeRebateCents(Math.round(v), opts).totalCents) / 1.13;
    if (Math.abs(next - v) < 0.5) { v = next; break; }
    v = next;
  }
  return Math.round(v);
}

/** True after March 31, 2027, when the builder agreement window in the form has ended. */
export function windowHasPassed(now) {
  const d = now || new Date();
  return d.getTime() >= new Date(2027, 3, 1).getTime();
}

function periodicRate(annual, ppy) {
  return Math.pow(1 + annual / 2, 2 / ppy) - 1;
}

function paymentDollars(principalCents, annual, years, ppy) {
  const principal = principalCents / 100;
  const n = years * ppy;
  if (annual === 0) return principal / n;
  const i = periodicRate(annual, ppy);
  const pow = Math.pow(1 + i, n);
  return (principal * i * pow) / (pow - 1);
}

function roundPaymentCents(principalCents, annual, years, ppy) {
  return Math.round(paymentDollars(principalCents, annual, years, ppy) * 100 + 1e-8);
}

function buildSchedule(principalCents, paymentCents, annual, ppy, exactPeriods) {
  const i = annual === 0 ? 0 : periodicRate(annual, ppy);
  let balance = principalCents;
  const cap = exactPeriods || ppy * 40 + 5;
  const years = [];
  let year = { year: 1, paymentCents: 0, principalCents: 0, interestCents: 0, payments: 0 };
  let totalInterest = 0;
  let totalPrincipal = 0;
  let count = 0;
  let finalPayment = paymentCents;

  while (balance > 0 && count < cap) {
    const interest = annual === 0 ? 0 : Math.round(balance * i);
    const isLast = exactPeriods != null && count + 1 === exactPeriods;
    if (!isLast && paymentCents <= interest) {
      return { error: "payment-too-small" };
    }
    let pay = paymentCents;
    let principalPaid = pay - interest;
    if (isLast || principalPaid >= balance) {
      principalPaid = balance;
      pay = interest + principalPaid;
      finalPayment = pay;
    }
    balance -= principalPaid;
    totalInterest += interest;
    totalPrincipal += principalPaid;
    year.paymentCents += pay;
    year.principalCents += principalPaid;
    year.interestCents += interest;
    year.payments += 1;
    year.balanceCents = balance;
    count += 1;
    if (year.payments === ppy || balance === 0) {
      years.push(year);
      if (balance > 0) {
        year = { year: year.year + 1, paymentCents: 0, principalCents: 0, interestCents: 0, payments: 0 };
      }
    }
  }

  if (balance > 0) return { error: "did-not-amortize" };
  return {
    years,
    totalInterestCents: totalInterest,
    totalPrincipalCents: totalPrincipal,
    payoffPayments: count,
    finalPaymentCents: finalPayment,
  };
}

function fail(errors) {
  return { ok: false, errors };
}

export function calculate(raw) {
  const errors = [];
  const price = parseNumber(raw.price);
  const downRaw = parseNumber(raw.down);
  const rate = parseNumber(raw.rate);
  const amortization = Number(raw.amortization);
  const frequency = FREQUENCIES[raw.frequency] ? raw.frequency : "";
  const downMode = raw.downMode === "percent" ? "percent" : "dollars";
  const firstTime = Boolean(raw.firstTime);
  const newBuild = Boolean(raw.newBuild);
  const termRaw = raw.term === "" || raw.term == null ? null : parseNumber(raw.term);

  if (!Number.isFinite(price) || price <= 0) {
    errors.push({ field: "price", message: "Enter a purchase price above zero." });
  }
  if (!Number.isFinite(downRaw) || downRaw < 0) {
    errors.push({ field: "down", message: "Enter a down payment of zero or more." });
  }
  if (!Number.isFinite(rate) || rate < 0 || rate > 25) {
    errors.push({ field: "rate", message: "Enter an interest rate from 0% to 25%." });
  }
  if (!AMORTIZATIONS.includes(amortization)) {
    errors.push({ field: "amortization", message: "Choose an amortization of 5, 10, 15, 20, 25, or 30 years." });
  }
  if (!frequency) {
    errors.push({ field: "frequency", message: "Choose a payment frequency." });
  }
  if (termRaw != null && (!Number.isFinite(termRaw) || termRaw < 1 || termRaw > 30 || Math.round(termRaw) !== termRaw)) {
    errors.push({ field: "term", message: "Term is optional. If you enter one, use a whole number of years from 1 to 30." });
  } else if (termRaw != null && AMORTIZATIONS.includes(amortization) && termRaw > amortization) {
    errors.push({ field: "term", message: "The term cannot be longer than the amortization." });
  }
  const closingLabels = {
    legal: "Lawyer fee, plus HST", mortgageLegal: "Lawyer fee for the mortgage, plus HST", disbursements: "Lawyer disbursements",
    titleInsurance: "Title insurance", inspection: "Home inspection",
    appraisal: "Appraisal", adjustments: "Adjustments", moving: "Moving",
  };
  const closingItems = [];
  Object.keys(closingLabels).forEach(function (key) {
    const v = raw[key] === undefined ? CLOSING_DEFAULTS[key] : (raw[key] === "" ? 0 : parseNumber(raw[key]));
    if (!Number.isFinite(v) || v < 0) {
      errors.push({ field: key, message: closingLabels[key] + " has to be zero or more." });
    } else {
      const withHst = key === "legal" || key === "mortgageLegal";
      closingItems.push({ key: key, label: closingLabels[key], cents: withHst ? Math.round(toCents(v) * 1.13) : toCents(v) });
    }
  });
  const fhsaRaw = raw.fhsa === undefined || raw.fhsa === "" ? 0 : parseNumber(raw.fhsa);
  const hbpRaw = raw.hbp === undefined || raw.hbp === "" ? 0 : parseNumber(raw.hbp);
  if (!Number.isFinite(fhsaRaw) || fhsaRaw < 0) errors.push({ field: "fhsa", message: "FHSA amount has to be zero or more." });
  if (!Number.isFinite(hbpRaw) || hbpRaw < 0) errors.push({ field: "hbp", message: "Home Buyers' Plan amount has to be zero or more." });
  if (errors.length) return fail(errors);

  const priceCents = toCents(price);
  const downCents = downMode === "percent"
    ? Math.round(priceCents * downRaw / 100)
    : toCents(downRaw);

  if (downCents >= priceCents) {
    return fail([{ field: "down", message: "The down payment has to be less than the purchase price." }]);
  }

  const minDown = minimumDownCents(priceCents);
  const highRatio = downCents * 5 < priceCents;
  const priceAtCap = priceCents >= 150000000;

  if (highRatio && priceAtCap) {
    return fail([{
      field: "down",
      code: "price-cap",
      message: "Default insurance is not available when the purchase price is $1,500,000 or more. The minimum down payment is 20% (" + formatCAD(minDown) + "). You are " + formatCAD(minDown - downCents) + " short.",
      minDownCents: minDown,
    }]);
  }
  if (downCents < minDown) {
    return fail([{
      field: "down",
      code: "min-down",
      message: "That down payment is below the Canadian minimum of " + formatCAD(minDown) + " for this price. You are " + formatCAD(minDown - downCents) + " short. The minimum is 5% on the first $500,000 and 10% on the rest, up to a price below $1,500,000.",
      minDownCents: minDown,
    }]);
  }
  if (highRatio && amortization > 25 && !firstTime && !newBuild) {
    return fail([{
      field: "amortization",
      code: "amortization-30",
      message: "With less than 20% down, a 30-year amortization is available only to a first-time buyer or a buyer of a newly built home that has not been lived in. Check the box that applies, or choose 25 years or less.",
    }]);
  }

  const loanCents = priceCents - downCents;
  const homeStart = highRatio && amortization > 25;
  let premiumRate = 0;
  let premiumCents = 0;
  let premiumProduct = "none";
  if (highRatio) {
    premiumRate = cmhcPremiumRate(loanCents, priceCents, homeStart);
    if (premiumRate == null) {
      return fail([{
        field: "down",
        code: "ltv",
        message: "The loan is above 95% of the price, so it is not eligible for default insurance. Increase the down payment to at least " + formatCAD(minDown) + ".",
      }]);
    }
    premiumCents = Math.round(loanCents * premiumRate);
    premiumProduct = homeStart ? "cmhc-home-start" : "cmhc-purchase";
  }

  const mortgageCents = loanCents + premiumCents;
  const pstCents = Math.round(premiumCents * 0.08);
  // Land transfer tax is figured on a price without HST. When the builder's price already
  // includes HST, work back to the price before HST first (rebates assigned to the builder). Your lawyer confirms the final figure.
  const rebateOpts = { firstTime: firstTime, inWindow: raw.inWindow };
  // With "price includes HST", solve for the price before HST (the builder takes the relief).
  const hstIncludedFlag = newBuild && raw.hstIncluded === true;
  const preHstCents = hstIncludedFlag ? priceBeforeHstCents(priceCents, rebateOpts) : priceCents;
  const lttBaseCents = preHstCents;
  const lttCents = ontarioLttCents(lttBaseCents);
  const lttRebateCents = firstTime ? Math.min(400000, lttCents) : 0;
  const netLttCents = lttCents - lttRebateCents;
  const cashToCloseCents = downCents + netLttCents + pstCents;
  // The mortgage lawyer fee only applies when there is a mortgage.
  if (loanCents <= 0) {
    for (let k = closingItems.length - 1; k >= 0; k--) {
      if (closingItems[k].key === "mortgageLegal") closingItems.splice(k, 1);
    }
  }
  const closingCostsCents = closingItems.reduce(function (sum, item) { return sum + item.cents; }, 0);
  const rebate = newBuild
    ? newHomeRebateCents(preHstCents, rebateOpts)
    : { totalCents: 0, federalCents: 0, provincialCents: 0, hstCents: 0, unsupported: false };
  const hbtcCents = firstTime ? 150000 : 0;
  const fhsaCents = toCents(fhsaRaw);
  const hbpCents = toCents(hbpRaw);
  const hstIncluded = newBuild && raw.hstIncluded === true;
  const hstPayableCents = newBuild && !hstIncluded ? rebate.hstCents : 0;
  // Relief paid after closing does not lower cash to close. It only counts at closing when
  // the builder credits it on the statement of adjustments.
  const builderCredits = newBuild && !hstIncluded && raw.builderCredits === true;
  const hstReliefAtClosingCents = builderCredits ? rebate.totalCents : 0;
  const hstReliefAfterClosingCents = newBuild && !hstIncluded && !builderCredits ? rebate.totalCents : 0;
  const totalCashToCloseCents = downCents + netLttCents + pstCents + closingCostsCents + hstPayableCents - hstReliefAtClosingCents;
  const ownSavingsCents = Math.max(0, totalCashToCloseCents - fhsaCents - hbpCents);

  const annual = rate / 100;
  const freq = FREQUENCIES[frequency];
  let paymentCents;
  if (freq.accelerated) {
    const monthly = roundPaymentCents(mortgageCents, annual, amortization, 12);
    paymentCents = Math.round(monthly / 2);
  } else {
    paymentCents = roundPaymentCents(mortgageCents, annual, amortization, freq.ppy);
  }

  const exactPeriods = freq.accelerated ? null : amortization * freq.ppy;
  const schedule = buildSchedule(mortgageCents, paymentCents, annual, freq.ppy, exactPeriods);
  if (schedule.error === "payment-too-small") {
    return fail([{
      field: "rate",
      message: "At this rate the payment does not cover the interest. Lower the rate and try again.",
    }]);
  }
  if (schedule.error) {
    return fail([{ field: "rate", message: "Those inputs do not produce a mortgage that pays off. Check the rate and the amortization." }]);
  }

  const stressRate = Math.max(annual + 0.02, 0.0525);
  let stressPaymentCents;
  if (freq.accelerated) {
    const monthly = roundPaymentCents(mortgageCents, stressRate, amortization, 12);
    stressPaymentCents = Math.round(monthly / 2);
  } else {
    stressPaymentCents = roundPaymentCents(mortgageCents, stressRate, amortization, freq.ppy);
  }

  let term = null;
  if (termRaw != null) {
    const wanted = termRaw * freq.ppy;
    let principal = 0;
    let interest = 0;
    let payments = 0;
    let balance = mortgageCents;
    for (const year of schedule.years) {
      if (payments >= wanted) break;
      const take = Math.min(year.payments, wanted - payments);
      if (take === year.payments) {
        principal += year.principalCents;
        interest += year.interestCents;
        payments += year.payments;
        balance = year.balanceCents;
      } else {
        const share = take / year.payments;
        principal += Math.round(year.principalCents * share);
        interest += Math.round(year.interestCents * share);
        payments += take;
        balance = Math.max(0, mortgageCents - principal);
      }
    }
    term = {
      years: termRaw,
      payments,
      principalCents: principal,
      interestCents: interest,
      balanceCents: balance,
      paidOff: balance === 0,
    };
  }

  return {
    ok: true,
    priceCents,
    downCents,
    rate,
    amortization,
    frequency,
    firstTime,
    newBuild,
    highRatio,
    loanCents,
    premiumRate,
    premiumCents,
    premiumProduct,
    mortgageCents,
    pstCents,
    lttCents,
    lttRebateCents,
    netLttCents,
    cashToCloseCents,
    closingItems: closingItems,
    closingCostsCents: closingCostsCents,
    rebate: rebate,
    hstIncluded: hstIncluded,
    hstPayableCents: hstPayableCents,
    builderCredits: builderCredits,
    hstReliefAtClosingCents: hstReliefAtClosingCents,
    hstReliefAfterClosingCents: hstReliefAfterClosingCents,
    hbtcCents: hbtcCents,
    fhsaCents: fhsaCents,
    hbpCents: hbpCents,
    hbpYearlyCents: Math.round(hbpCents / 15),
    totalCashToCloseCents: totalCashToCloseCents,
    ownSavingsCents: ownSavingsCents,
    paymentCents,
    paymentLabel: freq.label,
    paymentsPerYear: freq.ppy,
    accelerated: freq.accelerated,
    stressRate,
    stressPaymentCents,
    schedule,
    term,
  };
}

function fieldError(form, name, message) {
  const input = form.elements[name];
  const slot = form.querySelector('[data-error-for="' + name + '"]');
  if (input) input.setAttribute("aria-invalid", message ? "true" : "false");
  if (slot) slot.textContent = message || "";
}

function clearErrors(form) {
  ["price", "down", "rate", "amortization", "frequency", "term", "legal", "mortgageLegal", "disbursements", "titleInsurance", "inspection", "appraisal", "adjustments", "moving", "fhsa", "hbp"].forEach(function (name) {
    fieldError(form, name, "");
  });
}

function readForm(form) {
  const downMode = form.querySelector('input[name="downMode"]:checked');
  return {
    price: form.elements.price.value,
    down: form.elements.down.value,
    downMode: downMode ? downMode.value : "dollars",
    rate: form.elements.rate.value,
    amortization: form.elements.amortization.value,
    frequency: form.elements.frequency.value,
    term: form.elements.term.value.trim(),
    firstTime: form.elements.firstTime.checked,
    newBuild: form.elements.newBuild.checked,
    hstIncluded: form.elements.hstIncluded.checked,
    inWindow: form.elements.inWindow.checked,
    builderCredits: form.elements.builderCredits.checked,
    legal: form.elements.legal.value,
    mortgageLegal: form.elements.mortgageLegal.value,
    disbursements: form.elements.disbursements.value,
    titleInsurance: form.elements.titleInsurance.value,
    inspection: form.elements.inspection.value,
    appraisal: form.elements.appraisal.value,
    adjustments: form.elements.adjustments.value,
    moving: form.elements.moving.value,
    fhsa: form.elements.fhsa.value,
    hbp: form.elements.hbp.value,
  };
}

function closingHtml(result) {
  const r = result.rebate;
  let h = "<h3>Closing costs</h3><dl class=\"mc-dl\">" +
    "<div><dt>Down payment</dt><dd>" + formatCAD(result.downCents) + "</dd></div>" +
    "<div><dt>Ontario land transfer tax" + (result.lttRebateCents ? ", after the first-time refund of " + formatCAD(result.lttRebateCents) : "") + "</dt><dd>" + formatCAD(result.netLttCents) + "</dd></div>" +
    (result.pstCents ? "<div><dt>Ontario 8% tax on the insurance premium</dt><dd>" + formatCAD(result.pstCents) + "</dd></div>" : "") +
    result.closingItems.map(function (item) {
      return "<div><dt>" + item.label + "</dt><dd>" + formatCAD(item.cents) + "</dd></div>";
    }).join("");
  if (result.hstPayableCents) {
    h += "<div><dt>HST on the new home, 13%</dt><dd>" + formatCAD(result.hstPayableCents) + "</dd></div>";
    if (result.hstReliefAtClosingCents) {
      h += "<div><dt>New-home HST relief the builder credits at closing (estimate)</dt><dd>-" + formatCAD(result.hstReliefAtClosingCents) + "</dd></div>";
    }
  }
  h += "</dl>";
  if (result.hstReliefAfterClosingCents) {
    h += "<dl class=\"mc-dl\"><div><dt>May come back to you after closing: new-home HST relief (estimate, not taken off cash to close)</dt><dd>" + formatCAD(result.hstReliefAfterClosingCents) + "</dd></div></dl>";
  }
  if (result.lttRebateCents) {
    h += "<p class=\"mc-note\">Land transfer tax before the first-time buyer refund is " + formatCAD(result.lttCents) + ".</p>";
  }
  if (result.newBuild) {
    if (r.unsupported) {
      h += "<p class=\"mc-note\">New-home HST relief is not estimated at $1,500,000 or more. Ask the builder and your lawyer.</p>";
    } else {
      h += "<p class=\"mc-note\">HST on this price is about " + formatCAD(r.hstCents) + ". Federal part of the relief: " + formatCAD(r.federalCents) + ". Ontario part: " + formatCAD(r.provincialCents) + ". Many builders quote prices with HST included and keep the relief. If yours does, tick the HST box above, and the calculator works back to the price before HST. Part of the relief is paid to you after closing, and the Ontario new home payment is expected to start in early 2027, so it is not taken off the cash you need on closing day unless your builder credits it. If your builder does, tick the builder credit box above. Confirm in writing who receives the relief. Ontario land transfer tax is figured on the price without HST, so your lawyer's number can differ.</p>";
    }
  }
  if (result.hbtcCents) {
    h += "<p class=\"mc-note\">Not counted above: the federal First-Time Home Buyers' Tax Credit is worth up to " + formatCAD(result.hbtcCents) + " ($10,000 at 15%). You claim it on your tax return, after closing.</p>";
  }
  return h;
}

function savingsHtml(result) {
  if (!result.fhsaCents && !result.hbpCents) return "";
  let h = "<dl class=\"mc-dl\">";
  if (result.fhsaCents) h += "<div><dt>From your FHSA</dt><dd>" + formatCAD(result.fhsaCents) + "</dd></div>";
  if (result.hbpCents) h += "<div><dt>From your RRSP, Home Buyers' Plan</dt><dd>" + formatCAD(result.hbpCents) + "</dd></div>";
  h += "<div><dt>Still to come from other savings</dt><dd>" + formatCAD(result.ownSavingsCents) + "</dd></div></dl>";
  if (result.hbpCents) {
    h += "<p class=\"mc-note\">You repay the Home Buyers' Plan to your RRSP over 15 years, about " + formatCAD(result.hbpYearlyCents) + " a year. If your first withdrawal is from 2026 to 2028, repayment does not start until the fifth year after the withdrawal (a 2026 withdrawal starts repaying in 2031).</p>";
  }
  if (result.hbpCents > 6000000) h += "<p class=\"mc-note\">The Home Buyers' Plan limit is $60,000 per person.</p>";
  if (result.fhsaCents > 4000000) h += "<p class=\"mc-note\">The FHSA lifetime contribution limit is $40,000 per person.</p>";
  return h;
}

function resultHtml(result) {
  const years = result.schedule.years;
  const payoffPayments = result.schedule.payoffPayments;
  const fullPayments = result.amortization * result.paymentsPerYear;
  const lastGap = result.schedule.finalPaymentCents - result.paymentCents;
  let payoffNote = "";
  if (!result.accelerated && lastGap !== 0) {
    payoffNote += "<p class=\"mc-note\">The last payment is " + formatCAD(result.schedule.finalPaymentCents) + " so the balance ends at zero. Cent rounding on each payment's interest moves that last payment by " + formatCAD(Math.abs(lastGap)) + ".</p>";
  }
  if (result.accelerated && payoffPayments < fullPayments) {
    const whole = Math.floor(payoffPayments / result.paymentsPerYear);
    const extra = payoffPayments % result.paymentsPerYear;
    payoffNote += "<p class=\"mc-note\">Accelerated bi-weekly pays half of the monthly payment every two weeks, which is one extra monthly payment a year. This mortgage pays off in " +
      whole + (whole === 1 ? " year" : " years") +
      (extra ? " and " + extra + " payments" : "") +
      " (" + payoffPayments.toLocaleString("en-CA") + " payments), sooner than the " + result.amortization + "-year amortization.</p>";
  }

  let insuranceNote;
  if (result.premiumCents === 0) {
    insuranceNote = "No default insurance. The down payment is 20% or more.";
  } else if (result.premiumProduct === "cmhc-home-start") {
    insuranceNote = "CMHC Home Start schedule, " + (result.premiumRate * 100).toFixed(2) + "% of the loan, for a 30-year insured amortization. The premium is added to the mortgage. Sagen and Canada Guaranty publish their own rates. Your lender chooses the insurer.";
  } else {
    insuranceNote = "CMHC Purchase schedule, " + (result.premiumRate * 100).toFixed(2) + "% of the loan. The premium is added to the mortgage. Sagen and Canada Guaranty publish their own rates. Your lender chooses the insurer.";
  }

  let termBlock = "";
  if (result.term) {
    termBlock = "<h3>After a " + result.term.years + "-year term</h3>" +
      "<dl class=\"mc-dl\">" +
      "<div><dt>Principal paid</dt><dd>" + formatCAD(result.term.principalCents) + "</dd></div>" +
      "<div><dt>Interest paid</dt><dd>" + formatCAD(result.term.interestCents) + "</dd></div>" +
      "<div><dt>Balance remaining</dt><dd>" + formatCAD(result.term.balanceCents) + "</dd></div>" +
      "</dl>" +
      (result.term.paidOff ? "<p class=\"mc-note\">The mortgage is paid off before the end of that term.</p>" : "") +
      "<p class=\"mc-note\">This assumes the same rate for the whole term. A renewal rate can be different.</p>";
  }

  const rows = years.map(function (year) {
    const width = result.mortgageCents === 0 ? 0 : Math.max(0, Math.round(year.balanceCents / result.mortgageCents * 100));
    return "<tr>" +
      "<td>" + year.year + "</td>" +
      "<td>" + formatCAD(year.principalCents) + "</td>" +
      "<td>" + formatCAD(year.interestCents) + "</td>" +
      "<td>" + formatCAD(year.balanceCents) + "</td>" +
      "<td class=\"mc-bar-cell\"><span class=\"mc-bar\" aria-hidden=\"true\"><span class=\"mc-bar__fill\" style=\"width:" + width + "%\"></span></span></td>" +
      "</tr>";
  }).join("");

  const pstRow = result.pstCents
    ? "<div><dt>Ontario tax on the insurance</dt><dd>" + formatCAD(result.pstCents) + "</dd></div>"
    : "";

  return (
    "<p class=\"mc-kicker\">Payment</p>" +
    "<p class=\"mc-pay\" id=\"mc-pay\">" + formatCAD(result.paymentCents) + "</p>" +
    "<p class=\"mc-pay-label\">" + result.paymentLabel + ", principal and interest</p>" +
    payoffNote +
    "<dl class=\"mc-dl\">" +
    "<div><dt>Total mortgage, including insurance</dt><dd>" + formatCAD(result.mortgageCents) + "</dd></div>" +
    "<div><dt>Insurance premium</dt><dd>" + formatCAD(result.premiumCents) + "</dd></div>" +
    "<div><dt>Ontario land transfer tax</dt><dd>" + formatCAD(result.netLttCents) + "</dd></div>" +
    pstRow +
    "</dl>" +
    closingHtml(result) +
    "<h3>Monthly payment and cash to close</h3>" +
    "<dl class=\"mc-dl mc-dl--total\">" +
    "<div><dt>Payment, " + result.paymentLabel + "</dt><dd>" + formatCAD(result.paymentCents) + "</dd></div>" +
    "<div><dt>Cash to close</dt><dd id=\"mc-cash\">" + formatCAD(result.totalCashToCloseCents) + "</dd></div>" +
    "</dl>" +
    savingsHtml(result) +
    "<p class=\"mc-note\">" + insuranceNote + "</p>" +
    "<p class=\"mc-note\">Cash to close is the down payment, plus land transfer tax after any refund, plus the 8% Ontario tax on the insurance premium, plus the closing costs above, plus HST on a new home, minus any HST relief your builder credits at closing. Relief paid to you after closing is shown on its own line and is not taken off. Your lawyer will give you the exact figure.</p>" +
    "<h3>Stress test, for information</h3>" +
    "<p>Federally regulated lenders qualify you at <strong>" + formatRate(result.stressRate) + "</strong>, the higher of your rate plus 2 percentage points or 5.25%. You would not pay that rate. The payment at the qualifying rate would be <strong>" + formatCAD(result.stressPaymentCents) + "</strong> " + result.paymentLabel + ".</p>" +
    termBlock +
    "<details class=\"mc-schedule\">" +
    "<summary>Amortization summary</summary>" +
    "<p class=\"mc-note\">Interest over the life of this estimate is " + formatCAD(result.schedule.totalInterestCents) + ". The bar shows the balance left at the end of each year.</p>" +
    "<div class=\"mc-table-wrap\">" +
    "<table class=\"mc-table\">" +
    "<caption class=\"visually-hidden\">Year by year principal, interest, and balance</caption>" +
    "<thead><tr><th scope=\"col\">Year</th><th scope=\"col\">Principal</th><th scope=\"col\">Interest</th><th scope=\"col\">Balance</th><th scope=\"col\"><span class=\"visually-hidden\">Balance remaining</span></th></tr></thead>" +
    "<tbody>" + rows + "</tbody>" +
    "</table></div></details>"
  );
}

function render(form, output, moveFocus) {
  clearErrors(form);
  const result = calculate(readForm(form));
  output.classList.remove("mc-output--error");
  if (!result.ok) {
    output.classList.add("mc-output--error");
    const items = result.errors.map(function (err) {
      if (err.field) fieldError(form, err.field, err.message);
      return "<li>" + err.message + "</li>";
    }).join("");
    output.innerHTML = "<h2 id=\"mc-result-title\">This estimate needs a change</h2><ul class=\"mc-errors\">" + items + "</ul>";
  } else {
    output.innerHTML = "<h2 id=\"mc-result-title\">Your estimate</h2>" + resultHtml(result) +
      "<p class=\"mc-disclaimer\">An estimate, not a mortgage offer. Jonathan Wallace is a REALTOR®, not a lender. Confirm the figures with your lender or mortgage broker and your real estate lawyer.</p>";
  }
  const sticky = document.getElementById("mc-sticky");
  if (sticky) {
    if (!result.ok) {
      sticky.innerHTML = "Needs a change <strong>See why</strong>";
    } else {
      const freqName = {
      monthly: "Monthly",
      "semi-monthly": "Semi-monthly",
      "bi-weekly": "Bi-weekly",
      "accelerated-bi-weekly": "Accelerated",
      weekly: "Weekly",
    };
    sticky.innerHTML = (freqName[result.frequency] || "Payment") + " <strong>" + formatCAD(result.paymentCents) + "</strong>";
    }
  }
  if (moveFocus) {
    const title = document.getElementById("mc-result-title");
    if (title) {
      title.setAttribute("tabindex", "-1");
      title.focus();
    }
  }
}

function setDownMode(form, mode) {
  const radio = form.querySelector('input[name="downMode"][value="' + mode + '"]');
  if (radio) radio.checked = true;
  const label = form.querySelector("[data-down-label]");
  const input = form.elements.down;
  if (mode === "percent") {
    if (label) label.textContent = "Down payment (%)";
    input.setAttribute("aria-describedby", "down-help");
    input.step = "0.01";
  } else {
    if (label) label.textContent = "Down payment ($)";
    input.step = "1";
  }
}

function convertDown(form, previousMode, nextMode) {
  if (previousMode === nextMode) return;
  const price = parseNumber(form.elements.price.value);
  const down = parseNumber(form.elements.down.value);
  if (Number.isFinite(price) && price > 0 && Number.isFinite(down)) {
    if (nextMode === "percent") {
      form.elements.down.value = (Math.round(down / price * 10000) / 100).toString();
    } else {
      form.elements.down.value = String(Math.round(price * down / 100));
    }
  }
  setDownMode(form, nextMode);
}

const SAMPLES = {
  conventional: {
    price: "625000",
    down: "20",
    downMode: "percent",
    rate: "5",
    amortization: "25",
    frequency: "monthly",
    term: "",
    firstTime: false,
    newBuild: false,
  },
  insured: {
    price: "600000",
    down: "35000",
    downMode: "dollars",
    rate: "5",
    amortization: "25",
    frequency: "monthly",
    term: "5",
    firstTime: false,
    newBuild: false,
  },
  newBuild: {
    price: "699000",
    down: "44900",
    downMode: "dollars",
    rate: "5",
    amortization: "30",
    frequency: "monthly",
    term: "",
    firstTime: true,
    newBuild: true,
  },
  firstTime: {
    price: "450000",
    down: "5",
    downMode: "percent",
    rate: "5",
    amortization: "30",
    frequency: "monthly",
    term: "",
    firstTime: true,
    newBuild: false,
  },
};

function applySample(form, key) {
  const sample = SAMPLES[key];
  form.elements.price.value = sample.price;
  form.elements.down.value = sample.down;
  form.elements.rate.value = sample.rate;
  form.elements.amortization.value = sample.amortization;
  form.elements.frequency.value = sample.frequency;
  form.elements.term.value = sample.term;
  form.elements.firstTime.checked = sample.firstTime;
  form.elements.newBuild.checked = sample.newBuild;
  form.elements.hstIncluded.checked = false;
  form.elements.inWindow.checked = !windowHasPassed();
  form.elements.builderCredits.checked = false;
  setDownMode(form, sample.downMode);
}

function init() {
  const form = document.getElementById("mc-form");
  const output = document.getElementById("mc-output");
  if (!form || !output) return;

  let downMode = "percent";
  setDownMode(form, downMode);
  if (windowHasPassed()) {
    form.elements.inWindow.checked = false;
    const note = document.getElementById("window-help");
    if (note) note.textContent = "That signing window ended on March 31, 2027, so this box starts unticked. Tick it only if your builder agreement was signed inside the window.";
  }
  form.addEventListener("submit", function (event) {
    event.preventDefault();
    render(form, output, true);
  });
  form.addEventListener("input", function (event) {
    if (event.target && event.target.name === "downMode") {
      const next = event.target.value;
      convertDown(form, downMode, next);
      downMode = next;
    }
    render(form, output, false);
  });
  form.querySelectorAll("[data-sample]").forEach(function (button) {
    button.addEventListener("click", function () {
      applySample(form, button.getAttribute("data-sample"));
      const selected = form.querySelector('input[name="downMode"]:checked');
      downMode = selected ? selected.value : "dollars";
      render(form, output, true);
    });
  });
  render(form, output, false);
}

if (typeof document !== "undefined") {
  if (document.readyState === "loading") document.addEventListener("DOMContentLoaded", init);
  else init();
}
