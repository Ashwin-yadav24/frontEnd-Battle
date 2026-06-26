"use client";

import { useState, memo, useCallback } from "react";
import { useBreakpoint } from "@/hooks/useBreakpoint";
import FeatureGrid from "./FeatureGrid";
import Accordion from "./Accordion";

/**
 * Features section — renders BentoGrid on tablet+ and Accordion on mobile.
 * Shared `activeIndex` ensures the active card stays open on resize.
 */
const Features = memo(function Features() {
  const { isTablet } = useBreakpoint();
  const [activeIndex, setActiveIndex] = useState(0);

  const handleChange = useCallback((i: number) => setActiveIndex(i), []);

  return (
    <section id="features" className="section" aria-labelledby="features-heading">
      <div className="container">
        {/* Header */}
        <div style={{ textAlign: "center", maxWidth: 600, margin: "0 auto 56px" }}>
          <p className="section-label">
            <span aria-hidden="true">✦</span> Features
          </p>
          <h2
            id="features-heading"
            style={{
              fontFamily:   "var(--font-heading)",
              fontSize:     "clamp(1.8rem, 4vw, 2.9rem)",
              fontWeight:   800,
              letterSpacing:"-0.04em",
              marginBottom: 16,
            }}
          >
            Everything your AI stack needs
          </h2>
          <p style={{ color: "var(--clr-text-muted)", fontSize: "1.05rem", lineHeight: 1.7 }}>
            From autonomous agents to enterprise security — one platform, zero complexity.
          </p>
        </div>

        {/* Grid ↔ Accordion */}
        {isTablet
          ? <FeatureGrid activeIndex={activeIndex} onActiveChange={handleChange} />
          : <Accordion   activeIndex={activeIndex} onActiveChange={handleChange} />}
      </div>
    </section>
  );
});

export default Features;
