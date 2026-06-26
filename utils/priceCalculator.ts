import {
  Currency,
  Billing,
  currencyRates,
  currencySymbols,
  ANNUAL_DISCOUNT,
} from "@/data/pricingMatrix";

/**
 * Core price formula — matches spec exactly:
 *   Monthly: baseUSD × currencyRate
 *   Annual:  baseUSD × currencyRate × 12 × 0.8
 */
export function calcPrice(
  baseUSD: number,
  currency: Currency,
  billing: Billing
): number {
  const rate = currencyRates[currency];
  return billing === "monthly"
    ? baseUSD * rate
    : baseUSD * rate * 12 * ANNUAL_DISCOUNT;
}

/**
 * Per-month equivalent for annual plans (for display).
 * baseUSD × currencyRate × 0.8
 */
export function calcMonthlyEquiv(baseUSD: number, currency: Currency): number {
  return baseUSD * currencyRates[currency] * ANNUAL_DISCOUNT;
}

/**
 * Format a number as a locale-aware price string.
 * Rounds to nearest integer; uses Indian locale for INR (lakh notation).
 */
export function formatPrice(amount: number, currency: Currency): string {
  const sym    = currencySymbols[currency];
  const locale = currency === "INR" ? "en-IN" : "en-US";
  const rounded = Math.round(amount);
  return `${sym}${rounded.toLocaleString(locale)}`;
}
