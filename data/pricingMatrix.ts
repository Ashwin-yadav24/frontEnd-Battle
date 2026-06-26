// ─────────────────────────────────────────────────────────────
//  pricingMatrix.ts  —  Single source of truth for all pricing
// ─────────────────────────────────────────────────────────────

export type Currency = "USD" | "INR" | "EUR";
export type Billing  = "monthly" | "annual";

export interface PlanDef {
  id:          string;
  name:        string;
  /** Base price in USD — ALL other values are derived */
  baseUSD:     number;
  tagline:     string;
  features:    string[];
  highlighted: boolean;
  cta:         string;
}

// ── Base prices (USD) ──────────────────────────────────────────
export const pricingMatrix: Record<string, number> = {
  starter:    10,
  pro:        25,
  enterprise: 80,
};

// ── Currency rates (relative to USD) ──────────────────────────
export const currencyRates: Record<Currency, number> = {
  USD: 1,
  INR: 83,
  EUR: 0.92,
};

// ── Annual discount ────────────────────────────────────────────
export const ANNUAL_DISCOUNT = 0.8; // 20% off

// ── Currency display helpers ───────────────────────────────────
export const currencySymbols: Record<Currency, string> = {
  USD: "$",
  INR: "₹",
  EUR: "€",
};

export const currencyLabels: Record<Currency, string> = {
  USD: "🇺🇸 USD — US Dollar",
  INR: "🇮🇳 INR — Indian Rupee",
  EUR: "🇪🇺 EUR — Euro",
};

// ── Plan definitions ───────────────────────────────────────────
export const PLANS: PlanDef[] = [
  {
    id:       "starter",
    name:     "Starter",
    baseUSD:  pricingMatrix.starter,
    tagline:  "Perfect for small teams exploring AI automation.",
    features: [
      "5 AI Agents",
      "10,000 workflow runs / month",
      "Basic analytics dashboard",
      "Email support (48 h SLA)",
      "99.5% uptime SLA",
      "Community access",
    ],
    highlighted: false,
    cta:         "Start Free",
  },
  {
    id:       "pro",
    name:     "Pro",
    baseUSD:  pricingMatrix.pro,
    tagline:  "For growing teams that need power and flexibility.",
    features: [
      "25 AI Agents",
      "100,000 workflow runs / month",
      "Advanced analytics & reporting",
      "Priority support (4 h SLA)",
      "Custom integrations (500+)",
      "99.9% uptime SLA",
      "Team collaboration tools",
    ],
    highlighted: true,
    cta:         "Start Pro Trial",
  },
  {
    id:       "enterprise",
    name:     "Enterprise",
    baseUSD:  pricingMatrix.enterprise,
    tagline:  "Unlimited scale for mission-critical operations.",
    features: [
      "Unlimited AI Agents",
      "Unlimited workflow runs",
      "Enterprise analytics & BI",
      "Dedicated success manager",
      "On-premise / private cloud",
      "99.99% uptime SLA",
      "SSO, RBAC, audit logs",
      "Custom contracts & MSA",
    ],
    highlighted: false,
    cta:         "Contact Sales",
  },
];
