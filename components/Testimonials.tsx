"use client";

import { memo } from "react";
import { TESTIMONIALS } from "@/data/features";
import { Star } from "lucide-react";

function Stars({ count }: { count: number }) {
  return (
    <div style={{ display: "flex", gap: 3 }} aria-label={`${count} out of 5 stars`}>
      {Array.from({ length: count }).map((_, i) => (
        <Star key={i} size={15} color="#FFC801" fill="#FFC801" aria-hidden="true" />
      ))}
    </div>
  );
}

function Avatar({ name, hue }: { name: string; hue: number }) {
  const initials = name.split(" ").map((n) => n[0]).join("");
  return (
    <div
      aria-hidden="true"
      style={{
        width:        46,
        height:       46,
        borderRadius: "50%",
        background:   `hsl(${hue}, 50%, 32%)`,
        border:       "2px solid rgba(255,200,1,0.3)",
        display:      "flex",
        alignItems:   "center",
        justifyContent: "center",
        fontFamily:   "var(--font-heading)",
        fontWeight:   700,
        fontSize:     "0.85rem",
        color:        "#fff",
        flexShrink:   0,
      }}
    >
      {initials}
    </div>
  );
}

const Testimonials = memo(function Testimonials() {
  return (
    <section
      id="testimonials"
      className="section"
      aria-labelledby="testimonials-heading"
      style={{
        background:  "rgba(17,76,90,0.1)",
        borderTop:   "1px solid var(--clr-border)",
        borderBottom:"1px solid var(--clr-border)",
      }}
    >
      <div className="container">
        {/* Header */}
        <div style={{ textAlign: "center", maxWidth: 520, margin: "0 auto 56px" }}>
          <p className="section-label"><span aria-hidden="true">✦</span> Testimonials</p>
          <h2
            id="testimonials-heading"
            style={{
              fontFamily:   "var(--font-heading)",
              fontSize:     "clamp(1.8rem, 4vw, 2.9rem)",
              fontWeight:   800,
              letterSpacing:"-0.04em",
              marginBottom: 14,
            }}
          >
            Loved by engineering teams
          </h2>
          <p style={{ color: "var(--clr-text-muted)", fontSize: "1rem" }}>
            Thousands of teams run mission-critical AI on NeuronFlow.
          </p>
        </div>

        {/* Cards */}
        <div style={{
          display:               "grid",
          gridTemplateColumns:   "repeat(auto-fit, minmax(280px, 1fr))",
          gap:                   "1.5rem",
        }}>
          {TESTIMONIALS.map((t, i) => (
            <article
              key={t.id}
              id={`testimonial-${t.id}`}
              aria-label={`Testimonial from ${t.name}, ${t.role} at ${t.company}`}
              style={{
                padding:     "28px",
                borderRadius: 20,
                border:      "1px solid var(--clr-border)",
                background:  "var(--clr-surface)",
                backdropFilter: "blur(14px)",
                display:     "flex",
                flexDirection: "column",
                gap:         16,
                animation:   `fadeSlideUp 0.5s ${i * 0.1}s ease both`,
                transition:  "transform 200ms ease-out, box-shadow 200ms ease-out",
                willChange:  "transform",
              }}
              onMouseEnter={(e) => {
                (e.currentTarget as HTMLElement).style.transform = "translateY(-5px) scale(1.01)";
                (e.currentTarget as HTMLElement).style.boxShadow = "0 16px 48px rgba(0,0,0,0.3)";
              }}
              onMouseLeave={(e) => {
                (e.currentTarget as HTMLElement).style.transform = "none";
                (e.currentTarget as HTMLElement).style.boxShadow = "none";
              }}
            >
              <Stars count={t.stars} />

              <blockquote
                style={{
                  fontSize:   "0.95rem",
                  color:      "var(--clr-secondary)",
                  lineHeight: 1.75,
                  fontStyle:  "italic",
                  flex:       1,
                  margin:     0,
                }}
              >
                &ldquo;{t.quote}&rdquo;
              </blockquote>

              <footer style={{ display: "flex", alignItems: "center", gap: 12 }}>
                <Avatar name={t.name} hue={t.hue} />
                <div>
                  <p style={{
                    fontFamily: "var(--font-heading)",
                    fontWeight: 700,
                    fontSize:   "0.9rem",
                    color:      "var(--clr-text)",
                  }}>{t.name}</p>
                  <p style={{ fontSize: "0.78rem", color: "var(--clr-text-dim)" }}>
                    {t.role} · {t.company}
                  </p>
                </div>
              </footer>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
});

export default Testimonials;
