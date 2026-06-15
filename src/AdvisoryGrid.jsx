import React, { useState, useEffect, useRef } from "react";
import heroBg from "./assets/hero-bg.jpg";
import logoMark from "./assets/logo-mark.png";

/* =========================================================================
   ADVISORY GRID — Credit Ratings, Credit Risk & Capital Advisory
   Design tokens (derived from Advisory Grid logo):
     Navy:    #1B2034
     Deep Blue: #262C4A
     Charcoal: #2C2C2C
     Indigo (accent): #2E3192
     Silver:  #A8A8A8
     Light Grey: #F5F7FA
   Heading font: Playfair Display
   Body font: Inter
   ========================================================================= */

const NAVY = "#1B2034";
const DEEP_BLUE = "#262C4A";
const CHARCOAL = "#2C2C2C";
const GOLD = "#2E3192";
const SILVER = "#A8A8A8";
const LIGHT_GREY = "#F5F7FA";


/* -------------------------------------------------------------------------
   Signature element: "The Grid" — a live animated credit-grid motif used in
   the hero. A field of cells lights up gold in a sweeping diagonal pattern,
   evoking a ratings matrix / risk grid coming into focus. Reused as a subtle
   background texture across section dividers.
   ------------------------------------------------------------------------- */
function RatingGrid({ size = 12, cell = 22, gap = 6, className = "" }) {
  const [tick, setTick] = useState(0);
  useEffect(() => {
    const id = setInterval(() => setTick((t) => t + 1), 140);
    return () => clearInterval(id);
  }, []);

  const cells = [];
  for (let r = 0; r < size; r++) {
    for (let c = 0; c < size; c++) {
      const phase = (r + c + tick) % (size * 1.4);
      const active = phase < 2.2;
      const distFromWave = Math.abs(phase - 1.1);
      const opacity = active ? Math.max(0.08, 1 - distFromWave / 1.1) : 0.045;
      cells.push(
        <div
          key={`${r}-${c}`}
          style={{
            width: cell,
            height: cell,
            background: GOLD,
            opacity,
            transition: "opacity 0.5s ease",
            borderRadius: 1,
          }}
        />
      );
    }
  }

  return (
    <div
      className={className}
      style={{
        display: "grid",
        gridTemplateColumns: `repeat(${size}, ${cell}px)`,
        gap,
      }}
    >
      {cells}
    </div>
  );
}

/* -------------------------------------------------------------------------
   Shared chrome
   ------------------------------------------------------------------------- */

const NAV_LINKS = [
  { id: "home", label: "Home" },
  { id: "about", label: "About" },
  { id: "services", label: "Services" },
  { id: "insights", label: "Insights" },
  { id: "case-studies", label: "Case Studies" },
  { id: "contact", label: "Contact" },
];

function Logo({ dark }) {
  return (
    <div style={{ display: "flex", alignItems: "center", gap: 14 }}>
      <div
        style={{
          width: 56,
          height: 56,
          borderRadius: 6,
          background: dark ? "#fff" : "transparent",
          display: "flex",
          alignItems: "center",
          justifyContent: "center",
          flexShrink: 0,
          padding: dark ? 7 : 0,
        }}
      >
        <img
          src={logoMark}
          alt="Advisory Grid logo"
          style={{ width: "100%", height: "100%", objectFit: "contain" }}
        />
      </div>
      <div style={{ lineHeight: 1.05 }}>
        <div
          style={{
            fontFamily: "'Playfair Display', serif",
            fontWeight: 700,
            fontSize: 23,
            color: dark ? "#fff" : NAVY,
            letterSpacing: "0.01em",
          }}
        >
          Advisory Grid
        </div>
        <div
          style={{
            fontFamily: "'Inter', sans-serif",
            fontSize: 10.5,
            letterSpacing: "0.22em",
            color: dark ? "rgba(255,255,255,0.55)" : SILVER,
            textTransform: "uppercase",
            marginTop: 2,
          }}
        >
          Credit &amp; Capital Advisory
        </div>
      </div>
    </div>
  );
}

function Header({ page, setPage }) {
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 12);
    window.addEventListener("scroll", onScroll);
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  const go = (id) => {
    setPage(id);
    setMobileOpen(false);
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  return (
    <header
      style={{
        position: "sticky",
        top: 0,
        zIndex: 100,
        background: scrolled ? "rgba(11,31,58,0.97)" : "transparent",
        borderBottom: scrolled ? "1px solid rgba(255,255,255,0.08)" : "1px solid transparent",
        backdropFilter: "blur(8px)",
        transition: "all 0.35s ease",
      }}
    >
      <div
        style={{
          maxWidth: 1200,
          margin: "0 auto",
          padding: "18px 28px",
          display: "flex",
          alignItems: "center",
          justifyContent: "space-between",
        }}
      >
        <div style={{ cursor: "pointer" }} onClick={() => go("home")}>
          <Logo dark />
        </div>

        <nav
          style={{
            display: "flex",
            gap: 32,
            alignItems: "center",
          }}
          className="ag-desktop-nav"
        >
          {NAV_LINKS.map((l) => (
            <button
              key={l.id}
              onClick={() => go(l.id)}
              style={{
                background: "none",
                border: "none",
                cursor: "pointer",
                fontFamily: "'Inter', sans-serif",
                fontSize: 14,
                fontWeight: 500,
                color: page === l.id ? GOLD : "rgba(255,255,255,0.85)",
                letterSpacing: "0.01em",
                padding: "6px 0",
                borderBottom: page === l.id ? `1px solid ${GOLD}` : "1px solid transparent",
                transition: "color 0.2s ease",
              }}
              onMouseEnter={(e) => { if (page !== l.id) e.currentTarget.style.color = GOLD; }}
              onMouseLeave={(e) => { if (page !== l.id) e.currentTarget.style.color = "rgba(255,255,255,0.85)"; }}
            >
              {l.label}
            </button>
          ))}
          <button
            onClick={() => go("contact")}
            style={{
              background: GOLD,
              color: NAVY,
              border: "none",
              padding: "10px 22px",
              fontFamily: "'Inter', sans-serif",
              fontWeight: 600,
              fontSize: 13.5,
              letterSpacing: "0.03em",
              cursor: "pointer",
              borderRadius: 2,
            }}
          >
            Book a Consultation
          </button>
        </nav>

        <button
          className="ag-mobile-toggle"
          onClick={() => setMobileOpen((o) => !o)}
          style={{
            display: "none",
            background: "none",
            border: "1px solid rgba(255,255,255,0.3)",
            color: "#fff",
            width: 38,
            height: 38,
            alignItems: "center",
            justifyContent: "center",
            cursor: "pointer",
            borderRadius: 2,
          }}
          aria-label="Toggle menu"
        >
          <span style={{ fontSize: 18 }}>{mobileOpen ? "✕" : "☰"}</span>
        </button>
      </div>

      {mobileOpen && (
        <div
          className="ag-mobile-menu"
          style={{
            background: NAVY,
            borderTop: "1px solid rgba(255,255,255,0.08)",
            padding: "12px 28px 24px",
            display: "flex",
            flexDirection: "column",
            gap: 4,
          }}
        >
          {NAV_LINKS.map((l) => (
            <button
              key={l.id}
              onClick={() => go(l.id)}
              style={{
                background: "none",
                border: "none",
                textAlign: "left",
                padding: "12px 4px",
                color: page === l.id ? GOLD : "rgba(255,255,255,0.85)",
                fontFamily: "'Inter', sans-serif",
                fontSize: 15,
                fontWeight: 500,
                borderBottom: "1px solid rgba(255,255,255,0.06)",
                cursor: "pointer",
              }}
            >
              {l.label}
            </button>
          ))}
          <button
            onClick={() => go("contact")}
            style={{
              background: GOLD,
              color: NAVY,
              border: "none",
              padding: "14px 22px",
              fontFamily: "'Inter', sans-serif",
              fontWeight: 600,
              fontSize: 14,
              letterSpacing: "0.03em",
              cursor: "pointer",
              marginTop: 12,
              borderRadius: 2,
            }}
          >
            Book a Consultation
          </button>
        </div>
      )}
    </header>
  );
}

function Footer({ setPage }) {
  return (
    <footer style={{ background: NAVY, color: "rgba(255,255,255,0.7)", borderTop: `1px solid rgba(255,255,255,0.08)` }}>
      <div style={{ maxWidth: 1200, margin: "0 auto", padding: "64px 28px 32px" }}>
        <div
          style={{
            display: "grid",
            gridTemplateColumns: "1.4fr 1fr 1fr 1fr",
            gap: 48,
          }}
          className="ag-footer-grid"
        >
          <div>
            <Logo dark />
            <p style={{ fontFamily: "'Inter', sans-serif", fontSize: 14, lineHeight: 1.8, marginTop: 18, maxWidth: 320, color: "rgba(255,255,255,0.55)" }}>
              Helping corporates, financial institutions and development finance borrowers across Africa strengthen creditworthiness and access capital with confidence.
            </p>
          </div>
          <div>
            <FooterHeading>Navigate</FooterHeading>
            {NAV_LINKS.map((l) => (
              <FooterLink key={l.id} onClick={() => setPage(l.id)}>{l.label}</FooterLink>
            ))}
          </div>
          <div>
            <FooterHeading>Services</FooterHeading>
            <FooterLink onClick={() => setPage("services")}>Rating Advisory</FooterLink>
            <FooterLink onClick={() => setPage("services")}>Credit Risk Advisory</FooterLink>
            <FooterLink onClick={() => setPage("services")}>Capital Advisory</FooterLink>
            <FooterLink onClick={() => setPage("services")}>Financial Analysis</FooterLink>
            <FooterLink onClick={() => setPage("services")}>Investor Readiness</FooterLink>
          </div>
          <div>
            <FooterHeading>Contact</FooterHeading>
            <p style={{ fontFamily: "'Inter', sans-serif", fontSize: 14, color: "rgba(255,255,255,0.55)", lineHeight: 2 }}>
              info@advisorygrid.com<br />
              +234 XXX XXX XXXX<br />
              Lagos, Nigeria
            </p>
            <div style={{ marginTop: 8 }}>
              <a
                href="#"
                onClick={(e) => e.preventDefault()}
                style={{
                  display: "inline-flex",
                  alignItems: "center",
                  justifyContent: "center",
                  width: 34,
                  height: 34,
                  border: "1px solid rgba(255,255,255,0.2)",
                  color: "rgba(255,255,255,0.7)",
                  textDecoration: "none",
                  fontSize: 13,
                  fontFamily: "'Inter', sans-serif",
                  fontWeight: 600,
                }}
              >
                in
              </a>
            </div>
          </div>
        </div>
        <div
          style={{
            borderTop: "1px solid rgba(255,255,255,0.08)",
            marginTop: 48,
            paddingTop: 24,
            display: "flex",
            justifyContent: "space-between",
            flexWrap: "wrap",
            gap: 12,
            fontFamily: "'Inter', sans-serif",
            fontSize: 12.5,
            color: "rgba(255,255,255,0.4)",
          }}
        >
          <span>© 2026 Advisory Grid. All rights reserved.</span>
          <span>Independent Credit, Rating &amp; Capital Advisory across Africa.</span>
        </div>
      </div>
    </footer>
  );
}

function FooterHeading({ children }) {
  return (
    <div
      style={{
        fontFamily: "'Inter', sans-serif",
        fontSize: 12.5,
        fontWeight: 600,
        letterSpacing: "0.18em",
        textTransform: "uppercase",
        color: GOLD,
        marginBottom: 18,
      }}
    >
      {children}
    </div>
  );
}

function FooterLink({ children, onClick }) {
  return (
    <button
      onClick={onClick}
      style={{
        display: "block",
        background: "none",
        border: "none",
        textAlign: "left",
        padding: "5px 0",
        color: "rgba(255,255,255,0.55)",
        fontFamily: "'Inter', sans-serif",
        fontSize: 14,
        cursor: "pointer",
      }}
      onMouseEnter={(e) => (e.currentTarget.style.color = "#fff")}
      onMouseLeave={(e) => (e.currentTarget.style.color = "rgba(255,255,255,0.55)")}
    >
      {children}
    </button>
  );
}

/* -------------------------------------------------------------------------
   Generic building blocks
   ------------------------------------------------------------------------- */

function Eyebrow({ children, light }) {
  return (
    <div
      style={{
        fontFamily: "'Inter', sans-serif",
        fontSize: 12.5,
        fontWeight: 600,
        letterSpacing: "0.28em",
        textTransform: "uppercase",
        color: GOLD,
        marginBottom: 16,
        display: "flex",
        alignItems: "center",
        gap: 12,
      }}
    >
      <span style={{ width: 28, height: 1, background: GOLD, display: "inline-block" }} />
      {children}
    </div>
  );
}

function SectionHeading({ eyebrow, title, sub, light, align = "left" }) {
  return (
    <div style={{ textAlign: align, marginBottom: 56, maxWidth: align === "center" ? 720 : "none", marginLeft: align === "center" ? "auto" : 0, marginRight: align === "center" ? "auto" : 0 }}>
      {eyebrow && <div style={{ display: "flex", justifyContent: align === "center" ? "center" : "flex-start" }}><Eyebrow>{eyebrow}</Eyebrow></div>}
      <h2
        style={{
          fontFamily: "'Playfair Display', serif",
          fontWeight: 700,
          fontSize: "clamp(28px, 3.6vw, 42px)",
          color: light ? "#fff" : NAVY,
          lineHeight: 1.2,
          margin: 0,
        }}
      >
        {title}
      </h2>
      {sub && (
        <p
          style={{
            fontFamily: "'Inter', sans-serif",
            fontSize: 17,
            color: light ? "rgba(255,255,255,0.65)" : "#5b6573",
            marginTop: 18,
            lineHeight: 1.75,
          }}
        >
          {sub}
        </p>
      )}
    </div>
  );
}

function Container({ children, style }) {
  return (
    <div style={{ maxWidth: 1200, margin: "0 auto", padding: "0 28px", ...style }}>
      {children}
    </div>
  );
}

function GoldButton({ children, onClick, large }) {
  return (
    <button
      onClick={onClick}
      style={{
        background: GOLD,
        color: "#FFFFFF",
        border: "none",
        padding: large ? "17px 38px" : "13px 28px",
        fontFamily: "'Inter', sans-serif",
        fontWeight: 600,
        fontSize: large ? 15 : 13.5,
        letterSpacing: "0.03em",
        cursor: "pointer",
        borderRadius: 2,
        transition: "transform 0.18s ease, box-shadow 0.18s ease",
      }}
      onMouseEnter={(e) => (e.currentTarget.style.transform = "translateY(-2px)")}
      onMouseLeave={(e) => (e.currentTarget.style.transform = "translateY(0)")}
    >
      {children}
    </button>
  );
}

function GhostButton({ children, onClick, light, large }) {
  return (
    <button
      onClick={onClick}
      style={{
        background: "transparent",
        color: light ? "#fff" : NAVY,
        border: `1px solid ${light ? "rgba(255,255,255,0.35)" : "rgba(11,31,58,0.25)"}`,
        padding: large ? "17px 38px" : "13px 28px",
        fontFamily: "'Inter', sans-serif",
        fontWeight: 600,
        fontSize: large ? 15 : 13.5,
        letterSpacing: "0.03em",
        cursor: "pointer",
        borderRadius: 2,
        transition: "all 0.2s ease",
      }}
      onMouseEnter={(e) => {
        e.currentTarget.style.background = light ? "rgba(255,255,255,0.08)" : "rgba(11,31,58,0.04)";
        e.currentTarget.style.borderColor = light ? "rgba(255,255,255,0.6)" : NAVY;
      }}
      onMouseLeave={(e) => {
        e.currentTarget.style.background = "transparent";
        e.currentTarget.style.borderColor = light ? "rgba(255,255,255,0.35)" : "rgba(11,31,58,0.25)";
      }}
    >
      {children}
    </button>
  );
}

/* Reveal-on-scroll wrapper */
function Reveal({ children, delay = 0 }) {
  const ref = useRef(null);
  const [visible, setVisible] = useState(false);
  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const obs = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setVisible(true);
          obs.disconnect();
        }
      },
      { threshold: 0.12 }
    );
    obs.observe(el);
    return () => obs.disconnect();
  }, []);
  return (
    <div
      ref={ref}
      style={{
        opacity: visible ? 1 : 0,
        transform: visible ? "translateY(0)" : "translateY(28px)",
        transition: `opacity 0.7s ease ${delay}ms, transform 0.7s ease ${delay}ms`,
      }}
    >
      {children}
    </div>
  );
}

/* -------------------------------------------------------------------------
   PAGE: HOME
   ------------------------------------------------------------------------- */

function HomePage({ setPage }) {
  return (
    <div>
      {/* HERO */}
      <section
        style={{
          position: "relative",
          overflow: "hidden",
          paddingTop: 64,
          color: "#fff",
        }}
      >
        <div
          style={{
            position: "absolute",
            inset: 0,
            backgroundImage: `url(${heroBg})`,
            backgroundSize: "cover",
            backgroundPosition: "right center",
            zIndex: 0,
          }}
        />
        <div
          style={{
            position: "absolute",
            inset: 0,
            background: `linear-gradient(90deg, ${NAVY} 0%, ${NAVY} 38%, rgba(11,15,28,0.7) 58%, rgba(11,15,28,0.25) 100%)`,
            zIndex: 1,
          }}
        />
        <div
          style={{
            position: "absolute",
            top: "-10%",
            right: "-6%",
            opacity: 0.35,
            pointerEvents: "none",
            zIndex: 1,
          }}
          className="ag-hero-grid"
        >
          <RatingGrid size={14} cell={20} gap={6} />
        </div>

        <Container style={{ paddingTop: 96, paddingBottom: 120, position: "relative", zIndex: 2 }}>
          <div style={{ maxWidth: 680 }}>
            <Reveal>
              <Eyebrow>Strategic Credit, Rating &amp; Capital Advisory</Eyebrow>
            </Reveal>
            <Reveal delay={80}>
              <h1
                style={{
                  fontFamily: "'Playfair Display', serif",
                  fontWeight: 700,
                  fontSize: "clamp(36px, 6vw, 64px)",
                  lineHeight: 1.12,
                  margin: 0,
                }}
              >
                Rating &amp; Capital Advisory for Growing Businesses
              </h1>
            </Reveal>
            <Reveal delay={160}>
              <p
                style={{
                  fontFamily: "'Inter', sans-serif",
                  fontSize: 18,
                  lineHeight: 1.8,
                  color: "rgba(255,255,255,0.72)",
                  marginTop: 28,
                  maxWidth: 560,
                }}
              >
                Helping organizations strengthen creditworthiness, prepare for ratings, and access funding with confidence.
              </p>
            </Reveal>
            <Reveal delay={240}>
              <div style={{ display: "flex", gap: 16, marginTop: 40, flexWrap: "wrap" }}>
                <GoldButton large onClick={() => setPage("contact")}>Book a Consultation</GoldButton>
                <GhostButton large light onClick={() => setPage("services")}>Explore Our Services</GhostButton>
              </div>
            </Reveal>
          </div>
        </Container>

        {/* Credibility strip */}
        <Container style={{ paddingBottom: 0, position: "relative", zIndex: 2, background: "rgba(11,15,28,0.55)" }}>
          <Reveal delay={320}>
            <div
              style={{
                borderTop: "1px solid rgba(255,255,255,0.1)",
                paddingTop: 36,
                paddingBottom: 36,
                display: "grid",
                gridTemplateColumns: "repeat(5, 1fr)",
                gap: 24,
              }}
              className="ag-credibility-grid"
            >
              <div>
                <div style={{ fontFamily: "'Playfair Display', serif", fontSize: 36, fontWeight: 700, color: GOLD }}>30+</div>
                <div style={{ fontFamily: "'Inter', sans-serif", fontSize: 13, color: "rgba(255,255,255,0.6)", marginTop: 6 }}>Years combined experience</div>
              </div>
              {["Credit Ratings", "Capital Raising", "Corporate Finance", "Investor Readiness"].map((t) => (
                <div key={t} style={{ borderLeft: "1px solid rgba(255,255,255,0.1)", paddingLeft: 24 }}>
                  <div style={{ fontFamily: "'Inter', sans-serif", fontSize: 13.5, fontWeight: 500, color: "#fff", lineHeight: 1.5 }}>{t}</div>
                </div>
              ))}
            </div>
          </Reveal>
        </Container>
      </section>

      {/* WHY ADVISORY GRID */}
      <section style={{ background: "#fff", padding: "100px 0" }}>
        <Container>
          <Reveal>
            <SectionHeading
              eyebrow="Why Advisory Grid"
              title="A different kind of advisory partner"
              sub="We combine deep technical expertise with an independent perspective — giving businesses the clarity and credibility they need to engage rating agencies, lenders, and investors."
            />
          </Reveal>
          <div
            style={{
              display: "grid",
              gridTemplateColumns: "repeat(4, 1fr)",
              gap: 24,
            }}
            className="ag-feature-grid"
          >
            {[
              { n: "01", title: "Deep Credit Expertise", body: "Our team has spent decades inside credit ratings, credit analysis and risk management — we know exactly what agencies and lenders look for." },
              { n: "02", title: "Independent Strategic Advice", body: "We work for you, not for any rating agency, bank, or investor — our recommendations are shaped solely by your interests." },
              { n: "03", title: "Capital Market Experience", body: "From investment banking to investor relations, we understand both sides of the table in any capital-raising conversation." },
              { n: "04", title: "Investor-Centric Approach", body: "Every engagement is built around how investors, lenders, and rating committees actually evaluate risk and opportunity." },
            ].map((f, i) => (
              <Reveal key={f.n} delay={i * 90}>
                <div
                  style={{
                    border: "1px solid #E7EAEF",
                    padding: "36px 28px",
                    height: "100%",
                    transition: "border-color 0.2s ease, transform 0.2s ease",
                  }}
                  onMouseEnter={(e) => { e.currentTarget.style.borderColor = GOLD; e.currentTarget.style.transform = "translateY(-4px)"; }}
                  onMouseLeave={(e) => { e.currentTarget.style.borderColor = "#E7EAEF"; e.currentTarget.style.transform = "translateY(0)"; }}
                >
                  <div style={{ fontFamily: "'Playfair Display', serif", fontSize: 30, color: GOLD, fontWeight: 700 }}>{f.n}</div>
                  <h3 style={{ fontFamily: "'Playfair Display', serif", fontSize: 19, color: NAVY, fontWeight: 700, marginTop: 16, marginBottom: 12 }}>{f.title}</h3>
                  <p style={{ fontFamily: "'Inter', sans-serif", fontSize: 14.5, color: "#5b6573", lineHeight: 1.75, margin: 0 }}>{f.body}</p>
                </div>
              </Reveal>
            ))}
          </div>
        </Container>
      </section>

      {/* CORE SERVICES */}
      <section style={{ background: LIGHT_GREY, padding: "100px 0" }}>
        <Container>
          <Reveal>
            <SectionHeading
              eyebrow="What We Do"
              title="Core advisory services"
              sub="Practical, evidence-based advisory across the full credit and capital lifecycle — from rating readiness to successful funding outcomes."
            />
          </Reveal>
          <div style={{ display: "grid", gridTemplateColumns: "repeat(3, 1fr)", gap: 24 }} className="ag-services-grid">
            {[
              { title: "Rating Advisory", body: "Preparing your organization for a credible, well-supported credit rating outcome." },
              { title: "Credit Risk Advisory", body: "Strengthening the frameworks, policies and processes that underpin sound credit risk management." },
              { title: "Capital Advisory", body: "Structuring and positioning your business to raise debt and equity capital efficiently." },
              { title: "Financial Analysis", body: "Independent diagnostics of financial performance, cash flow and credit metrics." },
              { title: "Investor Readiness", body: "Building the materials and narrative that give investors and lenders confidence to act." },
            ].map((s, i) => (
              <Reveal key={s.title} delay={i * 80}>
                <div
                  style={{
                    background: "#fff",
                    padding: "40px 32px",
                    borderTop: `3px solid ${GOLD}`,
                    height: "100%",
                    cursor: "pointer",
                    transition: "box-shadow 0.2s ease",
                  }}
                  onClick={() => setPage("services")}
                  onMouseEnter={(e) => (e.currentTarget.style.boxShadow = "0 12px 32px rgba(11,31,58,0.08)")}
                  onMouseLeave={(e) => (e.currentTarget.style.boxShadow = "none")}
                >
                  <h3 style={{ fontFamily: "'Playfair Display', serif", fontSize: 21, color: NAVY, fontWeight: 700, margin: "0 0 12px" }}>{s.title}</h3>
                  <p style={{ fontFamily: "'Inter', sans-serif", fontSize: 14.5, color: "#5b6573", lineHeight: 1.75, margin: "0 0 18px" }}>{s.body}</p>
                  <span style={{ fontFamily: "'Inter', sans-serif", fontSize: 13, fontWeight: 600, color: GOLD, letterSpacing: "0.02em" }}>Learn more →</span>
                </div>
              </Reveal>
            ))}
          </div>
        </Container>
      </section>

      {/* INDUSTRIES */}
      <section style={{ background: NAVY, padding: "100px 0", color: "#fff" }}>
        <Container>
          <Reveal>
            <SectionHeading light eyebrow="Sector Coverage" title="Industries we serve" align="center" />
          </Reveal>
          <div style={{ display: "grid", gridTemplateColumns: "repeat(4, 1fr)", gap: 1, background: "rgba(255,255,255,0.08)" }} className="ag-industry-grid">
            {[
              "Financial Services",
              "Infrastructure",
              "Manufacturing",
              "Energy",
              "Telecommunications",
              "Public Sector",
              "Development Finance",
              "Project Finance",
            ].map((ind, i) => (
              <Reveal key={ind} delay={i * 40}>
                <div
                  style={{
                    background: NAVY,
                    padding: "36px 24px",
                    textAlign: "center",
                  }}
                >
                  <div style={{ fontFamily: "'Inter', sans-serif", fontSize: 15, fontWeight: 500, color: "rgba(255,255,255,0.9)" }}>{ind}</div>
                </div>
              </Reveal>
            ))}
          </div>
        </Container>
      </section>

      {/* TESTIMONIALS */}
      <section style={{ background: "#fff", padding: "100px 0" }}>
        <Container>
          <Reveal>
            <SectionHeading eyebrow="Client Perspectives" title="What our clients say" align="center" />
          </Reveal>
          <div style={{ display: "grid", gridTemplateColumns: "repeat(3, 1fr)", gap: 24 }} className="ag-testimonial-grid">
            {[
              { quote: "Advisory Grid's gap analysis gave our board the clarity we needed before approaching a rating agency. The process was thorough and genuinely independent.", role: "CFO, Manufacturing Group" },
              { quote: "Their team helped us reframe our financial story for lenders. We secured a facility on terms we hadn't thought possible.", role: "Finance Director, Infrastructure Sponsor" },
              { quote: "A rare combination of technical depth and practical, hands-on support throughout our credit risk framework redesign.", role: "Chief Risk Officer, Financial Institution" },
            ].map((t, i) => (
              <Reveal key={i} delay={i * 100}>
                <div style={{ background: LIGHT_GREY, padding: "40px 32px", height: "100%", position: "relative" }}>
                  <div style={{ fontFamily: "'Playfair Display', serif", fontSize: 48, color: GOLD, lineHeight: 0.5, marginBottom: 12 }}>"</div>
                  <p style={{ fontFamily: "'Inter', sans-serif", fontSize: 15, color: CHARCOAL, lineHeight: 1.85, fontStyle: "italic" }}>{t.quote}</p>
                  <div style={{ marginTop: 24, paddingTop: 18, borderTop: "1px solid rgba(11,31,58,0.08)", fontFamily: "'Inter', sans-serif", fontSize: 13, fontWeight: 600, color: NAVY }}>{t.role}</div>
                </div>
              </Reveal>
            ))}
          </div>
        </Container>
      </section>

      {/* INSIGHTS PREVIEW */}
      <section style={{ background: LIGHT_GREY, padding: "100px 0" }}>
        <Container>
          <Reveal>
            <div style={{ display: "flex", justifyContent: "space-between", alignItems: "flex-end", flexWrap: "wrap", gap: 24, marginBottom: 56 }}>
              <div>
                <Eyebrow>Insights</Eyebrow>
                <h2 style={{ fontFamily: "'Playfair Display', serif", fontWeight: 700, fontSize: "clamp(28px, 3.6vw, 42px)", color: NAVY, margin: 0 }}>Latest thinking</h2>
              </div>
              <GhostButton onClick={() => setPage("insights")}>View All Insights</GhostButton>
            </div>
          </Reveal>
          <div style={{ display: "grid", gridTemplateColumns: "repeat(3, 1fr)", gap: 24 }} className="ag-insights-grid">
            {INSIGHTS.slice(0, 3).map((a, i) => (
              <Reveal key={a.title} delay={i * 90}>
                <ArticleCard article={a} onClick={() => setPage("insights")} />
              </Reveal>
            ))}
          </div>
        </Container>
      </section>

      {/* CTA BANNER */}
      <section style={{ background: `linear-gradient(135deg, ${DEEP_BLUE} 0%, ${NAVY} 100%)`, padding: "90px 0", color: "#fff", textAlign: "center" }}>
        <Container>
          <Reveal>
            <h2 style={{ fontFamily: "'Playfair Display', serif", fontWeight: 700, fontSize: "clamp(28px, 4vw, 44px)", margin: "0 0 28px" }}>
              Ready to Strengthen Your Credit Profile?
            </h2>
            <GoldButton large onClick={() => setPage("contact")}>Schedule a Consultation</GoldButton>
          </Reveal>
        </Container>
      </section>
    </div>
  );
}

function ArticleCard({ article, onClick }) {
  return (
    <div
      onClick={onClick}
      style={{ background: "#fff", cursor: "pointer", transition: "box-shadow 0.2s ease" }}
      onMouseEnter={(e) => (e.currentTarget.style.boxShadow = "0 12px 32px rgba(11,31,58,0.08)")}
      onMouseLeave={(e) => (e.currentTarget.style.boxShadow = "none")}
    >
      <div style={{ height: 4, background: GOLD }} />
      <div style={{ padding: "28px 28px 32px" }}>
        <div style={{ fontFamily: "'Inter', sans-serif", fontSize: 11.5, fontWeight: 600, letterSpacing: "0.18em", textTransform: "uppercase", color: SILVER, marginBottom: 14 }}>
          {article.category}
        </div>
        <h3 style={{ fontFamily: "'Playfair Display', serif", fontSize: 19, fontWeight: 700, color: NAVY, lineHeight: 1.4, margin: "0 0 14px" }}>
          {article.title}
        </h3>
        <p style={{ fontFamily: "'Inter', sans-serif", fontSize: 14, color: "#5b6573", lineHeight: 1.75, margin: 0 }}>{article.excerpt}</p>
        <div style={{ marginTop: 20, fontFamily: "'Inter', sans-serif", fontSize: 13, fontWeight: 600, color: GOLD }}>Read article →</div>
      </div>
    </div>
  );
}

/* -------------------------------------------------------------------------
   PAGE: ABOUT
   ------------------------------------------------------------------------- */

function PageHero({ eyebrow, title, sub }) {
  return (
    <section style={{ background: `linear-gradient(135deg, ${NAVY} 0%, ${DEEP_BLUE} 100%)`, color: "#fff", padding: "120px 0 80px", position: "relative", overflow: "hidden" }}>
      <div style={{ position: "absolute", top: "-20%", right: "-8%", opacity: 0.35, pointerEvents: "none" }} className="ag-hero-grid-small">
        <RatingGrid size={10} cell={18} gap={5} />
      </div>
      <Container style={{ position: "relative" }}>
        <Reveal>
          {eyebrow && <Eyebrow>{eyebrow}</Eyebrow>}
          <h1 style={{ fontFamily: "'Playfair Display', serif", fontWeight: 700, fontSize: "clamp(32px, 5vw, 52px)", margin: 0, lineHeight: 1.18 }}>{title}</h1>
          {sub && <p style={{ fontFamily: "'Inter', sans-serif", fontSize: 17, color: "rgba(255,255,255,0.65)", marginTop: 22, maxWidth: 640, lineHeight: 1.8 }}>{sub}</p>}
        </Reveal>
      </Container>
    </section>
  );
}

function AboutPage() {
  return (
    <div>
      <PageHero
        eyebrow="About Advisory Grid"
        title="Experienced Advisors. Practical Solutions."
        sub="We are an independent advisory firm built by practitioners who have sat on the credit, capital markets and investor sides of the table."
      />

      {/* Our Story */}
      <section style={{ background: "#fff", padding: "100px 0" }}>
        <Container>
          <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 64, alignItems: "center" }} className="ag-two-col">
            <Reveal>
              <Eyebrow>Our Story</Eyebrow>
              <h2 style={{ fontFamily: "'Playfair Display', serif", fontWeight: 700, fontSize: "clamp(26px, 3.4vw, 38px)", color: NAVY, margin: "0 0 24px", lineHeight: 1.25 }}>
                Built to make creditworthiness an asset, not an obstacle
              </h2>
              <p style={{ fontFamily: "'Inter', sans-serif", fontSize: 16, color: "#5b6573", lineHeight: 1.9, margin: "0 0 18px" }}>
                Advisory Grid was founded on a simple observation: many strong businesses across Africa struggle to access capital not because their fundamentals are weak, but because their credit story has never been properly assembled, tested, or communicated.
              </p>
              <p style={{ fontFamily: "'Inter', sans-serif", fontSize: 16, color: "#5b6573", lineHeight: 1.9, margin: 0 }}>
                Our mission is to close that gap — helping corporates, financial institutions, infrastructure sponsors and development finance borrowers build the credit profiles, risk frameworks and investor narratives that unlock sustainable funding.
              </p>
            </Reveal>
            <Reveal delay={120}>
              <div style={{ background: LIGHT_GREY, padding: 48, borderLeft: `4px solid ${GOLD}` }}>
                <div style={{ fontFamily: "'Playfair Display', serif", fontSize: 56, fontWeight: 700, color: NAVY, lineHeight: 1 }}>30+</div>
                <div style={{ fontFamily: "'Inter', sans-serif", fontSize: 14, color: "#5b6573", marginTop: 8, marginBottom: 28 }}>Years combined leadership experience</div>
                <div style={{ display: "flex", flexDirection: "column", gap: 14 }}>
                  {["Credit Ratings", "Investment Banking", "Corporate Finance", "Credit Risk", "Capital Markets"].map((t) => (
                    <div key={t} style={{ display: "flex", alignItems: "center", gap: 12, fontFamily: "'Inter', sans-serif", fontSize: 14.5, color: CHARCOAL, fontWeight: 500 }}>
                      <span style={{ width: 8, height: 8, background: GOLD, display: "inline-block" }} />
                      {t}
                    </div>
                  ))}
                </div>
              </div>
            </Reveal>
          </div>
        </Container>
      </section>

      {/* Sector experience */}
      <section style={{ background: LIGHT_GREY, padding: "100px 0" }}>
        <Container>
          <Reveal>
            <SectionHeading eyebrow="Sector Experience" title="Where we have delivered impact" sub="Our advisors bring practical, sector-specific experience across the institutions and industries that define Africa's growth agenda." />
          </Reveal>
          <div style={{ display: "grid", gridTemplateColumns: "repeat(3, 1fr)", gap: 20 }} className="ag-sector-grid">
            {["Financial Institutions", "Infrastructure", "Manufacturing", "Energy", "Government Entities", "Development Finance"].map((s, i) => (
              <Reveal key={s} delay={i * 60}>
                <div style={{ background: "#fff", padding: "28px 28px", display: "flex", alignItems: "center", gap: 16, borderLeft: `3px solid ${GOLD}` }}>
                  <span style={{ fontFamily: "'Inter', sans-serif", fontSize: 15.5, fontWeight: 500, color: NAVY }}>{s}</span>
                </div>
              </Reveal>
            ))}
          </div>
        </Container>
      </section>

      {/* Leadership profiles */}
      <section style={{ background: "#fff", padding: "100px 0" }}>
        <Container>
          <Reveal>
            <SectionHeading eyebrow="Our People" title="Leadership" sub="A founding team shaped by decades inside credit rating agencies, investment banks, and corporate finance functions." />
          </Reveal>
          <div style={{ display: "grid", gridTemplateColumns: "repeat(2, 1fr)", gap: 32 }} className="ag-leadership-grid">
            {[
              { name: "Founding Partner", role: "Credit Ratings &amp; Risk Advisory", bio: "Over 15 years across credit rating analysis, financial institution risk frameworks, and corporate credit reviews for clients across Sub-Saharan Africa." },
              { name: "Founding Partner", role: "Capital Markets &amp; Investor Relations", bio: "A career spanning investment banking, debt capital markets and investor relations, supporting corporates and sponsors in accessing local and international capital." },
            ].map((p, i) => (
              <Reveal key={i} delay={i * 100}>
                <div style={{ border: "1px solid #E7EAEF" }}>
                  <div style={{ height: 220, background: LIGHT_GREY, display: "flex", alignItems: "center", justifyContent: "center", borderBottom: `3px solid ${GOLD}` }}>
                    <span style={{ fontFamily: "'Inter', sans-serif", fontSize: 13, color: SILVER, letterSpacing: "0.1em", textTransform: "uppercase" }}>Photograph placeholder</span>
                  </div>
                  <div style={{ padding: 32 }}>
                    <h3 style={{ fontFamily: "'Playfair Display', serif", fontSize: 21, fontWeight: 700, color: NAVY, margin: "0 0 4px" }}>{p.name}</h3>
                    <div style={{ fontFamily: "'Inter', sans-serif", fontSize: 13, fontWeight: 600, color: GOLD, letterSpacing: "0.05em", marginBottom: 16, textTransform: "uppercase" }} dangerouslySetInnerHTML={{ __html: p.role }} />
                    <p style={{ fontFamily: "'Inter', sans-serif", fontSize: 14.5, color: "#5b6573", lineHeight: 1.8, margin: "0 0 20px" }} dangerouslySetInnerHTML={{ __html: p.bio }} />
                    <div style={{ display: "flex", gap: 10, flexWrap: "wrap" }}>
                      {["Qualifications", "Certifications", "LinkedIn Profile"].map((tag) => (
                        <span key={tag} style={{ fontFamily: "'Inter', sans-serif", fontSize: 12, color: SILVER, border: "1px solid #E7EAEF", padding: "5px 12px", borderRadius: 2 }}>{tag}</span>
                      ))}
                    </div>
                  </div>
                </div>
              </Reveal>
            ))}
          </div>
        </Container>
      </section>

      {/* Speaking engagements */}
      <section style={{ background: NAVY, padding: "100px 0", color: "#fff" }}>
        <Container>
          <Reveal>
            <SectionHeading light eyebrow="Engagement" title="Speaking &amp; thought leadership" sub="Our partners regularly contribute to the financial markets community across Africa." />
          </Reveal>
          <div style={{ display: "grid", gridTemplateColumns: "repeat(4, 1fr)", gap: 24 }} className="ag-speaking-grid">
            {["Leadership Summits", "Financial Education Programs", "Investor Conferences", "Capital Markets Events"].map((s, i) => (
              <Reveal key={s} delay={i * 70}>
                <div style={{ border: "1px solid rgba(255,255,255,0.12)", padding: "32px 24px", textAlign: "center", height: "100%" }}>
                  <div style={{ fontFamily: "'Inter', sans-serif", fontSize: 15, fontWeight: 500, color: "#fff" }}>{s}</div>
                </div>
              </Reveal>
            ))}
          </div>
        </Container>
      </section>
    </div>
  );
}

/* -------------------------------------------------------------------------
   PAGE: SERVICES
   ------------------------------------------------------------------------- */

const SERVICES = [
  {
    id: "rating-advisory",
    title: "Rating Advisory",
    intro: "We help organizations prepare for, and engage successfully with, credit rating agencies — turning a complex process into a clear, well-managed path to a credible rating outcome.",
    items: ["Rating Readiness Assessment", "Gap Analysis", "Rating Strategy Development", "Documentation Support", "Agency Engagement Support", "Management Presentation Preparation"],
    cta: "Discuss Your Rating Readiness",
  },
  {
    id: "credit-risk-advisory",
    title: "Credit Risk Advisory",
    intro: "We strengthen the policies, frameworks and monitoring systems that allow institutions to manage credit risk with discipline and confidence.",
    items: ["Credit Risk Assessment", "Credit Reviews", "Portfolio Analysis", "Risk Framework Development", "Credit Policy Reviews", "Risk Monitoring Solutions"],
    cta: "Improve Your Risk Framework",
  },
  {
    id: "capital-advisory",
    title: "Capital Advisory",
    intro: "From structuring to execution, we support businesses in raising the right capital, on the right terms, from the right sources.",
    items: ["Debt Raising Support", "Capital Structure Optimization", "Investor Materials Development", "Financial Modelling", "Lender Engagement", "Funding Strategy"],
    cta: "Explore Funding Options",
  },
  {
    id: "financial-analysis",
    title: "Financial Analysis",
    intro: "Independent, rigorous diagnostics of financial performance — the foundation for any credit, rating or capital-raising conversation.",
    items: ["Financial Diagnostics", "Financial Performance Reviews", "Cash Flow Analysis", "Credit Metrics Assessment", "Financial Forecasting"],
    cta: null,
  },
  {
    id: "investor-readiness",
    title: "Investor Readiness",
    intro: "We prepare businesses to engage investors with confidence — through clear materials, a compelling narrative, and disciplined due diligence preparation.",
    items: ["Investment Memoranda", "Financial Storytelling", "Due Diligence Preparation", "Investor Presentations", "Funding Readiness Reviews"],
    cta: null,
  },
];

function ServicesPage({ setPage }) {
  return (
    <div>
      <PageHero
        eyebrow="What We Do"
        title="Advisory services across the credit and capital lifecycle"
        sub="Each engagement is tailored to your organization's stage, sector and objectives — drawing on direct experience across rating agencies, banks, and corporates."
      />
      {SERVICES.map((s, idx) => (
        <section key={s.id} style={{ background: idx % 2 === 0 ? "#fff" : LIGHT_GREY, padding: "90px 0" }}>
          <Container>
            <div style={{ display: "grid", gridTemplateColumns: "1fr 1.2fr", gap: 64, alignItems: "start" }} className="ag-two-col">
              <Reveal>
                <div style={{ fontFamily: "'Playfair Display', serif", fontSize: 30, color: GOLD, fontWeight: 700, marginBottom: 12 }}>
                  {String(idx + 1).padStart(2, "0")}
                </div>
                <h2 style={{ fontFamily: "'Playfair Display', serif", fontWeight: 700, fontSize: "clamp(26px, 3.4vw, 38px)", color: NAVY, margin: "0 0 20px", lineHeight: 1.25 }}>
                  {s.title}
                </h2>
                <p style={{ fontFamily: "'Inter', sans-serif", fontSize: 16, color: "#5b6573", lineHeight: 1.9, margin: s.cta ? "0 0 28px" : 0 }}>{s.intro}</p>
                {s.cta && <GoldButton onClick={() => setPage("contact")}>{s.cta}</GoldButton>}
              </Reveal>
              <Reveal delay={120}>
                <div style={{ display: "grid", gridTemplateColumns: "repeat(2, 1fr)", gap: 14 }} className="ag-service-items">
                  {s.items.map((item) => (
                    <div key={item} style={{ background: "#fff", border: "1px solid #E7EAEF", padding: "20px 22px", display: "flex", alignItems: "flex-start", gap: 12 }}>
                      <span style={{ width: 6, height: 6, background: GOLD, marginTop: 8, flexShrink: 0, display: "inline-block" }} />
                      <span style={{ fontFamily: "'Inter', sans-serif", fontSize: 14.5, fontWeight: 500, color: CHARCOAL, lineHeight: 1.5 }}>{item}</span>
                    </div>
                  ))}
                </div>
              </Reveal>
            </div>
          </Container>
        </section>
      ))}

      {/* HOW WE WORK WITH YOU — process steps */}
      <section style={{ background: "#fff", padding: "100px 0" }}>
        <Container>
          <Reveal>
            <SectionHeading
              eyebrow="Our Approach"
              title="How we work with you"
              sub="A structured engagement model that takes your organization from current position to a clear, actionable plan."
            />
          </Reveal>
          <div style={{ display: "grid", gridTemplateColumns: "repeat(4, 1fr)", gap: 24 }} className="ag-feature-grid">
            {[
              { n: "01", title: "Discover Your Position", body: "Assess your current credit profile, financial standing and risk framework against peer and industry benchmarks." },
              { n: "02", title: "Define Your Objectives", body: "Agree the rating, funding or risk management outcomes that matter most to your organization." },
              { n: "03", title: "Deliver an Action Plan", body: "Provide a clear, sequenced set of recommendations to close gaps and strengthen your position." },
              { n: "04", title: "Review &amp; Adjust", body: "Monitor progress against evolving market conditions, criteria and lender expectations." },
            ].map((step, i) => (
              <Reveal key={step.n} delay={i * 90}>
                <div style={{ borderTop: `3px solid ${GOLD}`, paddingTop: 24, height: "100%" }}>
                  <div style={{ fontFamily: "'Playfair Display', serif", fontSize: 30, color: GOLD, fontWeight: 700, marginBottom: 14 }}>{step.n}</div>
                  <h3 style={{ fontFamily: "'Playfair Display', serif", fontSize: 18, color: NAVY, fontWeight: 700, margin: "0 0 10px" }} dangerouslySetInnerHTML={{ __html: step.title }} />
                  <p style={{ fontFamily: "'Inter', sans-serif", fontSize: 14, color: "#5b6573", lineHeight: 1.75, margin: 0 }}>{step.body}</p>
                </div>
              </Reveal>
            ))}
          </div>
        </Container>
      </section>

      {/* QUOTE */}
      <section style={{ background: LIGHT_GREY, padding: "90px 0" }}>
        <Container>
          <Reveal>
            <div style={{ maxWidth: 800, margin: "0 auto", textAlign: "center" }}>
              <div style={{ fontFamily: "'Playfair Display', serif", fontSize: 56, color: GOLD, lineHeight: 0.5, marginBottom: 16 }}>"</div>
              <p style={{ fontFamily: "'Playfair Display', serif", fontSize: "clamp(20px, 2.6vw, 28px)", color: NAVY, lineHeight: 1.6, fontWeight: 700, margin: "0 0 24px" }}>
                We work alongside management teams to translate complex rating and risk methodologies into clear, practical decisions — so our clients walk into every conversation with agencies, lenders and investors fully prepared.
              </p>
              <div style={{ fontFamily: "'Inter', sans-serif", fontSize: 14, fontWeight: 600, color: GOLD, letterSpacing: "0.04em", textTransform: "uppercase" }}>
                Founding Partner, Advisory Grid
              </div>
            </div>
          </Reveal>
        </Container>
      </section>

      {/* WHY WORK WITH US */}
      <section style={{ background: NAVY, padding: "100px 0", color: "#fff" }}>
        <Container>
          <Reveal>
            <SectionHeading
              light
              eyebrow="Why Work With Us"
              title="What sets Advisory Grid apart"
              sub="Our advisors bring direct, practitioner-level experience from inside the institutions whose decisions shape your access to capital."
            />
          </Reveal>
          <div style={{ display: "grid", gridTemplateColumns: "repeat(3, 1fr)", gap: 24 }} className="ag-services-grid">
            {[
              { title: "Team Experience", body: "30+ years of combined experience across credit ratings, investment banking, corporate finance, credit risk and capital markets." },
              { title: "Methodology Fluency", body: "Deep familiarity with how rating agencies, banks and development finance institutions assess creditworthiness and risk." },
              { title: "Capital Structuring", body: "Practical experience structuring debt and equity transactions and preparing the materials investors expect to see." },
              { title: "Sector Breadth", body: "Engagements spanning financial institutions, infrastructure, manufacturing, energy, telecommunications and the public sector." },
              { title: "Independent Perspective", body: "We are not tied to any bank, agency or investor — our recommendations are shaped only by what is right for your organization." },
              { title: "Confidentiality", body: "Every engagement is conducted under strict confidentiality, with discretion built into how we manage sensitive financial information." },
            ].map((w, i) => (
              <Reveal key={w.title} delay={i * 70}>
                <div style={{ border: "1px solid rgba(255,255,255,0.12)", padding: "32px 28px", height: "100%" }}>
                  <h3 style={{ fontFamily: "'Playfair Display', serif", fontSize: 18, fontWeight: 700, color: "#fff", margin: "0 0 12px" }}>{w.title}</h3>
                  <p style={{ fontFamily: "'Inter', sans-serif", fontSize: 14, color: "rgba(255,255,255,0.6)", lineHeight: 1.75, margin: 0 }}>{w.body}</p>
                </div>
              </Reveal>
            ))}
          </div>
        </Container>
      </section>

      {/* STAT BANNER */}
      <section style={{ background: "#fff", padding: "80px 0", borderBottom: "1px solid #E7EAEF" }}>
        <Container>
          <Reveal>
            <div style={{ display: "grid", gridTemplateColumns: "1fr 2fr", gap: 48, alignItems: "center" }} className="ag-two-col">
              <div>
                <div style={{ fontFamily: "'Playfair Display', serif", fontSize: "clamp(48px, 7vw, 80px)", fontWeight: 700, color: NAVY, lineHeight: 1 }}>30+</div>
                <div style={{ fontFamily: "'Inter', sans-serif", fontSize: 15, color: "#5b6573", marginTop: 8 }}>Years of combined leadership experience across credit ratings, investment banking and capital markets</div>
              </div>
              <div style={{ display: "grid", gridTemplateColumns: "repeat(3, 1fr)", gap: 24 }} className="ag-services-grid">
                {[
                  { label: "Rating Frameworks", body: "Familiar with the methodologies used by leading credit rating agencies operating across Africa." },
                  { label: "Sectors Covered", body: "Financial institutions, infrastructure, manufacturing, energy, telecoms, public sector and DFIs." },
                  { label: "Engagement Model", body: "Tailored, hands-on advisory — from initial diagnostics through to agency or investor engagement." },
                ].map((s) => (
                  <div key={s.label} style={{ borderLeft: `3px solid ${GOLD}`, paddingLeft: 18 }}>
                    <div style={{ fontFamily: "'Inter', sans-serif", fontSize: 13, fontWeight: 600, color: NAVY, marginBottom: 8, letterSpacing: "0.02em" }}>{s.label}</div>
                    <div style={{ fontFamily: "'Inter', sans-serif", fontSize: 13.5, color: "#5b6573", lineHeight: 1.7 }}>{s.body}</div>
                  </div>
                ))}
              </div>
            </div>
          </Reveal>
        </Container>
      </section>

      <section style={{ background: `linear-gradient(135deg, ${DEEP_BLUE} 0%, ${NAVY} 100%)`, padding: "90px 0", color: "#fff", textAlign: "center" }}>
        <Container>
          <Reveal>
            <h2 style={{ fontFamily: "'Playfair Display', serif", fontWeight: 700, fontSize: "clamp(28px, 4vw, 44px)", margin: "0 0 28px" }}>
              Not sure where to start?
            </h2>
            <p style={{ fontFamily: "'Inter', sans-serif", fontSize: 16, color: "rgba(255,255,255,0.65)", maxWidth: 560, margin: "0 auto 32px", lineHeight: 1.8 }}>
              Speak with our team about your organization's credit, risk and capital objectives — we'll recommend the right starting point.
            </p>
            <GoldButton large onClick={() => setPage("contact")}>Book a Consultation</GoldButton>
          </Reveal>
        </Container>
      </section>
    </div>
  );
}

/* -------------------------------------------------------------------------
   PAGE: INSIGHTS
   ------------------------------------------------------------------------- */

const INSIGHTS = [
  { title: "Understanding Credit Ratings: A Practical Guide for Businesses", category: "Rating Advisory", excerpt: "What a credit rating actually measures, who relies on it, and why it matters far beyond the cost of borrowing." },
  { title: "How Investors Evaluate Credit Risk", category: "Credit Risk", excerpt: "A look inside the frameworks investors and lenders use to assess the creditworthiness of a business or transaction." },
  { title: "Rating Preparation Checklist for Corporates", category: "Rating Advisory", excerpt: "The documentation, governance and financial disclosures organizations should have in place before engaging a rating agency." },
  { title: "Corporate Debt Financing in Nigeria: Trends and Opportunities", category: "Capital Advisory", excerpt: "An overview of the evolving landscape for corporate bonds, commercial paper and structured debt in the Nigerian market." },
  { title: "How SMEs Can Improve Creditworthiness", category: "Financial Analysis", excerpt: "Practical steps small and medium businesses can take to strengthen their financial profile ahead of a funding round." },
  { title: "Preparing for Investor Due Diligence", category: "Investor Readiness", excerpt: "What to expect during due diligence, and how thorough preparation can shorten timelines and build investor confidence." },
];

const CATEGORIES = ["All", "Rating Advisory", "Credit Risk", "Capital Advisory", "Financial Analysis", "Investor Readiness"];

function InsightsPage() {
  const [category, setCategory] = useState("All");
  const [query, setQuery] = useState("");

  const filtered = INSIGHTS.filter((a) => {
    const matchCat = category === "All" || a.category === category;
    const matchQuery = (a.title + a.excerpt).toLowerCase().includes(query.toLowerCase());
    return matchCat && matchQuery;
  });

  return (
    <div>
      <PageHero eyebrow="Insights" title="Thought leadership on credit, risk &amp; capital" sub="Practical perspectives on credit ratings, risk management and capital raising for businesses across Africa." />

      <section style={{ background: "#fff", padding: "80px 0" }}>
        <Container>
          <div style={{ display: "grid", gridTemplateColumns: "260px 1fr", gap: 56 }} className="ag-insights-layout">
            {/* Sidebar */}
            <div>
              <Reveal>
                <div style={{ marginBottom: 36 }}>
                  <label style={{ fontFamily: "'Inter', sans-serif", fontSize: 12.5, fontWeight: 600, letterSpacing: "0.18em", textTransform: "uppercase", color: SILVER, display: "block", marginBottom: 12 }}>
                    Search
                  </label>
                  <input
                    type="text"
                    placeholder="Search insights…"
                    value={query}
                    onChange={(e) => setQuery(e.target.value)}
                    style={{
                      width: "100%",
                      padding: "12px 14px",
                      border: "1px solid #E7EAEF",
                      fontFamily: "'Inter', sans-serif",
                      fontSize: 14,
                      borderRadius: 2,
                      outline: "none",
                      boxSizing: "border-box",
                    }}
                  />
                </div>
                <div>
                  <label style={{ fontFamily: "'Inter', sans-serif", fontSize: 12.5, fontWeight: 600, letterSpacing: "0.18em", textTransform: "uppercase", color: SILVER, display: "block", marginBottom: 12 }}>
                    Categories
                  </label>
                  <div style={{ display: "flex", flexDirection: "column", gap: 4 }}>
                    {CATEGORIES.map((c) => (
                      <button
                        key={c}
                        onClick={() => setCategory(c)}
                        style={{
                          textAlign: "left",
                          background: category === c ? LIGHT_GREY : "transparent",
                          border: "none",
                          borderLeft: category === c ? `3px solid ${GOLD}` : "3px solid transparent",
                          padding: "10px 14px",
                          fontFamily: "'Inter', sans-serif",
                          fontSize: 14,
                          fontWeight: category === c ? 600 : 400,
                          color: category === c ? NAVY : "#5b6573",
                          cursor: "pointer",
                        }}
                      >
                        {c}
                      </button>
                    ))}
                  </div>
                </div>
                <div style={{ marginTop: 40, background: NAVY, color: "#fff", padding: 28 }}>
                  <h4 style={{ fontFamily: "'Playfair Display', serif", fontSize: 17, fontWeight: 700, margin: "0 0 10px" }}>Subscribe</h4>
                  <p style={{ fontFamily: "'Inter', sans-serif", fontSize: 13, color: "rgba(255,255,255,0.6)", lineHeight: 1.7, margin: "0 0 16px" }}>
                    Get our latest insights on credit, risk and capital advisory delivered to your inbox.
                  </p>
                  <input
                    type="email"
                    placeholder="Email address"
                    style={{ width: "100%", padding: "10px 12px", border: "1px solid rgba(255,255,255,0.2)", background: "transparent", color: "#fff", fontFamily: "'Inter', sans-serif", fontSize: 13, borderRadius: 2, outline: "none", marginBottom: 10, boxSizing: "border-box" }}
                  />
                  <button style={{ width: "100%", padding: "11px 0", background: GOLD, color: "#FFFFFF", border: "none", fontFamily: "'Inter', sans-serif", fontWeight: 600, fontSize: 13, letterSpacing: "0.03em", cursor: "pointer", borderRadius: 2 }}>
                    Subscribe
                  </button>
                </div>
              </Reveal>
            </div>

            {/* Articles */}
            <div>
              <Reveal>
                <p style={{ fontFamily: "'Inter', sans-serif", fontSize: 13.5, color: SILVER, marginBottom: 24 }}>{filtered.length} article{filtered.length !== 1 ? "s" : ""}</p>
              </Reveal>
              <div style={{ display: "grid", gridTemplateColumns: "repeat(2, 1fr)", gap: 24 }} className="ag-articles-grid">
                {filtered.map((a, i) => (
                  <Reveal key={a.title} delay={i * 60}>
                    <ArticleCard article={a} onClick={() => {}} />
                  </Reveal>
                ))}
                {filtered.length === 0 && (
                  <p style={{ fontFamily: "'Inter', sans-serif", fontSize: 14, color: SILVER }}>No articles match your search.</p>
                )}
              </div>
            </div>
          </div>
        </Container>
      </section>
    </div>
  );
}

/* -------------------------------------------------------------------------
   PAGE: CASE STUDIES
   ------------------------------------------------------------------------- */

const CASE_STUDIES = [
  {
    category: "Manufacturing Company",
    challenge: "Needed stronger financial disclosures before external credit assessment.",
    solution: "Conducted a credit readiness review and provided advisory support to address identified gaps.",
    outcome: "Improved transparency, strengthened governance, and enhanced rating preparedness.",
  },
  {
    category: "Financial Institution",
    challenge: "Required an updated credit risk framework to align with evolving regulatory expectations.",
    solution: "Reviewed existing credit policies and risk monitoring systems, and developed a revised framework with clear ownership and escalation paths.",
    outcome: "A modernized risk framework adopted by the board, supporting more consistent credit decision-making.",
  },
  {
    category: "Infrastructure Project",
    challenge: "Project sponsor needed to present a credible financial case to prospective lenders.",
    solution: "Built an integrated financial model and supporting investor materials reflecting the project's cash flow profile and risk allocation.",
    outcome: "Lender engagement progressed on the basis of a clear, well-documented financial structure.",
  },
  {
    category: "SME Growth Company",
    challenge: "Fast-growing business lacked the financial documentation needed to approach formal lenders.",
    solution: "Supported the preparation of financial statements, cash flow projections, and a funding strategy aligned to growth plans.",
    outcome: "The business was able to engage lenders with a structured, credible funding proposal.",
  },
  {
    category: "Development Finance Borrower",
    challenge: "Needed to meet the due diligence and reporting expectations of a development finance institution.",
    solution: "Conducted a funding readiness review and assisted with preparation of due diligence materials.",
    outcome: "Strengthened the borrower's position ahead of formal due diligence, reducing process delays.",
  },
];

function CaseStudiesPage({ setPage }) {
  return (
    <div>
      <PageHero eyebrow="Case Studies" title="Advisory in practice" sub="A selection of representative engagements illustrating how we work with clients across sectors." />

      <section style={{ background: "#fff", padding: "80px 0 40px" }}>
        <Container>
          <Reveal>
            <div style={{ background: LIGHT_GREY, padding: "20px 28px", fontFamily: "'Inter', sans-serif", fontSize: 13.5, color: "#5b6573", fontStyle: "italic", borderLeft: `3px solid ${GOLD}`, marginBottom: 56 }}>
              Client names may be withheld due to confidentiality obligations.
            </div>
          </Reveal>
          <div style={{ display: "grid", gridTemplateColumns: "repeat(2, 1fr)", gap: 28 }} className="ag-case-grid">
            {CASE_STUDIES.map((c, i) => (
              <Reveal key={c.category} delay={i * 80}>
                <div style={{ border: "1px solid #E7EAEF", height: "100%" }}>
                  <div style={{ background: NAVY, color: "#fff", padding: "20px 28px" }}>
                    <div style={{ fontFamily: "'Inter', sans-serif", fontSize: 11.5, fontWeight: 600, letterSpacing: "0.18em", textTransform: "uppercase", color: GOLD, marginBottom: 6 }}>Case Study</div>
                    <h3 style={{ fontFamily: "'Playfair Display', serif", fontSize: 19, fontWeight: 700, margin: 0 }}>{c.category}</h3>
                  </div>
                  <div style={{ padding: 28 }}>
                    {[["Challenge", c.challenge], ["Solution", c.solution], ["Outcome", c.outcome]].map(([label, text]) => (
                      <div key={label} style={{ marginBottom: 18 }}>
                        <div style={{ fontFamily: "'Inter', sans-serif", fontSize: 12, fontWeight: 600, letterSpacing: "0.12em", textTransform: "uppercase", color: GOLD, marginBottom: 6 }}>{label}</div>
                        <p style={{ fontFamily: "'Inter', sans-serif", fontSize: 14.5, color: "#5b6573", lineHeight: 1.8, margin: 0 }}>{text}</p>
                      </div>
                    ))}
                  </div>
                </div>
              </Reveal>
            ))}
          </div>
        </Container>
      </section>

      <section style={{ background: `linear-gradient(135deg, ${DEEP_BLUE} 0%, ${NAVY} 100%)`, padding: "90px 0", color: "#fff", textAlign: "center" }}>
        <Container>
          <Reveal>
            <h2 style={{ fontFamily: "'Playfair Display', serif", fontWeight: 700, fontSize: "clamp(28px, 4vw, 44px)", margin: "0 0 28px" }}>
              Could your organization be next?
            </h2>
            <GoldButton large onClick={() => setPage("contact")}>Schedule a Consultation</GoldButton>
          </Reveal>
        </Container>
      </section>
    </div>
  );
}

/* -------------------------------------------------------------------------
   PAGE: CONTACT
   ------------------------------------------------------------------------- */

function ContactPage() {
  const [submitted, setSubmitted] = useState(false);
  const [form, setForm] = useState({
    name: "", company: "", position: "", email: "", phone: "", service: "", message: "",
  });

  const update = (field) => (e) => setForm((f) => ({ ...f, [field]: e.target.value }));

  const handleSubmit = (e) => {
    e.preventDefault();
    setSubmitted(true);
  };

  const inputStyle = {
    width: "100%",
    padding: "13px 14px",
    border: "1px solid #E7EAEF",
    fontFamily: "'Inter', sans-serif",
    fontSize: 14,
    borderRadius: 2,
    outline: "none",
    boxSizing: "border-box",
    background: "#fff",
  };
  const labelStyle = {
    display: "block",
    fontFamily: "'Inter', sans-serif",
    fontSize: 12.5,
    fontWeight: 600,
    letterSpacing: "0.1em",
    textTransform: "uppercase",
    color: "#5b6573",
    marginBottom: 8,
  };

  return (
    <div>
      <PageHero eyebrow="Contact" title="Start the conversation" sub="Tell us about your organization and what you're looking to achieve — our team will follow up to schedule a consultation." />

      <section style={{ background: "#fff", padding: "80px 0" }}>
        <Container>
          <div style={{ display: "grid", gridTemplateColumns: "1fr 1.3fr", gap: 64 }} className="ag-two-col">
            {/* Contact info */}
            <Reveal>
              <div>
                <Eyebrow>Get in Touch</Eyebrow>
                <h2 style={{ fontFamily: "'Playfair Display', serif", fontWeight: 700, fontSize: "clamp(24px, 3vw, 32px)", color: NAVY, margin: "0 0 28px" }}>
                  Contact Information
                </h2>
                <div style={{ display: "flex", flexDirection: "column", gap: 28 }}>
                  {[
                    { label: "Email", value: "info@advisorygrid.com" },
                    { label: "Phone", value: "+234 XXX XXX XXXX" },
                    { label: "LinkedIn", value: "Advisory Grid — Company Profile" },
                    { label: "Office", value: "Lagos, Nigeria" },
                  ].map((c) => (
                    <div key={c.label} style={{ borderLeft: `3px solid ${GOLD}`, paddingLeft: 18 }}>
                      <div style={{ fontFamily: "'Inter', sans-serif", fontSize: 11.5, fontWeight: 600, letterSpacing: "0.18em", textTransform: "uppercase", color: SILVER, marginBottom: 4 }}>{c.label}</div>
                      <div style={{ fontFamily: "'Inter', sans-serif", fontSize: 16, fontWeight: 500, color: NAVY }}>{c.value}</div>
                    </div>
                  ))}
                </div>

                <div style={{ marginTop: 48, background: LIGHT_GREY, padding: 28 }}>
                  <h4 style={{ fontFamily: "'Playfair Display', serif", fontSize: 17, fontWeight: 700, color: NAVY, margin: "0 0 12px" }}>Our Commitments</h4>
                  {["Independent Advice", "Confidentiality Commitment", "Capital Markets Knowledge", "Credit Rating Expertise"].map((t) => (
                    <div key={t} style={{ display: "flex", alignItems: "center", gap: 10, fontFamily: "'Inter', sans-serif", fontSize: 13.5, color: "#5b6573", padding: "5px 0" }}>
                      <span style={{ width: 6, height: 6, background: GOLD, display: "inline-block" }} />
                      {t}
                    </div>
                  ))}
                </div>
              </div>
            </Reveal>

            {/* Form */}
            <Reveal delay={120}>
              <div style={{ background: LIGHT_GREY, padding: 40 }}>
                {submitted ? (
                  <div style={{ textAlign: "center", padding: "60px 20px" }}>
                    <div style={{ fontFamily: "'Playfair Display', serif", fontSize: 28, fontWeight: 700, color: NAVY, marginBottom: 14 }}>Thank you</div>
                    <p style={{ fontFamily: "'Inter', sans-serif", fontSize: 15, color: "#5b6573", lineHeight: 1.8 }}>
                      Your request has been received. A member of our team will be in touch shortly to schedule your consultation.
                    </p>
                  </div>
                ) : (
                  <form onSubmit={handleSubmit}>
                    <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 20, marginBottom: 20 }} className="ag-form-row">
                      <div>
                        <label style={labelStyle}>Name</label>
                        <input required style={inputStyle} value={form.name} onChange={update("name")} />
                      </div>
                      <div>
                        <label style={labelStyle}>Company</label>
                        <input required style={inputStyle} value={form.company} onChange={update("company")} />
                      </div>
                    </div>
                    <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 20, marginBottom: 20 }} className="ag-form-row">
                      <div>
                        <label style={labelStyle}>Position</label>
                        <input style={inputStyle} value={form.position} onChange={update("position")} />
                      </div>
                      <div>
                        <label style={labelStyle}>Email</label>
                        <input required type="email" style={inputStyle} value={form.email} onChange={update("email")} />
                      </div>
                    </div>
                    <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 20, marginBottom: 20 }} className="ag-form-row">
                      <div>
                        <label style={labelStyle}>Phone</label>
                        <input style={inputStyle} value={form.phone} onChange={update("phone")} />
                      </div>
                      <div>
                        <label style={labelStyle}>Service Required</label>
                        <select required style={inputStyle} value={form.service} onChange={update("service")}>
                          <option value="">Select a service</option>
                          <option>Rating Advisory</option>
                          <option>Credit Risk Advisory</option>
                          <option>Capital Advisory</option>
                          <option>Financial Analysis</option>
                          <option>Investor Readiness</option>
                          <option>Other</option>
                        </select>
                      </div>
                    </div>
                    <div style={{ marginBottom: 28 }}>
                      <label style={labelStyle}>Message</label>
                      <textarea required rows={5} style={{ ...inputStyle, resize: "vertical" }} value={form.message} onChange={update("message")} />
                    </div>
                    <GoldButton large>Request Consultation</GoldButton>
                  </form>
                )}
              </div>
            </Reveal>
          </div>
        </Container>
      </section>
    </div>
  );
}

/* -------------------------------------------------------------------------
   APP ROOT
   ------------------------------------------------------------------------- */

const PAGES = {
  home: HomePage,
  about: AboutPage,
  services: ServicesPage,
  insights: InsightsPage,
  "case-studies": CaseStudiesPage,
  contact: ContactPage,
};

export default function AdvisoryGrid() {
  const [page, setPage] = useState("home");
  const Page = PAGES[page] || HomePage;

  return (
    <div style={{ fontFamily: "'Inter', sans-serif", color: CHARCOAL, background: "#fff" }}>
      <style>{`
        @import url('https://fonts.googleapis.com/css2?family=Playfair+Display:wght@700;800&family=Inter:wght@400;500;600;700&display=swap');
        * { box-sizing: border-box; }
        body { margin: 0; }
        select { appearance: auto; }
        input:focus, select:focus, textarea:focus {
          border-color: ${GOLD} !important;
          box-shadow: 0 0 0 3px rgba(201,162,39,0.15);
        }

        @media (max-width: 900px) {
          .ag-desktop-nav { display: none !important; }
          .ag-mobile-toggle { display: flex !important; }
          .ag-feature-grid, .ag-services-grid, .ag-industry-grid, .ag-testimonial-grid,
          .ag-insights-grid, .ag-sector-grid, .ag-leadership-grid, .ag-speaking-grid,
          .ag-articles-grid, .ag-case-grid, .ag-footer-grid, .ag-credibility-grid,
          .ag-two-col, .ag-form-row, .ag-service-items {
            grid-template-columns: 1fr !important;
          }
          .ag-insights-layout { grid-template-columns: 1fr !important; }
          .ag-credibility-grid { gap: 20px !important; }
          .ag-credibility-grid > div { border-left: none !important; padding-left: 0 !important; border-top: 1px solid rgba(255,255,255,0.1); padding-top: 16px; }
          .ag-credibility-grid > div:first-child { border-top: none; padding-top: 0; }
          .ag-hero-grid, .ag-hero-grid-small { display: none !important; }
        }
        @media (min-width: 901px) {
          .ag-mobile-menu { display: none !important; }
        }
      `}</style>

      <Header page={page} setPage={setPage} />
      <Page setPage={setPage} />
      <Footer setPage={setPage} />
    </div>
  );
}
