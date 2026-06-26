"use client";

import { useState, useRef, useEffect, memo, useCallback } from "react";
import { Plus } from "lucide-react";
import { FAQ_ITEMS } from "@/data/features";

const FAQ = memo(function FAQ() {
  const [openId, setOpenId] = useState<string | null>(null);

  const handleToggle = useCallback((id: string) => {
    setOpenId((cur) => (cur === id ? null : id));
  }, []);

  return (
    <section id="faq" className="section" aria-labelledby="faq-heading">
      <div className="container" style={{ maxWidth: 740 }}>
        {/* Header */}
        <div style={{ textAlign: "center", marginBottom: 56 }}>
          <p className="section-label"><span aria-hidden="true">✦</span> FAQ</p>
          <h2
            id="faq-heading"
            style={{
              fontFamily:   "var(--font-heading)",
              fontSize:     "clamp(1.8rem, 4vw, 2.9rem)",
              fontWeight:   800,
              letterSpacing:"-0.04em",
            }}
          >
            Frequently asked questions
          </h2>
        </div>

        {/* Items */}
        <div
          role="list"
          style={{ display: "flex", flexDirection: "column", gap: "0.75rem" }}
        >
          {FAQ_ITEMS.map((item, i) => (
            <FAQItem
              key={item.id}
              item={item}
              isOpen={openId === item.id}
              onToggle={handleToggle}
              animDelay={i * 0.06}
            />
          ))}
        </div>

        {/* Bottom CTA */}
        <div
          id="contact"
          style={{
            marginTop:   48,
            textAlign:   "center",
            padding:     "32px",
            borderRadius: 16,
            border:      "1px solid var(--clr-border)",
            background:  "var(--clr-surface)",
          }}
        >
          <p style={{ color: "var(--clr-secondary)", marginBottom: 12, fontSize: "0.95rem" }}>
            Still have questions? Our team is happy to help.
          </p>
          <a
            href="mailto:hello@neuronflow.ai"
            id="faq-contact-link"
            style={{
              display:    "inline-flex",
              alignItems: "center",
              gap:        6,
              color:      "var(--clr-accent-y)",
              fontWeight: 600,
              fontSize:   "0.9rem",
              transition: "gap 200ms ease",
            }}
            onMouseEnter={(e) => ((e.currentTarget as HTMLElement).style.gap = "12px")}
            onMouseLeave={(e) => ((e.currentTarget as HTMLElement).style.gap = "6px")}
          >
            Contact support →
          </a>
        </div>
      </div>
    </section>
  );
});

export default FAQ;

/* ── FAQ Item ────────────────────────────────────────────────── */
interface FAQItemProps {
  item:       (typeof FAQ_ITEMS)[0];
  isOpen:     boolean;
  onToggle:   (id: string) => void;
  animDelay:  number;
}

const FAQItem = memo(function FAQItem({ item, isOpen, onToggle, animDelay }: FAQItemProps) {
  const contentRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const el = contentRef.current;
    if (!el) return;
    el.style.maxHeight = isOpen ? el.scrollHeight + "px" : "0px";
  }, [isOpen]);

  const handleToggle = useCallback(() => onToggle(item.id), [onToggle, item.id]);

  return (
    <div
      role="listitem"
      style={{
        borderRadius: 14,
        border:      `1px solid ${isOpen ? "rgba(255,200,1,0.3)" : "var(--clr-border)"}`,
        background:  isOpen ? "rgba(255,200,1,0.03)" : "var(--clr-surface)",
        overflow:    "hidden",
        transition:  "border-color 250ms ease, background 250ms ease",
        animation:   `fadeSlideUp 0.5s ${animDelay}s ease both`,
      }}
    >
      <button
        id={`faq-${item.id}`}
        aria-expanded={isOpen}
        aria-controls={`faq-panel-${item.id}`}
        onClick={handleToggle}
        style={{
          width:          "100%",
          display:        "flex",
          alignItems:     "center",
          justifyContent: "space-between",
          gap:            16,
          padding:        "20px 24px",
          background:     "none",
          border:         "none",
          textAlign:      "left",
          cursor:         "pointer",
        }}
      >
        <span style={{
          fontFamily:  "var(--font-heading)",
          fontWeight:  700,
          fontSize:    "0.95rem",
          color:       isOpen ? "var(--clr-text)" : "var(--clr-secondary)",
          transition:  "color 250ms ease",
        }}>
          {item.question}
        </span>

        <Plus
          size={20}
          aria-hidden="true"
          style={{
            color:      isOpen ? "var(--clr-accent-y)" : "var(--clr-text-dim)",
            flexShrink: 0,
            transition: "transform 350ms cubic-bezier(0.16,1,0.3,1), color 250ms ease",
            transform:  isOpen ? "rotate(45deg)" : "rotate(0deg)",
          }}
        />
      </button>

      <div
        id={`faq-panel-${item.id}`}
        ref={contentRef}
        role="region"
        aria-labelledby={`faq-${item.id}`}
        style={{
          maxHeight:  "0px",
          overflow:   "hidden",
          transition: "max-height 400ms cubic-bezier(0.16,1,0.3,1)",
        }}
      >
        <p style={{
          padding:    "0 24px 20px",
          fontSize:   "0.9rem",
          color:      "var(--clr-text-muted)",
          lineHeight: 1.8,
        }}>
          {item.answer}
        </p>
      </div>
    </div>
  );
});
