"use client";

import { useState, useCallback, memo } from "react";
import { FEATURES } from "@/data/features";

export interface FeatureGridProps {
  activeIndex: number;
  onActiveChange: (i: number) => void;
}

const FeatureGrid = memo(function FeatureGrid({ activeIndex, onActiveChange }: FeatureGridProps) {
  return (
    <div
      role="list"
      aria-label="AI features"
      style={{
        display:               "grid",
        gridTemplateColumns:   "repeat(2, 1fr)",
        gap:                   "1.25rem",
      }}
    >
      {FEATURES.map((f, i) => (
        <FeatureCard
          key={f.id}
          feature={f}
          index={i}
          isActive={activeIndex === i}
          onClick={onActiveChange}
        />
      ))}
    </div>
  );
});

export default FeatureGrid;

/* ── Individual card ─────────────────────────────────────────── */
interface CardProps {
  feature:  (typeof FEATURES)[0];
  index:    number;
  isActive: boolean;
  onClick:  (i: number) => void;
}

const FeatureCard = memo(function FeatureCard({ feature, index, isActive, onClick }: CardProps) {
  const [hovered, setHovered] = useState(false);
  const active = isActive || hovered;

  const handleClick = useCallback(() => onClick(index), [onClick, index]);
  const handleEnter = useCallback(() => setHovered(true),  []);
  const handleLeave = useCallback(() => setHovered(false), []);

  return (
    <article
      role="listitem"
      id={`feature-card-${feature.id}`}
      aria-label={feature.title}
      tabIndex={0}
      onClick={handleClick}
      onMouseEnter={handleEnter}
      onMouseLeave={handleLeave}
      onKeyDown={(e) => e.key === "Enter" && handleClick()}
      style={{
        position:   "relative",
        padding:    "28px",
        borderRadius: 20,
        border:     `1px solid ${active ? "rgba(255,200,1,0.4)" : "var(--clr-border)"}`,
        background: active ? "rgba(255,200,1,0.05)" : "var(--clr-surface)",
        backdropFilter: "blur(12px)",
        cursor:     "pointer",
        transition: "border-color 200ms ease-out, background 200ms ease-out, transform 200ms ease-out, box-shadow 200ms ease-out",
        transform:  hovered ? "translateY(-4px) scale(1.01)" : "none",
        boxShadow:  active ? "0 0 0 1px rgba(255,200,1,0.15), 0 12px 40px rgba(0,0,0,0.3)" : "none",
        animation:  `fadeSlideUp 0.5s ${index * 0.08}s ease both`,
        minHeight:  200,
        display:    "flex",
        flexDirection: "column",
        outline:    "none",
        willChange: "transform",
        overflow:   "hidden",
      }}
    >
      {/* Shimmer top edge when active */}
      {active && (
        <div aria-hidden="true" style={{
          position:   "absolute",
          top:        0, left: 0, right: 0,
          height:     2,
          background: "linear-gradient(90deg, var(--clr-accent-y), var(--clr-accent-o), var(--clr-accent-y))",
          backgroundSize: "200% 100%",
          animation:  "shimmer 2.5s linear infinite",
        }} />
      )}

      {/* Header */}
      <div style={{ display: "flex", alignItems: "flex-start", justifyContent: "space-between", marginBottom: 16 }}>
        {/* Icon */}
        <div style={{
          width:        52,
          height:       52,
          borderRadius: 14,
          background:   active ? "rgba(255,200,1,0.15)" : "rgba(17,76,90,0.6)",
          display:      "flex",
          alignItems:   "center",
          justifyContent: "center",
          fontSize:     "1.6rem",
          transition:   "background 200ms ease-out",
          animation:    hovered ? "iconBounce 0.5s ease" : "none",
          flexShrink:   0,
        }}>
          {feature.icon}
        </div>

        {/* Badge */}
        {feature.badge && (
          <span style={{
            fontSize:   "0.65rem",
            fontWeight: 700,
            letterSpacing: "0.08em",
            padding:    "4px 10px",
            borderRadius: 99,
            background: active ? "rgba(255,200,1,0.15)" : "rgba(17,76,90,0.7)",
            color:      active ? "var(--clr-accent-y)" : "var(--clr-text-dim)",
            border:     `1px solid ${active ? "rgba(255,200,1,0.35)" : "var(--clr-border)"}`,
            transition: "all 200ms ease-out",
          }}>
            {feature.badge}
          </span>
        )}
      </div>

      {/* Text */}
      <h3 style={{
        fontFamily:  "var(--font-heading)",
        fontSize:    "1.05rem",
        fontWeight:  700,
        color:       active ? "var(--clr-text)" : "var(--clr-secondary)",
        marginBottom: 8,
        transition:  "color 200ms ease-out",
      }}>
        {feature.title}
      </h3>
      <p style={{
        fontSize:   "0.875rem",
        color:      "var(--clr-text-muted)",
        lineHeight: 1.65,
        flex:       1,
      }}>
        {feature.description}
      </p>

      {/* Stat */}
      {feature.stat && (
        <div style={{
          marginTop:  16,
          display:    "flex",
          alignItems: "baseline",
          gap:        6,
        }}>
          <span style={{
            fontFamily:  "var(--font-heading)",
            fontSize:    "1.4rem",
            fontWeight:  800,
            color:       active ? "var(--clr-accent-y)" : "var(--clr-text-muted)",
            transition:  "color 200ms",
          }}>{feature.stat}</span>
          <span style={{ fontSize: "0.75rem", color: "var(--clr-text-dim)" }}>{feature.statLabel}</span>
        </div>
      )}

      {/* Active arrow */}
      <div style={{
        marginTop:  12,
        fontSize:   "0.78rem",
        fontWeight: 600,
        color:      "var(--clr-accent-y)",
        transition: "opacity 200ms, transform 200ms",
        opacity:    active ? 1 : 0,
        transform:  active ? "translateX(0)" : "translateX(-8px)",
      }}>
        Explore feature →
      </div>
    </article>
  );
});
