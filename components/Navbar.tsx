"use client";

import { useState, useEffect, memo } from "react";
import { Menu, X, Zap } from "lucide-react";

const NAV_LINKS = [
  { label: "Home",         href: "#" },
  { label: "Features",     href: "#features" },
  { label: "Pricing",      href: "#pricing" },
  { label: "Testimonials", href: "#testimonials" },
  { label: "Contact",      href: "#contact" },
];

const Navbar = memo(function Navbar() {
  const [scrolled,  setScrolled]  = useState(false);
  const [menuOpen,  setMenuOpen]  = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24);
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  // Lock body scroll when mobile menu is open
  useEffect(() => {
    document.body.style.overflow = menuOpen ? "hidden" : "";
    return () => { document.body.style.overflow = ""; };
  }, [menuOpen]);

  return (
    <>
      <header
        role="banner"
        aria-label="Site navigation"
        style={{
          position:        "fixed",
          inset:           "0 0 auto 0",
          zIndex:          100,
          transition:      "background 300ms ease, border-color 300ms ease, box-shadow 300ms ease",
          background:      scrolled ? "rgba(23,43,54,0.88)" : "transparent",
          backdropFilter:  scrolled ? "blur(20px) saturate(1.5)" : "none",
          WebkitBackdropFilter: scrolled ? "blur(20px) saturate(1.5)" : "none",
          borderBottom:    scrolled ? "1px solid var(--clr-border)" : "1px solid transparent",
          boxShadow:       scrolled ? "0 4px 32px rgba(0,0,0,0.3)" : "none",
          animation:       "navFade 0.5s ease both",
        }}
      >
        <div
          className="container"
          style={{
            display:        "flex",
            alignItems:     "center",
            justifyContent: "space-between",
            height:         72,
          }}
        >
          {/* Logo */}
          <a
            href="#"
            aria-label="NeuronFlow AI — go to homepage"
            style={{ display: "flex", alignItems: "center", gap: 10, textDecoration: "none" }}
          >
            <div
              style={{
                width:        36,
                height:       36,
                borderRadius: 10,
                background:   "linear-gradient(135deg,var(--clr-accent-y),var(--clr-accent-o))",
                display:      "flex",
                alignItems:   "center",
                justifyContent: "center",
                flexShrink:   0,
              }}
            >
              <Zap size={18} color="#172B36" strokeWidth={2.5} aria-hidden="true" />
            </div>
            <span
              style={{
                fontFamily:    "var(--font-heading)",
                fontWeight:    700,
                fontSize:      "1.05rem",
                letterSpacing: "-0.04em",
                color:         "var(--clr-text)",
              }}
            >
              NeuronFlow{" "}
              <span style={{ color: "var(--clr-accent-y)" }}>AI</span>
            </span>
          </a>

          {/* Desktop nav */}
          <nav aria-label="Primary navigation" className="desktop-nav">
            <ul
              style={{
                display:    "flex",
                gap:        "2rem",
                listStyle:  "none",
                alignItems: "center",
              }}
            >
              {NAV_LINKS.map((link) => (
                <li key={link.label}>
                  <a
                    href={link.href}
                    style={{
                      color:          "var(--clr-text-muted)",
                      fontSize:       "0.875rem",
                      fontWeight:     500,
                      transition:     "color 150ms ease",
                      whiteSpace:     "nowrap",
                    }}
                    onMouseEnter={(e) => ((e.currentTarget as HTMLAnchorElement).style.color = "var(--clr-text)")}
                    onMouseLeave={(e) => ((e.currentTarget as HTMLAnchorElement).style.color = "var(--clr-text-muted)")}
                  >
                    {link.label}
                  </a>
                </li>
              ))}
            </ul>
          </nav>

          {/* Desktop CTA */}
          <div style={{ display: "flex", alignItems: "center", gap: 12 }} className="desktop-nav">
            <a
              href="#pricing"
              style={{ color: "var(--clr-text-muted)", fontSize: "0.875rem", fontWeight: 500, transition: "color 150ms" }}
              onMouseEnter={(e) => ((e.currentTarget as HTMLElement).style.color = "var(--clr-text)")}
              onMouseLeave={(e) => ((e.currentTarget as HTMLElement).style.color = "var(--clr-text-muted)")}
            >
              Sign In
            </a>
            <a
              href="#pricing"
              id="nav-cta"
              className="btn btn-primary"
              style={{ padding: "10px 20px", fontSize: "0.875rem" }}
            >
              Start Free
            </a>
          </div>

          {/* Mobile hamburger */}
          <button
            id="mobile-menu-toggle"
            className="mobile-only"
            onClick={() => setMenuOpen((o) => !o)}
            aria-label={menuOpen ? "Close navigation menu" : "Open navigation menu"}
            aria-expanded={menuOpen}
            aria-controls="mobile-menu"
            style={{
              display:        "none",
              background:     "none",
              border:         "1px solid var(--clr-border-2)",
              borderRadius:   8,
              width:          40,
              height:         40,
              alignItems:     "center",
              justifyContent: "center",
              color:          "var(--clr-text)",
              transition:     "background 150ms",
            }}
          >
            {menuOpen
              ? <X size={20} aria-hidden="true" />
              : <Menu size={20} aria-hidden="true" />}
          </button>
        </div>
      </header>

      {/* Mobile slide-down menu */}
      <div
        id="mobile-menu"
        role="dialog"
        aria-modal="true"
        aria-label="Navigation menu"
        className="mobile-only"
        style={{
          position:    "fixed",
          inset:       "72px 0 0 0",
          zIndex:      99,
          background:  "rgba(23,43,54,0.97)",
          backdropFilter: "blur(24px)",
          display:     "none",
          flexDirection: "column",
          padding:     "24px",
          gap:         4,
          overflowY:   "auto",
          transition:  "opacity 300ms ease",
          opacity:     menuOpen ? 1 : 0,
          pointerEvents: menuOpen ? "auto" : "none",
        }}
      >
        {NAV_LINKS.map((link, i) => (
          <a
            key={link.label}
            href={link.href}
            onClick={() => setMenuOpen(false)}
            style={{
              display:       "block",
              padding:       "14px 0",
              borderBottom:  "1px solid var(--clr-border)",
              color:         "var(--clr-text-muted)",
              fontSize:      "1rem",
              fontWeight:    500,
              transition:    "color 150ms",
              animationDelay: `${i * 50}ms`,
            }}
          >
            {link.label}
          </a>
        ))}
        <a
          href="#pricing"
          onClick={() => setMenuOpen(false)}
          className="btn btn-primary"
          style={{ marginTop: 24, padding: "14px", fontSize: "1rem", borderRadius: 12 }}
        >
          Start Free
        </a>
      </div>

      <style>{`
        @media (max-width: 767px) {
          .desktop-nav { display: none !important; }
          .mobile-only  { display: flex !important; }
          #mobile-menu  { display: flex !important; }
        }
      `}</style>
    </>
  );
});

export default Navbar;
