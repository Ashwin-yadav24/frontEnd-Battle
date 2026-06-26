"use client";

import { memo, useMemo, useRef, useEffect, useState } from "react";
import { Check } from "lucide-react";
import { PlanDef, Currency, Billing } from "@/data/pricingMatrix";
import { calcPrice, calcMonthlyEquiv, formatPrice } from "@/utils/priceCalculator";

interface PricingCardProps {
  plan:     PlanDef;
  currency: Currency;
  billing:  Billing;
  index:    number;
}

/**
 * PricingCard is FULLY ISOLATED — it only re-renders when
 * its own props change. The parent passes currency & billing
 * via props; changing them does NOT re-render Navbar/Hero/etc.
 */
const PricingCard = memo(function PricingCard({
  plan, currency, billing, index,
}: PricingCardProps) {
  // Memoize expensive calculations
  const price = useMemo(
    () => calcPrice(plan.baseUSD, currency, billing),
    [plan.baseUSD, currency, billing]
  );

  const monthlyEquiv = useMemo(
    () => billing === "annual" ? calcMonthlyEquiv(plan.baseUSD, currency) : null,
    [plan.baseUSD, currency, billing]
  );

  const displayPrice  = useMemo(() => formatPrice(price, currency),       [price, currency]);
  const displayMonthly = useMemo(
    () => monthlyEquiv != null ? formatPrice(monthlyEquiv, currency) : null,
    [monthlyEquiv, currency]
  );

  // Animate only the price text when it changes
  const priceRef = useRef<HTMLDivElement>(null);
  const prevPrice = useRef<string>("");
  const [animKey, setAnimKey] = useState(0);

  useEffect(() => {
    if (prevPrice.current && prevPrice.current !== displayPrice) {
      setAnimKey((k) => k + 1);
    }
    prevPrice.current = displayPrice;
  }, [displayPrice]);

  const hi = plan.highlighted;

  return (
    <article
      id={`pricing-card-${plan.id}`}
      aria-label={`${plan.name} plan — ${displayPrice} ${billing === "monthly" ? "per month" : "per year"}`}
      style={{
        position:   "relative",
        padding:    "32px 28px",
        borderRadius: 20,
        border:     `${hi ? "1.5" : "1"}px solid ${hi ? "rgba(255,200,1,0.45)" : "var(--clr-border)"}`,
        background: hi
          ? "linear-gradient(160deg, rgba(255,200,1,0.07) 0%, var(--clr-surface) 100%)"
          : "var(--clr-surface)",
        backdropFilter: "blur(14px)",
        display:    "flex",
        flexDirection: "column",
        gap:        20,
        transform:  hi ? "scale(1.03)" : "none",
        boxShadow:  hi ? "0 0 0 1px rgba(255,200,1,0.2), 0 20px 60px rgba(0,0,0,0.35)" : "0 4px 24px rgba(0,0,0,0.15)",
        animation:  `fadeSlideUp 0.5s ${index * 0.1}s ease both`,
        transition: "transform 300ms ease, box-shadow 300ms ease",
        zIndex:     hi ? 1 : 0,
        willChange: "transform",
      }}
      onMouseEnter={(e) => {
        if (!hi) {
          (e.currentTarget as HTMLElement).style.transform = "translateY(-4px)";
          (e.currentTarget as HTMLElement).style.boxShadow = "0 12px 40px rgba(0,0,0,0.3)";
        }
      }}
      onMouseLeave={(e) => {
        if (!hi) {
          (e.currentTarget as HTMLElement).style.transform = "none";
          (e.currentTarget as HTMLElement).style.boxShadow = "0 4px 24px rgba(0,0,0,0.15)";
        }
      }}
    >
      {/* Popular badge */}
      {hi && (
        <div style={{
          position:   "absolute",
          top:        -16,
          left:       "50%",
          transform:  "translateX(-50%)",
          background: "linear-gradient(135deg,var(--clr-accent-y),var(--clr-accent-o))",
          color:      "#172B36",
          fontSize:   "0.68rem",
          fontWeight: 800,
          letterSpacing: "0.08em",
          padding:    "5px 16px",
          borderRadius: 99,
          whiteSpace: "nowrap",
        }}>
          MOST POPULAR
        </div>
      )}

      {/* Plan name */}
      <div>
        <h3 style={{
          fontFamily:  "var(--font-heading)",
          fontSize:    "1.1rem",
          fontWeight:  700,
          color:       hi ? "var(--clr-accent-y)" : "var(--clr-text)",
          marginBottom: 6,
        }}>
          {plan.name}
        </h3>
        <p style={{ fontSize: "0.85rem", color: "var(--clr-text-muted)", lineHeight: 1.55 }}>
          {plan.tagline}
        </p>
      </div>

      {/* Price — only this div re-animates on change */}
      <div ref={priceRef} key={animKey} style={{ animation: "priceFlip 0.3s ease both" }}>
        <div style={{ display: "flex", alignItems: "flex-end", gap: 4, flexWrap: "wrap" }}>
          <span style={{
            fontFamily:    "var(--font-heading)",
            fontSize:      "clamp(2rem, 4vw, 2.8rem)",
            fontWeight:    800,
            color:         "var(--clr-text)",
            lineHeight:    1,
            letterSpacing: "-0.04em",
          }}>
            {displayPrice}
          </span>
          <span style={{ fontSize: "0.85rem", color: "var(--clr-text-muted)", marginBottom: 4 }}>
            {billing === "monthly" ? "/mo" : "/yr"}
          </span>
        </div>

        {billing === "annual" && displayMonthly && (
          <p style={{ fontSize: "0.78rem", color: "var(--clr-accent-y)", marginTop: 4, fontWeight: 500 }}>
            {displayMonthly}/mo · 20% off
          </p>
        )}
        {billing === "monthly" && (
          <p style={{ fontSize: "0.78rem", color: "var(--clr-text-dim)", marginTop: 4 }}>Billed monthly</p>
        )}
      </div>

      {/* Divider */}
      <div style={{
        height:     1,
        background: hi ? "rgba(255,200,1,0.2)" : "var(--clr-border)",
      }} />

      {/* Feature list */}
      <ul style={{ listStyle: "none", display: "flex", flexDirection: "column", gap: 10 }}>
        {plan.features.map((feat) => (
          <li key={feat} style={{ display: "flex", alignItems: "flex-start", gap: 10, fontSize: "0.875rem", color: "var(--clr-secondary)" }}>
            <span style={{
              width:        18, height: 18,
              borderRadius: "50%",
              background:   hi ? "rgba(255,200,1,0.15)" : "rgba(17,76,90,0.8)",
              display:      "flex",
              alignItems:   "center",
              justifyContent: "center",
              flexShrink:   0,
              marginTop:    1,
            }}>
              <Check size={11} color={hi ? "#FFC801" : "var(--clr-text-muted)"} strokeWidth={3} aria-hidden="true" />
            </span>
            {feat}
          </li>
        ))}
      </ul>

      {/* CTA */}
      <a
        href="#hero-cta-start"
        id={`pricing-cta-${plan.id}`}
        className={`btn ${hi ? "btn-primary" : "btn-ghost"}`}
        style={{ marginTop: "auto", padding: "13px", fontSize: "0.9rem", textAlign: "center", display: "block" }}
        aria-label={`${plan.cta} — ${plan.name} plan`}
      >
        {plan.cta}
      </a>
    </article>
  );
});

export default PricingCard;
