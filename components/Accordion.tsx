"use client";

import { useRef, useEffect, memo, useCallback } from "react";
import { FEATURES } from "@/data/features";
import { ChevronDown } from "lucide-react";

export interface AccordionProps {
  activeIndex: number;
  onActiveChange: (i: number) => void;
}

const Accordion = memo(function Accordion({ activeIndex, onActiveChange }: AccordionProps) {
  return (
    <div
      role="list"
      aria-label="AI features accordion"
      style={{ display: "flex", flexDirection: "column", gap: "0.75rem" }}
    >
      {FEATURES.map((f, i) => (
        <AccordionItem
          key={f.id}
          feature={f}
          index={i}
          isOpen={activeIndex === i}
          onToggle={onActiveChange}
        />
      ))}
    </div>
  );
});

export default Accordion;

/* ── Item ─────────────────────────────────────────────────── */
interface ItemProps {
  feature:  (typeof FEATURES)[0];
  index:    number;
  isOpen:   boolean;
  onToggle: (i: number) => void;
}

const AccordionItem = memo(function AccordionItem({ feature, index, isOpen, onToggle }: ItemProps) {
  const contentRef = useRef<HTMLDivElement>(null);

  // CSS max-height transition — no libraries
  useEffect(() => {
    const el = contentRef.current;
    if (!el) return;
    if (isOpen) {
      el.style.maxHeight = el.scrollHeight + "px";
    } else {
      el.style.maxHeight = "0px";
    }
  }, [isOpen]);

  const handleToggle = useCallback(() => {
    onToggle(isOpen ? -1 : index);
  }, [onToggle, isOpen, index]);

  return (
    <article
      role="listitem"
      style={{
        borderRadius: 14,
        border:       `1px solid ${isOpen ? "rgba(255,200,1,0.35)" : "var(--clr-border)"}`,
        background:   isOpen ? "rgba(255,200,1,0.04)" : "var(--clr-surface)",
        overflow:     "hidden",
        transition:   "border-color 250ms ease, background 250ms ease",
      }}
    >
      {/* Trigger */}
      <button
        id={`accordion-trigger-${feature.id}`}
        aria-expanded={isOpen}
        aria-controls={`accordion-panel-${feature.id}`}
        onClick={handleToggle}
        style={{
          width:       "100%",
          display:     "flex",
          alignItems:  "center",
          justifyContent: "space-between",
          gap:         16,
          padding:     "18px 20px",
          background:  "none",
          border:      "none",
          textAlign:   "left",
          cursor:      "pointer",
        }}
      >
        <div style={{ display: "flex", alignItems: "center", gap: 14 }}>
          {/* Icon */}
          <div style={{
            width:        42,
            height:       42,
            borderRadius: 10,
            background:   isOpen ? "rgba(255,200,1,0.15)" : "rgba(17,76,90,0.7)",
            display:      "flex",
            alignItems:   "center",
            justifyContent: "center",
            fontSize:     "1.2rem",
            flexShrink:   0,
            transition:   "background 250ms ease",
          }}>
            {feature.icon}
          </div>

          <span style={{
            fontFamily:  "var(--font-heading)",
            fontWeight:  700,
            fontSize:    "0.95rem",
            color:       isOpen ? "var(--clr-text)" : "var(--clr-secondary)",
            transition:  "color 250ms ease",
          }}>
            {feature.title}
          </span>
        </div>

        {/* Chevron */}
        <ChevronDown
          size={18}
          aria-hidden="true"
          style={{
            color:      isOpen ? "var(--clr-accent-y)" : "var(--clr-text-dim)",
            flexShrink: 0,
            transition: "transform 350ms cubic-bezier(0.16,1,0.3,1), color 250ms ease",
            transform:  isOpen ? "rotate(180deg)" : "rotate(0deg)",
          }}
        />
      </button>

      {/* Panel */}
      <div
        id={`accordion-panel-${feature.id}`}
        ref={contentRef}
        role="region"
        aria-labelledby={`accordion-trigger-${feature.id}`}
        style={{
          maxHeight:  "0px",
          overflow:   "hidden",
          transition: "max-height 400ms cubic-bezier(0.16,1,0.3,1)",
        }}
      >
        <div style={{ padding: "0 20px 20px 76px" }}>
          <p style={{
            fontSize:   "0.875rem",
            color:      "var(--clr-text-muted)",
            lineHeight: 1.7,
            marginBottom: feature.stat ? 12 : 0,
          }}>
            {feature.description}
          </p>
          {feature.stat && (
            <div style={{ display: "flex", alignItems: "baseline", gap: 6 }}>
              <span style={{
                fontFamily: "var(--font-heading)",
                fontSize:   "1.3rem",
                fontWeight: 800,
                color:      "var(--clr-accent-y)",
              }}>{feature.stat}</span>
              <span style={{ fontSize: "0.75rem", color: "var(--clr-text-dim)" }}>{feature.statLabel}</span>
            </div>
          )}
        </div>
      </div>
    </article>
  );
});
