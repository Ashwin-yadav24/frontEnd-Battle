"use client";

import { memo } from "react";
import { ArrowRight, Play } from "lucide-react";

/* ── Floating dashboard mockup ─────────────────────────────── */
const DashboardMockup = memo(function DashboardMockup() {
  return (
    <div
      className="hero-dashboard-shell"
      aria-hidden="true"
      style={{
        position:  "relative",
        width:     "100%",
        maxWidth:  520,
        margin:    "0 auto",
        perspective: 1000,
        transformStyle: "preserve-3d",
      }}
    >
      {/* Outer glow */}
      <div style={{
        position:  "absolute",
        inset:     "-24px",
        borderRadius: 32,
        background: "radial-gradient(ellipse at 50% 50%, rgba(255,200,1,0.12) 0%, transparent 70%)",
        filter:    "blur(20px)",
        pointerEvents: "none",
      }} />

      {/* Main card */}
      <div className="glass hero-dashboard-card" style={{ padding: 24, borderRadius: 20 }}>
        {/* Top bar */}
        <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between", marginBottom: 20 }}>
          <div style={{ display: "flex", gap: 6 }}>
            {["#ff5f57","#febc2e","#28c840"].map((c) => (
              <div key={c} style={{ width: 10, height: 10, borderRadius: "50%", background: c }} />
            ))}
          </div>
          <div style={{
            padding:    "4px 12px",
            borderRadius: 99,
            background: "rgba(255,200,1,0.12)",
            border:     "1px solid rgba(255,200,1,0.3)",
            fontSize:   "0.7rem",
            color:      "var(--clr-accent-y)",
            fontWeight: 600,
          }}>
            ● LIVE
          </div>
        </div>

        {/* Stat row */}
        <div style={{ display: "grid", gridTemplateColumns: "repeat(3,1fr)", gap: 12, marginBottom: 20 }}>
          {[
            { label: "Tasks Automated", value: "48,291", delta: "+12%" },
            { label: "Cost Saved",      value: "$63.4K", delta: "+8%" },
            { label: "Agents Active",   value: "24",     delta: "+3" },
          ].map((s) => (
            <div key={s.label} style={{
              background: "rgba(17,76,90,0.5)",
              border:     "1px solid var(--clr-border)",
              borderRadius: 12,
              padding:    "12px 10px",
            }}>
              <div style={{ fontSize: "0.65rem", color: "var(--clr-text-dim)", marginBottom: 4 }}>{s.label}</div>
              <div style={{ fontFamily: "var(--font-heading)", fontSize: "1.1rem", fontWeight: 700, color: "var(--clr-text)" }}>{s.value}</div>
              <div style={{ fontSize: "0.65rem", color: "#22c55e", marginTop: 2 }}>{s.delta} ↑</div>
            </div>
          ))}
        </div>

        {/* Chart bars */}
        <div style={{ marginBottom: 20 }}>
          <div style={{ fontSize: "0.72rem", color: "var(--clr-text-dim)", marginBottom: 10 }}>Workflow Executions (7d)</div>
          <div style={{ display: "flex", alignItems: "flex-end", gap: 6, height: 60 }}>
            {[40, 65, 45, 80, 55, 90, 75].map((h, i) => (
              <div key={i} style={{ flex: 1, display: "flex", flexDirection: "column", justifyContent: "flex-end", height: "100%" }}>
                <div style={{
                  height:       `${h}%`,
                  borderRadius: "4px 4px 0 0",
                  background:   i === 5
                    ? "linear-gradient(180deg,var(--clr-accent-y),var(--clr-accent-o))"
                    : "rgba(17,76,90,0.8)",
                  transition:   "height 0.3s ease",
                }} />
              </div>
            ))}
          </div>
        </div>

        {/* Agent list */}
        <div style={{ display: "flex", flexDirection: "column", gap: 8 }}>
          {[
            { name: "Data Sync Agent",    status: "Running",  pct: 78 },
            { name: "Email Parser Agent", status: "Running",  pct: 54 },
            { name: "CRM Updater",        status: "Idle",     pct: 0 },
          ].map((a) => (
            <div key={a.name} style={{
              display:    "flex",
              alignItems: "center",
              gap:        10,
              padding:    "8px 10px",
              borderRadius: 8,
              background: "rgba(17,76,90,0.4)",
            }}>
              <div style={{
                width:        8, height: 8,
                borderRadius: "50%",
                background:   a.status === "Running" ? "#22c55e" : "#64748b",
                flexShrink:   0,
                animation:    a.status === "Running" ? "pulseGlow 2s ease-in-out infinite" : "none",
                boxShadow:    a.status === "Running" ? "0 0 6px #22c55e" : "none",
              }} />
              <span style={{ flex: 1, fontSize: "0.75rem", color: "var(--clr-text-muted)" }}>{a.name}</span>
              {a.pct > 0 && (
                <div style={{ display: "flex", alignItems: "center", gap: 6 }}>
                  <div style={{
                    width: 48, height: 4, borderRadius: 99,
                    background: "var(--clr-border)",
                    overflow: "hidden",
                  }}>
                    <div style={{
                      height: "100%", width: `${a.pct}%`, borderRadius: 99,
                      background: "linear-gradient(90deg,var(--clr-accent-y),var(--clr-accent-o))",
                    }} />
                  </div>
                  <span style={{ fontSize: "0.65rem", color: "var(--clr-text-dim)" }}>{a.pct}%</span>
                </div>
              )}
              <span style={{ fontSize: "0.65rem", color: a.status === "Running" ? "#22c55e" : "var(--clr-text-dim)" }}>{a.status}</span>
            </div>
          ))}
        </div>
      </div>

      {/* Floating badges */}
      <div style={{
        position:   "absolute",
        top:        -16,
        right:      -16,
        background: "linear-gradient(135deg,var(--clr-accent-y),var(--clr-accent-o))",
        color:      "#172B36",
        borderRadius: 12,
        padding:    "8px 14px",
        fontSize:   "0.75rem",
        fontWeight: 800,
        boxShadow:  "0 8px 24px rgba(255,200,1,0.35)",
      }}>
        63% Cost Saved 🎯
      </div>

      <div style={{
        position:   "absolute",
        bottom:     -12,
        left:       -12,
        background: "var(--clr-surface-2)",
        border:     "1px solid var(--clr-border-2)",
        borderRadius: 12,
        padding:    "8px 14px",
        fontSize:   "0.75rem",
        color:      "var(--clr-text-muted)",
        backdropFilter: "blur(12px)",
      }}>
        🤖 24 agents online
      </div>
    </div>
  );
});

/* ── CSS particles ─────────────────────────────────────────── */
const PARTICLES = [
  { size: 5,  top: "20%", left: "15%", delay: "0s",    dur: "4s"  },
  { size: 3,  top: "60%", left: "8%",  delay: "1.2s",  dur: "5s"  },
  { size: 6,  top: "35%", right: "12%", delay: "0.6s", dur: "6s"  },
  { size: 4,  top: "75%", right: "20%", delay: "2s",   dur: "4.5s"},
  { size: 3,  top: "50%", left: "45%", delay: "1s",    dur: "5.5s"},
  { size: 5,  top: "15%", right: "35%", delay: "1.8s", dur: "3.8s"},
];

/* ── Hero ──────────────────────────────────────────────────── */
const Hero = memo(function Hero() {
  return (
    <section
      id="hero"
      aria-label="Hero — AI-powered workflow automation"
      style={{
        position:  "relative",
        minHeight: "100vh",
        display:   "flex",
        alignItems: "center",
        overflow:  "hidden",
        paddingTop: 96, // navbar height
      }}
    >
      {/* ── Background ─── */}
      <div aria-hidden="true" style={{ position: "absolute", inset: 0, pointerEvents: "none" }}>
        {/* Blobs */}
        {[
          { color: "rgba(255,200,1,0.16)", size: 600, top: "10%", left: "5%",  anim: "blobDrift1 14s ease-in-out infinite" },
          { color: "rgba(255,153,50,0.12)", size: 500, top: "50%", right: "5%", anim: "blobDrift2 18s ease-in-out infinite" },
          { color: "rgba(17,76,90,0.9)",   size: 400, bottom: "5%", left: "40%", anim: "blobDrift3 22s ease-in-out infinite" },
        ].map((b, i) => (
          <div key={i} style={{
            position:     "absolute",
            width:        b.size,
            height:       b.size,
            borderRadius: "50%",
            background:   `radial-gradient(circle, ${b.color} 0%, transparent 70%)`,
            filter:       "blur(70px)",
            animation:    b.anim,
            top:          b.top,
            left:         (b as Record<string,unknown>).left as string,
            right:        (b as Record<string,unknown>).right as string,
            bottom:       (b as Record<string,unknown>).bottom as string,
          }} />
        ))}

        {/* ── 3D Perspective Grid Runway ── */}
        <div style={{
          position:   "absolute",
          bottom:     "-10%",
          left:       "-20%",
          right:      "-20%",
          height:     "70%",
          transformOrigin: "50% 100%",
          animation:  "grid3dScroll 4s linear infinite",
          willChange: "transform",
        }}>
          <div style={{
            width:           "100%",
            height:          "100%",
            backgroundImage: "linear-gradient(rgba(255,200,1,0.09) 1px, transparent 1px), linear-gradient(90deg, rgba(255,200,1,0.09) 1px, transparent 1px)",
            backgroundSize:  "80px 80px",
            maskImage:       "linear-gradient(to top, rgba(0,0,0,0.7) 0%, transparent 100%)",
            WebkitMaskImage: "linear-gradient(to top, rgba(0,0,0,0.7) 0%, transparent 100%)",
          }} />
        </div>

        {/* ── 3D Orbiting Ring (left side) ── */}
        <div style={{
          position:  "absolute",
          top:       "25%",
          left:      "3%",
          width:     280,
          height:    280,
          display:   "flex",
          alignItems: "center",
          justifyContent: "center",
          pointerEvents: "none",
        }}>
          {/* Outer ring */}
          <div style={{
            position:     "absolute",
            width:        "100%",
            height:       "100%",
            borderRadius: "50%",
            border:       "1.5px solid rgba(255,200,1,0.2)",
            boxShadow:    "0 0 20px rgba(255,200,1,0.08) inset",
            animation:    "ringRotate 12s linear infinite",
            willChange:   "transform",
          }} />
          {/* Inner ring */}
          <div style={{
            position:     "absolute",
            width:        "65%",
            height:       "65%",
            borderRadius: "50%",
            border:       "1px solid rgba(255,153,50,0.25)",
            animation:    "ringRotate 8s linear infinite reverse",
            willChange:   "transform",
          }} />
          {/* Orbiting dot 1 */}
          <div style={{ position: "absolute", width: "100%", height: "100%", animation: "orbit 8s linear infinite", willChange: "transform" }}>
            <div style={{ width: 8, height: 8, borderRadius: "50%", background: "var(--clr-accent-y)", boxShadow: "0 0 12px rgba(255,200,1,0.7)", marginTop: -4 }} />
          </div>
          {/* Orbiting dot 2 */}
          <div style={{ position: "absolute", width: "65%", height: "65%", animation: "orbit 5s linear infinite reverse", willChange: "transform" }}>
            <div style={{ width: 6, height: 6, borderRadius: "50%", background: "var(--clr-accent-o)", boxShadow: "0 0 8px rgba(255,153,50,0.6)", marginTop: -3 }} />
          </div>
          {/* Center dot */}
          <div style={{ width: 10, height: 10, borderRadius: "50%", background: "rgba(255,200,1,0.4)", boxShadow: "0 0 20px rgba(255,200,1,0.4)" }} />
        </div>

        {/* ── 3D Floating Wireframe Cube (right side) ── */}
        <div style={{
          position:    "absolute",
          top:         "20%",
          right:       "2%",
          width:       100,
          height:      100,
          perspective: 300,
          pointerEvents: "none",
        }}>
          <div style={{
            position:        "relative",
            width:           "100%",
            height:          "100%",
            transformStyle:  "preserve-3d",
            animation:       "rotateFree 20s linear infinite",
            willChange:      "transform",
          }}>
            {/* Cube faces — wireframe only via border */}
            {[
              { transform: "translateZ(50px)" },
              { transform: "translateZ(-50px)" },
              { transform: "rotateY(90deg) translateZ(50px)" },
              { transform: "rotateY(-90deg) translateZ(50px)" },
              { transform: "rotateX(90deg) translateZ(50px)" },
              { transform: "rotateX(-90deg) translateZ(50px)" },
            ].map((face, i) => (
              <div key={i} style={{
                position:      "absolute",
                inset:         0,
                border:        "1px solid rgba(255,200,1,0.3)",
                borderRadius:  4,
                background:    "rgba(255,200,1,0.015)",
                transform:     face.transform,
                backdropFilter: "blur(2px)",
              }} />
            ))}
          </div>
        </div>

        {/* ── 3D Tetrahedron / diamond bottom-left ── */}
        <div style={{
          position:    "absolute",
          bottom:      "18%",
          left:        "8%",
          width:       60,
          height:      60,
          perspective: 200,
          pointerEvents: "none",
        }}>
          <div style={{
            width:          "100%",
            height:         "100%",
            transformStyle: "preserve-3d",
            animation:      "rotateY3d 14s linear infinite",
            willChange:     "transform",
          }}>
            {[0,60,120,180,240,300].map((deg, i) => (
              <div key={i} style={{
                position:   "absolute",
                top:        "50%",
                left:       "50%",
                width:      40,
                height:     40,
                marginTop:  -20,
                marginLeft: -20,
                border:     "1px solid rgba(255,153,50,0.4)",
                borderRadius: 4,
                transform:  `rotateZ(${deg}deg) translateX(20px) rotateY(${deg}deg)`,
                background: "rgba(255,153,50,0.03)",
              }} />
            ))}
          </div>
        </div>

        {/* Vignette */}
        <div style={{
          position:   "absolute",
          inset:      0,
          background: "radial-gradient(ellipse 80% 70% at 50% 50%, transparent 30%, var(--clr-bg) 100%)",
        }} />

        {/* Particles */}
        {PARTICLES.map((p, i) => (
          <div key={i} style={{
            position:     "absolute",
            width:        p.size,
            height:       p.size,
            borderRadius: "50%",
            background:   "var(--clr-accent-y)",
            top:          p.top,
            left:         (p as Record<string,unknown>).left as string,
            right:        (p as Record<string,unknown>).right as string,
            opacity:      0.5,
            animation:    `particleFloat ${p.dur} ${p.delay} ease-in-out infinite`,
          }} />
        ))}
      </div>

      <div className="container" style={{ position: "relative", zIndex: 10, width: "100%" }}>
        <div style={{
          display:             "grid",
          gridTemplateColumns: "1fr 1fr",
          gap:                 "4rem",
          alignItems:          "center",
        }} className="hero-grid">

          {/* ── Left ── */}
          <div>
            {/* Badge */}
            <div style={{
              display:     "inline-flex",
              alignItems:  "center",
              gap:         8,
              background:  "rgba(255,200,1,0.1)",
              border:      "1px solid rgba(255,200,1,0.3)",
              borderRadius: 99,
              padding:     "6px 16px",
              marginBottom: 24,
              animation:   "fadeSlideUp 0.5s 0s ease both",
            }}>
              <span style={{ fontSize: "0.65rem", fontWeight: 800, color: "var(--clr-accent-y)", letterSpacing: "0.1em" }}>✦ NEW</span>
              <span style={{ width: 1, height: 12, background: "rgba(255,200,1,0.3)" }} />
              <span style={{ fontSize: "0.78rem", color: "var(--clr-text-muted)", fontWeight: 500 }}>
                AI Powered Workflow Automation
              </span>
            </div>

            {/* Heading */}
            <h1 style={{
              fontFamily:  "var(--font-heading)",
              fontSize:    "clamp(2.6rem, 5.5vw, 4.5rem)",
              fontWeight:  800,
              lineHeight:  1.05,
              letterSpacing: "-0.045em",
              marginBottom: 24,
              animation:   "fadeSlideUp 0.6s 0.08s ease both",
            }}>
              Automate{" "}
              <span className="grad-text">Everything.</span>
              <br />
              Scale Beyond{" "}
              <span style={{ color: "var(--clr-text-muted)" }}>Limits.</span>
            </h1>

            {/* Sub-heading */}
            <p style={{
              fontSize:    "clamp(1rem, 1.6vw, 1.2rem)",
              color:       "var(--clr-text-muted)",
              lineHeight:  1.75,
              maxWidth:    500,
              marginBottom: 40,
              animation:   "fadeSlideUp 0.6s 0.16s ease both",
            }}>
              Build intelligent AI workflows that eliminate repetitive work and
              accelerate business growth.
            </p>

            {/* CTAs */}
            <div style={{
              display:   "flex",
              gap:       12,
              flexWrap:  "wrap",
              animation: "fadeSlideUp 0.6s 0.24s ease both",
            }}>
              <a
                href="#pricing"
                id="hero-cta-start"
                className="btn btn-primary"
                style={{ fontSize: "0.95rem", padding: "14px 28px" }}
              >
                Start Free <ArrowRight size={16} aria-hidden="true" />
              </a>
              <a
                href="#testimonials"
                id="hero-cta-demo"
                className="btn btn-ghost"
                style={{ fontSize: "0.95rem", padding: "14px 28px" }}
              >
                <Play size={16} aria-hidden="true" /> Book Demo
              </a>
            </div>

            {/* Trust strip */}
            <p style={{
              marginTop: 32,
              fontSize:  "0.8rem",
              color:     "var(--clr-text-dim)",
              animation: "fadeSlideUp 0.6s 0.32s ease both",
            }}>
              ✓ No credit card &nbsp;·&nbsp; ✓ 14-day free trial &nbsp;·&nbsp; ✓ SOC 2 certified
            </p>
          </div>

          {/* ── Right — Dashboard ── */}
          <div style={{ animation: "fadeSlideUp 0.8s 0.2s ease both" }} className="hero-right">
            <DashboardMockup />
          </div>
        </div>
      </div>

      {/* Bottom fade */}
      <div aria-hidden="true" style={{
        position:   "absolute",
        bottom:     0, left: 0, right: 0,
        height:     180,
        background: "linear-gradient(to top, var(--clr-bg), transparent)",
        pointerEvents: "none",
      }} />

      <style>{`
        .hero-grid  { grid-template-columns: 1fr 1fr; }
        .hero-right { display: block; }
        @media (max-width: 900px) {
          .hero-grid  { grid-template-columns: 1fr !important; text-align: center; }
          .hero-right { display: none !important; }
        }
      `}</style>
    </section>
  );
});

export default Hero;
