"use client";

import { memo } from "react";
import { TRUSTED_COMPANIES } from "@/data/features";

// Duplicate for seamless marquee loop
const DOUBLED = [...TRUSTED_COMPANIES, ...TRUSTED_COMPANIES];

const TrustedBy = memo(function TrustedBy() {
  return (
    <section
      id="trusted"
      aria-label="Trusted by leading companies"
      style={{
        padding:     "48px 0",
        borderTop:   "1px solid var(--clr-border)",
        borderBottom:"1px solid var(--clr-border)",
        overflow:    "hidden",
        background:  "rgba(17,76,90,0.08)",
      }}
    >
      <div className="container" style={{ marginBottom: 20, textAlign: "center" }}>
        <p style={{
          fontSize:      "0.72rem",
          fontWeight:    600,
          letterSpacing: "0.14em",
          textTransform: "uppercase",
          color:         "var(--clr-text-dim)",
        }}>
          Trusted by world-class teams
        </p>
      </div>

      <div style={{ position: "relative", overflow: "hidden" }}>
        {/* Edge fades */}
        {[{ left: 0, dir: "right" }, { right: 0, dir: "left" }].map(({ left, right, dir }) => (
          <div key={dir} aria-hidden="true" style={{
            position:   "absolute",
            top:        0, bottom: 0,
            [left !== undefined ? "left" : "right"]: 0,
            width:      160,
            background: `linear-gradient(to ${dir}, var(--clr-bg), transparent)`,
            zIndex:     2,
            pointerEvents: "none",
          }} />
        ))}

        {/* Marquee track */}
        <div className="anim-marquee" style={{ display: "flex", gap: "2.5rem", width: "max-content" }}>
          {DOUBLED.map((c, i) => (
            <div
              key={`${c.name}-${i}`}
              style={{
                display:    "flex",
                alignItems: "center",
                gap:        10,
                padding:    "10px 20px",
                borderRadius: 10,
                border:     "1px solid var(--clr-border)",
                background: "rgba(17,76,90,0.3)",
                whiteSpace: "nowrap",
                flexShrink: 0,
              }}
            >
              <span style={{ fontSize: "1.1rem", filter: "grayscale(1)", opacity: 0.7 }}>{c.icon}</span>
              <span style={{
                fontFamily:    "var(--font-heading)",
                fontWeight:    700,
                fontSize:      "0.85rem",
                color:         "var(--clr-text-dim)",
                letterSpacing: "-0.02em",
              }}>
                {c.name}
              </span>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
});

export default TrustedBy;
