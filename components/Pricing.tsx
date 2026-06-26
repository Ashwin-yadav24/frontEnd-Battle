"use client";

import { useState, useCallback, memo } from "react";
import { ChevronDown } from "lucide-react";
import { Currency, Billing, PLANS, currencyLabels } from "@/data/pricingMatrix";
import PricingCard from "./PricingCard";

const CURRENCIES: Currency[] = ["USD", "INR", "EUR"];

/**
 * Pricing section — controls live here. PricingCard components are
 * isolated with React.memo so only price text updates on change.
 * Navbar / Hero / other sections are NEVER re-rendered.
 */
const Pricing = memo(function Pricing() {
  const [billing,        setBilling]        = useState<Billing>("monthly");
  const [currency,       setCurrency]       = useState<Currency>("USD");
  const [dropdownOpen,   setDropdownOpen]   = useState(false);

  const handleBillingMonthly = useCallback(() => setBilling("monthly"), []);
  const handleBillingAnnual  = useCallback(() => setBilling("annual"),  []);
  const handleDropdownToggle = useCallback(() => setDropdownOpen((o) => !o), []);

  const handleCurrencySelect = useCallback((c: Currency) => {
    setCurrency(c);
    setDropdownOpen(false);
  }, []);

  return (
    <section
      id="pricing"
      className="section"
      aria-labelledby="pricing-heading"
      style={{ position: "relative", overflow: "hidden" }}
    >
      {/* Background accent */}
      <div aria-hidden="true" style={{
        position:   "absolute",
        top:        "50%", left: "50%",
        transform:  "translate(-50%,-50%)",
        width:      900,
        height:     900,
        borderRadius: "50%",
        background: "radial-gradient(circle, rgba(255,200,1,0.04) 0%, transparent 65%)",
        pointerEvents: "none",
      }} />

      <div className="container" style={{ position: "relative", zIndex: 1 }}>
        {/* Header */}
        <div style={{ textAlign: "center", maxWidth: 580, margin: "0 auto 48px" }}>
          <p className="section-label"><span aria-hidden="true">✦</span> Pricing</p>
          <h2
            id="pricing-heading"
            style={{
              fontFamily:   "var(--font-heading)",
              fontSize:     "clamp(1.8rem, 4vw, 2.9rem)",
              fontWeight:   800,
              letterSpacing:"-0.04em",
              marginBottom: 14,
            }}
          >
            Simple, transparent pricing
          </h2>
          <p style={{ color: "var(--clr-text-muted)", fontSize: "1.05rem" }}>
            No hidden fees. No per-seat surprises. Scale confidently.
          </p>
        </div>

        {/* Controls */}
        <div style={{
          display:        "flex",
          alignItems:     "center",
          justifyContent: "center",
          gap:            12,
          marginBottom:   48,
          flexWrap:       "wrap",
        }}>
          {/* Monthly / Annual toggle */}
          <div
            role="group"
            aria-label="Billing cycle"
            style={{
              display:    "flex",
              background: "var(--clr-surface)",
              border:     "1px solid var(--clr-border)",
              borderRadius: 12,
              padding:    4,
            }}
          >
            {(["monthly", "annual"] as Billing[]).map((cycle) => {
              const active = billing === cycle;
              return (
                <button
                  key={cycle}
                  id={`billing-${cycle}`}
                  aria-pressed={active}
                  onClick={cycle === "monthly" ? handleBillingMonthly : handleBillingAnnual}
                  style={{
                    padding:      "10px 22px",
                    borderRadius: 8,
                    border:       "none",
                    cursor:       "pointer",
                    fontWeight:   600,
                    fontSize:     "0.875rem",
                    transition:   "all 250ms ease",
                    background:   active ? "linear-gradient(135deg,var(--clr-accent-y),var(--clr-accent-o))" : "transparent",
                    color:        active ? "#172B36" : "var(--clr-text-muted)",
                    position:     "relative",
                    whiteSpace:   "nowrap",
                  }}
                >
                  {cycle === "monthly" ? "Monthly" : "Annual"}
                  {cycle === "annual" && (
                    <span style={{
                      marginLeft: 6,
                      fontSize:   "0.62rem",
                      fontWeight: 800,
                      padding:    "2px 6px",
                      borderRadius: 4,
                      background: active ? "rgba(23,43,54,0.25)" : "rgba(255,200,1,0.15)",
                      color:      active ? "#172B36" : "var(--clr-accent-y)",
                    }}>
                      -20%
                    </span>
                  )}
                </button>
              );
            })}
          </div>

          {/* Currency dropdown */}
          <div style={{ position: "relative" }}>
            <button
              id="currency-selector"
              aria-haspopup="listbox"
              aria-expanded={dropdownOpen}
              aria-label={`Select currency: ${currency}`}
              onClick={handleDropdownToggle}
              style={{
                display:    "flex",
                alignItems: "center",
                gap:        8,
                padding:    "10px 16px",
                background: "var(--clr-surface)",
                border:     `1px solid ${dropdownOpen ? "rgba(255,200,1,0.4)" : "var(--clr-border)"}`,
                borderRadius: 12,
                cursor:     "pointer",
                color:      "var(--clr-text)",
                fontWeight: 600,
                fontSize:   "0.875rem",
                minWidth:   140,
                transition: "border-color 200ms",
              }}
            >
              <span style={{ flex: 1, textAlign: "left" }}>{currencyLabels[currency].split("—")[0].trim()}</span>
              <ChevronDown
                size={16}
                aria-hidden="true"
                style={{
                  transition: "transform 250ms ease",
                  transform:  dropdownOpen ? "rotate(180deg)" : "none",
                  flexShrink: 0,
                }}
              />
            </button>

            {dropdownOpen && (
              <ul
                role="listbox"
                aria-label="Currency options"
                style={{
                  position:   "absolute",
                  top:        "calc(100% + 6px)",
                  left:       0, right: 0,
                  background: "rgba(23,43,54,0.98)",
                  border:     "1px solid rgba(255,200,1,0.3)",
                  borderRadius: 12,
                  overflow:   "hidden",
                  zIndex:     50,
                  boxShadow:  "0 12px 40px rgba(0,0,0,0.5)",
                  animation:  "priceFlip 0.2s ease both",
                  listStyle:  "none",
                }}
              >
                {CURRENCIES.map((c) => {
                  const sel = currency === c;
                  return (
                    <li key={c} role="option" aria-selected={sel}>
                      <button
                        id={`currency-${c}`}
                        onClick={() => handleCurrencySelect(c)}
                        style={{
                          width:      "100%",
                          padding:    "11px 16px",
                          background: sel ? "rgba(255,200,1,0.1)" : "transparent",
                          border:     "none",
                          cursor:     "pointer",
                          color:      sel ? "var(--clr-accent-y)" : "var(--clr-secondary)",
                          fontWeight: sel ? 700 : 500,
                          fontSize:   "0.875rem",
                          textAlign:  "left",
                          display:    "flex",
                          justifyContent: "space-between",
                          alignItems: "center",
                          transition: "background 150ms",
                        }}
                        onMouseEnter={(e) => {
                          if (!sel) (e.currentTarget as HTMLElement).style.background = "rgba(217,232,226,0.06)";
                        }}
                        onMouseLeave={(e) => {
                          if (!sel) (e.currentTarget as HTMLElement).style.background = "transparent";
                        }}
                      >
                        {currencyLabels[c]}
                        {sel && <span aria-hidden="true">✓</span>}
                      </button>
                    </li>
                  );
                })}
              </ul>
            )}
          </div>
        </div>

        {/* Cards */}
        <div style={{
          display:               "grid",
          gridTemplateColumns:   "repeat(auto-fit, minmax(280px, 1fr))",
          gap:                   "1.5rem",
          alignItems:            "center",
        }}>
          {PLANS.map((plan, i) => (
            <PricingCard
              key={plan.id}
              plan={plan}
              currency={currency}
              billing={billing}
              index={i}
            />
          ))}
        </div>

        {/* Footnote */}
        <p style={{
          textAlign:  "center",
          marginTop:  32,
          fontSize:   "0.82rem",
          color:      "var(--clr-text-dim)",
        }}>
          All plans include a 14-day free trial · No credit card required
        </p>
      </div>
    </section>
  );
});

export default Pricing;
