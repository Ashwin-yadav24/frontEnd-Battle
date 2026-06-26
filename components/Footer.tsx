"use client";

import { useState, memo } from "react";
import { Zap, ArrowRight } from "lucide-react";

/* Inline social SVGs — lucide v0.4+ removed brand icons */
const XIcon = () => (
  <svg width="15" height="15" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
    <path d="M18.244 2.25h3.308l-7.227 8.26 8.502 11.24H16.17l-4.714-6.231-5.401 6.231H2.742l7.73-8.835L1.254 2.25H8.08l4.265 5.633L18.244 2.25Zm-1.161 17.52h1.833L7.084 4.126H5.117L17.083 19.77Z" />
  </svg>
);
const LinkedInIcon = () => (
  <svg width="15" height="15" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
    <path d="M16 8a6 6 0 0 1 6 6v7h-4v-7a2 2 0 0 0-2-2 2 2 0 0 0-2 2v7h-4v-7a6 6 0 0 1 6-6zM2 9h4v12H2z" />
    <circle cx="4" cy="4" r="2" />
  </svg>
);
const GithubIcon = () => (
  <svg width="15" height="15" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
    <path d="M12 2C6.477 2 2 6.484 2 12.017c0 4.425 2.865 8.18 6.839 9.504.5.092.682-.217.682-.483 0-.237-.008-.868-.013-1.703-2.782.605-3.369-1.343-3.369-1.343-.454-1.158-1.11-1.466-1.11-1.466-.908-.62.069-.608.069-.608 1.003.07 1.531 1.032 1.531 1.032.892 1.53 2.341 1.088 2.91.832.092-.647.35-1.088.636-1.338-2.22-.253-4.555-1.113-4.555-4.951 0-1.093.39-1.988 1.029-2.688-.103-.253-.446-1.272.098-2.65 0 0 .84-.27 2.75 1.026A9.564 9.564 0 0 1 12 6.844a9.59 9.59 0 0 1 2.504.337c1.909-1.296 2.747-1.027 2.747-1.027.546 1.379.202 2.398.1 2.651.64.7 1.028 1.595 1.028 2.688 0 3.848-2.339 4.695-4.566 4.943.359.309.678.92.678 1.855 0 1.338-.012 2.419-.012 2.747 0 .268.18.58.688.482A10.019 10.019 0 0 0 22 12.017C22 6.484 17.522 2 12 2z" />
  </svg>
);
const YoutubeIcon = () => (
  <svg width="15" height="15" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
    <path d="M22.54 6.42a2.78 2.78 0 0 0-1.95-1.96C18.88 4 12 4 12 4s-6.88 0-8.59.46A2.78 2.78 0 0 0 1.46 6.42 29 29 0 0 0 1 12a29 29 0 0 0 .46 5.58 2.78 2.78 0 0 0 1.95 1.96C5.12 20 12 20 12 20s6.88 0 8.59-.46a2.78 2.78 0 0 0 1.95-1.96A29 29 0 0 0 23 12a29 29 0 0 0-.46-5.58z" />
    <polygon fill="#172B36" points="9.75 15.02 15.5 12 9.75 8.98 9.75 15.02" />
  </svg>
);

const FOOTER_COLS = [
  {
    title: "Company",
    links: [
      { label: "About",    href: "#" },
      { label: "Careers",  href: "#" },
      { label: "Blog",     href: "#" },
      { label: "Press",    href: "#" },
    ],
  },
  {
    title: "Product",
    links: [
      { label: "AI Agents",    href: "#features" },
      { label: "Automation",   href: "#features" },
      { label: "Analytics",    href: "#features" },
      { label: "Integrations", href: "#" },
    ],
  },
  {
    title: "Resources",
    links: [
      { label: "Documentation", href: "#" },
      { label: "API Reference",  href: "#" },
      { label: "Changelog",     href: "#" },
      { label: "Status",        href: "#" },
    ],
  },
  {
    title: "Legal",
    links: [
      { label: "Privacy Policy",   href: "#" },
      { label: "Terms of Service", href: "#" },
      { label: "Cookie Policy",    href: "#" },
      { label: "GDPR",             href: "#" },
    ],
  },
];

const SOCIAL_LINKS = [
  { icon: XIcon,        label: "Twitter / X", href: "#", id: "social-twitter" },
  { icon: LinkedInIcon, label: "LinkedIn",     href: "#", id: "social-linkedin" },
  { icon: GithubIcon,   label: "GitHub",       href: "#", id: "social-github" },
  { icon: YoutubeIcon,  label: "YouTube",      href: "#", id: "social-youtube" },
];

const Footer = memo(function Footer() {
  const [email,     setEmail]     = useState("");
  const [submitted, setSubmitted] = useState(false);

  function handleNewsletter(e: React.FormEvent) {
    e.preventDefault();
    if (email.trim()) setSubmitted(true);
  }

  return (
    <footer
      id="footer"
      role="contentinfo"
      style={{
        borderTop:   "1px solid var(--clr-border)",
        background:  "rgba(17,43,54,0.7)",
        paddingTop:  "4rem",
        paddingBottom: "2rem",
      }}
    >
      <div className="container">
        {/* Main grid */}
        <div
          style={{
            display:               "grid",
            gridTemplateColumns:   "1.6fr repeat(4, 1fr)",
            gap:                   "2.5rem",
            marginBottom:          "3rem",
          }}
          className="footer-grid"
        >
          {/* Brand + newsletter */}
          <div style={{ display: "flex", flexDirection: "column", gap: 20 }}>
            {/* Logo */}
            <a
              href="#"
              aria-label="NeuronFlow AI homepage"
              style={{ display: "flex", alignItems: "center", gap: 10, textDecoration: "none", width: "fit-content" }}
            >
              <div style={{
                width:        32, height: 32,
                borderRadius: 8,
                background:   "linear-gradient(135deg,var(--clr-accent-y),var(--clr-accent-o))",
                display:      "flex",
                alignItems:   "center",
                justifyContent: "center",
                flexShrink:   0,
              }}>
                <Zap size={16} color="#172B36" strokeWidth={2.5} aria-hidden="true" />
              </div>
              <span style={{
                fontFamily:    "var(--font-heading)",
                fontWeight:    700,
                fontSize:      "1rem",
                letterSpacing: "-0.04em",
                color:         "var(--clr-text)",
              }}>
                NeuronFlow <span style={{ color: "var(--clr-accent-y)" }}>AI</span>
              </span>
            </a>

            <p style={{ fontSize: "0.85rem", color: "var(--clr-text-muted)", lineHeight: 1.7, maxWidth: 220 }}>
              Enterprise AI platform. Deploy agents, automate workflows, scale beyond limits.
            </p>

            {/* Newsletter */}
            <div>
              <p style={{ fontSize: "0.78rem", fontWeight: 600, color: "var(--clr-secondary)", marginBottom: 10 }}>
                Stay in the loop
              </p>
              {submitted ? (
                <p style={{ fontSize: "0.82rem", color: "var(--clr-accent-y)" }}>
                  ✓ You&apos;re subscribed!
                </p>
              ) : (
                <form
                  onSubmit={handleNewsletter}
                  style={{ display: "flex", gap: 6 }}
                  aria-label="Newsletter signup"
                >
                  <input
                    id="newsletter-email"
                    type="email"
                    required
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    placeholder="you@company.com"
                    aria-label="Email address for newsletter"
                    style={{
                      flex:        1,
                      padding:     "9px 12px",
                      borderRadius: 8,
                      border:      "1px solid var(--clr-border-2)",
                      background:  "rgba(17,76,90,0.4)",
                      color:       "var(--clr-text)",
                      fontSize:    "0.82rem",
                      outline:     "none",
                      minWidth:    0,
                    }}
                    onFocus={(e) => ((e.target as HTMLInputElement).style.borderColor = "rgba(255,200,1,0.5)")}
                    onBlur={(e) => ((e.target as HTMLInputElement).style.borderColor = "var(--clr-border-2)")}
                  />
                  <button
                    type="submit"
                    aria-label="Subscribe to newsletter"
                    className="btn btn-primary"
                    style={{ padding: "9px 12px", borderRadius: 8, flexShrink: 0 }}
                  >
                    <ArrowRight size={15} aria-hidden="true" />
                  </button>
                </form>
              )}
            </div>

            {/* Social icons */}
            <div style={{ display: "flex", gap: 8 }}>
              {SOCIAL_LINKS.map(({ icon: Icon, label, href, id }) => (
                <a
                  key={id}
                  href={href}
                  id={id}
                  aria-label={label}
                  style={{
                    width:        36, height: 36,
                    borderRadius: 8,
                    border:       "1px solid var(--clr-border)",
                    background:   "var(--clr-surface)",
                    display:      "flex",
                    alignItems:   "center",
                    justifyContent: "center",
                    color:        "var(--clr-text-muted)",
                    transition:   "all 200ms ease",
                  }}
                  onMouseEnter={(e) => {
                    const el = e.currentTarget as HTMLAnchorElement;
                    el.style.background = "rgba(255,200,1,0.12)";
                    el.style.borderColor = "rgba(255,200,1,0.35)";
                    el.style.color = "var(--clr-accent-y)";
                    el.style.transform = "translateY(-2px)";
                  }}
                  onMouseLeave={(e) => {
                    const el = e.currentTarget as HTMLAnchorElement;
                    el.style.background = "var(--clr-surface)";
                    el.style.borderColor = "var(--clr-border)";
                    el.style.color = "var(--clr-text-muted)";
                    el.style.transform = "none";
                  }}
                >
                  <Icon />
                </a>
              ))}
            </div>
          </div>

          {/* Nav columns */}
          {FOOTER_COLS.map((col) => (
            <nav key={col.title} aria-label={`${col.title} links`}>
              <h3 style={{
                fontFamily:    "var(--font-heading)",
                fontWeight:    700,
                fontSize:      "0.75rem",
                color:         "var(--clr-text)",
                letterSpacing: "0.06em",
                textTransform: "uppercase",
                marginBottom:  "1rem",
              }}>
                {col.title}
              </h3>
              <ul style={{ listStyle: "none", display: "flex", flexDirection: "column", gap: "0.6rem" }}>
                {col.links.map((link) => (
                  <li key={link.label}>
                    <a
                      href={link.href}
                      style={{
                        color:      "var(--clr-text-muted)",
                        fontSize:   "0.875rem",
                        transition: "color 150ms ease",
                      }}
                      onMouseEnter={(e) => ((e.target as HTMLAnchorElement).style.color = "var(--clr-text)")}
                      onMouseLeave={(e) => ((e.target as HTMLAnchorElement).style.color = "var(--clr-text-muted)")}
                    >
                      {link.label}
                    </a>
                  </li>
                ))}
              </ul>
            </nav>
          ))}
        </div>

        {/* Gradient divider */}
        <div style={{
          height:     1,
          background: "linear-gradient(90deg, transparent, rgba(255,200,1,0.4), rgba(255,153,50,0.4), transparent)",
          marginBottom: "2rem",
        }} />

        {/* Bottom bar */}
        <div style={{
          display:        "flex",
          alignItems:     "center",
          justifyContent: "space-between",
          flexWrap:       "wrap",
          gap:            12,
        }}>
          <p style={{ fontSize: "0.8rem", color: "var(--clr-text-dim)" }}>
            © {new Date().getFullYear()} NeuronFlow AI, Inc. All rights reserved.
          </p>
          <div style={{ display: "flex", alignItems: "center", gap: 8 }}>
            <div style={{
              width:        8, height: 8,
              borderRadius: "50%",
              background:   "#22c55e",
              animation:    "pulseGlow 2s ease-in-out infinite",
            }} aria-hidden="true" />
            <span style={{ fontSize: "0.8rem", color: "var(--clr-text-dim)" }}>All systems operational</span>
          </div>
        </div>
      </div>

      <style>{`
        @media (max-width: 1024px) {
          .footer-grid { grid-template-columns: 1fr 1fr !important; gap: 2rem !important; }
        }
        @media (max-width: 600px) {
          .footer-grid { grid-template-columns: 1fr !important; }
        }
      `}</style>
    </footer>
  );
});

export default Footer;
