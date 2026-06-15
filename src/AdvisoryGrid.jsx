import React, { useState, useEffect, useRef } from "react";
import heroBg from "./assets/hero-bg.jpg";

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

const LOGO_SRC =
  "data:image/png;base64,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";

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
    <div style={{ display: "flex", alignItems: "center", gap: 12 }}>
      <div
        style={{
          width: 42,
          height: 42,
          borderRadius: 4,
          background: dark ? "#fff" : "transparent",
          display: "flex",
          alignItems: "center",
          justifyContent: "center",
          flexShrink: 0,
          padding: dark ? 4 : 0,
        }}
      >
        <img
          src={LOGO_SRC}
          alt="Advisory Grid logo"
          style={{ width: "100%", height: "100%", objectFit: "contain" }}
        />
      </div>
      <div style={{ lineHeight: 1.05 }}>
        <div
          style={{
            fontFamily: "'Playfair Display', serif",
            fontWeight: 700,
            fontSize: 19,
            color: dark ? "#fff" : NAVY,
            letterSpacing: "0.01em",
          }}
        >
          Advisory Grid
        </div>
        <div
          style={{
            fontFamily: "'Inter', sans-serif",
            fontSize: 9.5,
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
            backgroundPosition: "center 35%",
            zIndex: 0,
          }}
        />
        <div
          style={{
            position: "absolute",
            inset: 0,
            background: `linear-gradient(115deg, ${NAVY} 0%, ${NAVY} 30%, rgba(11,15,28,0.78) 55%, rgba(11,15,28,0.45) 100%)`,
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
