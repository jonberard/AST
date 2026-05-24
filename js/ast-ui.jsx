/* ============================================================
   AST · UI primitives + page chrome
   ============================================================ */

const { useState, useEffect, useRef } = React;

const BOOKING_URL = "https://austinsportstherapy.janeapp.com/";

/* Site-wide nav config — used by TopNav + Footer + MobilePill */
const SITE_NAV = [
  { id: "about",      label: "About",      href: "about.html" },
  { id: "services",   label: "Services",   href: "service-detail.html" },
  { id: "doctors",    label: "Doctors",    href: "doctor-profile.html" },
  { id: "modalities", label: "Modalities", href: "modality-detail.html" },
  { id: "journal",    label: "Journal",    href: "index.html#journal" },
  { id: "contact",    label: "Contact",    href: "contact.html" },
];

/* ------- Eyebrow ------- */
function Eyebrow({ children, color = "muted", className = "", style = {} }) {
  const map = {
    muted: "var(--muted)",
    magenta: "var(--magenta)",
    paper: "var(--paper)",
    "paper-soft": "rgba(255,255,255,0.7)",
    ink: "var(--ink)",
  };
  return (
    <div className={`eyebrow ${className}`} style={{ color: map[color] ?? color, ...style }}>
      {children}
    </div>
  );
}

/* ------- Button ------- */
function Button({
  variant = "primary",
  surface = "light",
  size = "lg",
  as = "button",
  href,
  onClick,
  target,
  children,
  style = {},
}) {
  const Tag = href ? "a" : as;
  const height = size === "sm" ? 44 : size === "md" ? 48 : 56;
  const pad = size === "sm" ? 24 : 32;

  const base = {
    height,
    padding: `0 ${pad}px`,
    borderRadius: "var(--radius-pill)",
    fontFamily: "var(--font-body)",
    fontWeight: 700,
    fontSize: "var(--size-button)",
    letterSpacing: "0.06em",
    textTransform: "uppercase",
    lineHeight: 1,
    border: "1.5px solid transparent",
    cursor: "pointer",
    display: "inline-flex",
    alignItems: "center",
    justifyContent: "center",
    textDecoration: "none",
    whiteSpace: "nowrap",
    transition: "transform var(--dur) var(--ease), background var(--dur) var(--ease), color var(--dur) var(--ease)",
  };
  const variantStyle =
    variant === "primary"
      ? { background: "var(--magenta)", color: "var(--paper)" }
      : surface === "dark"
        ? { background: "transparent", color: "var(--paper)", borderColor: "var(--paper)" }
        : { background: "transparent", color: "var(--ink)", borderColor: "var(--ink)" };

  const isExternal = href && /^https?:/.test(href);
  const props = href
    ? { href, target: target ?? (isExternal ? "_blank" : undefined), rel: isExternal ? "noopener" : undefined }
    : { onClick };

  return (
    <Tag {...props} className={`ast-button ast-button--${variant} ast-button--${surface}`} style={{ ...base, ...variantStyle, ...style }}>
      {children}
    </Tag>
  );
}

/* ------- TextLink ------- */
function TextLink({ href = "#", children, onClick, color, style = {} }) {
  return (
    <a
      href={href}
      onClick={onClick}
      className="ast-text-link"
      style={{
        color: color || "var(--magenta)",
        fontFamily: "var(--font-body)",
        fontWeight: 600,
        fontSize: 15,
        textDecoration: "underline",
        textDecorationThickness: 1,
        textUnderlineOffset: 4,
        ...style,
      }}
    >
      {children}
    </a>
  );
}

/* ------- Container ------- */
function Container({ width = "max", children, style = {}, className = "" }) {
  const maxWidth =
    width === "content" ? "var(--container-content)" :
    width === "prose"   ? "var(--container-prose)"   :
    "var(--container-max)";
  return (
    <div className={className} style={{ maxWidth, margin: "0 auto", padding: "0 var(--page-margin)", ...style }}>
      {children}
    </div>
  );
}

/* ============================================================
   TopNav
   - Transparent over hero, swaps to paper + shadow after 80px scroll.
   - On non-home pages: starts in 'light' mode immediately.
   ============================================================ */
function TopNav({ active, transparentStart = true }) {
  const [scrolled, setScrolled] = useState(!transparentStart);
  const [mobileOpen, setMobileOpen] = useState(false);

  useEffect(() => {
    if (!transparentStart) { setScrolled(true); return; }
    const onScroll = () => setScrolled(window.scrollY > 80);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, [transparentStart]);

  return (
    <nav
      style={{
        position: "fixed",
        top: 0, left: 0, right: 0,
        height: 80,
        zIndex: 50,
        background: scrolled ? "var(--paper)" : "transparent",
        borderBottom: scrolled ? "1px solid var(--divider)" : "1px solid transparent",
        boxShadow: scrolled ? "var(--shadow-sm)" : "none",
        transition: "background var(--dur-slow) var(--ease), border-color var(--dur-slow) var(--ease), box-shadow var(--dur-slow) var(--ease)",
      }}
    >
      <div style={{
        maxWidth: "var(--container-max)",
        margin: "0 auto",
        padding: "0 var(--page-margin)",
        height: "100%",
        display: "flex",
        alignItems: "center",
        justifyContent: "space-between",
        gap: 32,
      }}>
        {/* Logo */}
        <a href="index.html" style={{ display: "flex", alignItems: "center", height: 44 }} aria-label="austin sports therapy — home">
          <img
            src={scrolled ? "assets/logo-lockup-on-light.png" : "assets/logo-lockup-on-dark.png"}
            alt="austin sports therapy"
            style={{ height: 28, display: "block", transition: "opacity var(--dur) var(--ease)" }}
          />
        </a>

        {/* Desktop nav */}
        <div className="ast-nav-desktop" style={{ display: "flex", alignItems: "center", gap: 32 }}>
          {SITE_NAV.map(l => {
            const isActive = active === l.id;
            const color = scrolled ? "var(--ink)" : "var(--paper)";
            return (
              <a
                key={l.id}
                href={l.href}
                style={{
                  position: "relative",
                  fontFamily: "var(--font-body)",
                  fontWeight: 500,
                  fontSize: 15,
                  color,
                  textDecoration: "none",
                  textShadow: scrolled ? "none" : "0 1px 2px rgba(0,0,0,0.30)",
                  paddingBottom: 6,
                  transition: "color var(--dur) var(--ease)",
                }}
              >
                {l.label}
                {isActive && (
                  <span style={{ position: "absolute", left: 0, right: 0, bottom: -4, height: 2, background: "var(--magenta)" }}/>
                )}
              </a>
            );
          })}
          <Button href={BOOKING_URL} variant="primary" size="sm" style={{ marginLeft: 8 }}>Book</Button>
        </div>

        {/* Mobile hamburger */}
        <button
          className="ast-nav-mobile-toggle"
          onClick={() => setMobileOpen(true)}
          aria-label="Open menu"
          style={{
            display: "none",
            background: "transparent",
            border: 0,
            color: scrolled ? "var(--ink)" : "var(--paper)",
            cursor: "pointer",
            padding: 8,
            alignItems: "center",
          }}
        >
          <svg width="28" height="28" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round">
            <line x1="3" y1="7" x2="21" y2="7"/>
            <line x1="3" y1="12" x2="21" y2="12"/>
            <line x1="3" y1="17" x2="21" y2="17"/>
          </svg>
        </button>
      </div>

      {/* Mobile drawer */}
      {mobileOpen && (
        <div style={{
          position: "fixed", inset: 0,
          background: "var(--paper)",
          zIndex: 60,
          padding: "20px var(--page-margin)",
          display: "flex", flexDirection: "column",
        }}>
          <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", height: 56 }}>
            <img src="assets/logo-lockup-on-light.png" alt="" style={{ height: 26 }}/>
            <button onClick={() => setMobileOpen(false)} aria-label="Close" style={{ background: "transparent", border: 0, cursor: "pointer", padding: 8 }}>
              <svg width="28" height="28" viewBox="0 0 24 24" fill="none" stroke="var(--ink)" strokeWidth="1.8" strokeLinecap="round">
                <line x1="6" y1="6" x2="18" y2="18"/>
                <line x1="18" y1="6" x2="6" y2="18"/>
              </svg>
            </button>
          </div>
          <div style={{ flex: 1, display: "flex", flexDirection: "column", gap: 4, justifyContent: "center" }}>
            {SITE_NAV.map(l => (
              <a key={l.id} href={l.href} className="h1" style={{ color: "var(--ink)", textDecoration: "none", padding: "10px 0", fontWeight: 600 }}>
                {l.label}
              </a>
            ))}
          </div>
          <Button href={BOOKING_URL} variant="primary" style={{ width: "100%" }}>Book an appointment</Button>
        </div>
      )}
    </nav>
  );
}

/* ============================================================
   MobileBookingPill — slides up after the hero on small screens
   ============================================================ */
function MobileBookingPill({ threshold = 600 }) {
  const [visible, setVisible] = useState(false);
  useEffect(() => {
    const onScroll = () => setVisible(window.scrollY > threshold);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, [threshold]);
  return (
    <div
      className="ast-mobile-pill"
      style={{
        position: "fixed",
        bottom: visible ? 16 : -80,
        left: 16, right: 16,
        zIndex: 40,
        display: "none",
        transition: "bottom var(--dur) var(--ease)",
      }}
    >
      <Button href={BOOKING_URL} variant="primary" style={{ width: "100%", boxShadow: "var(--shadow-md)" }}>
        Book an appointment
      </Button>
    </div>
  );
}

/* ============================================================
   Footer — navy-deep, three columns per spec.
   ============================================================ */
function Footer() {
  return (
    <footer style={{
      background: "var(--navy-deep)",
      color: "var(--paper)",
      paddingTop: "var(--space-2xl)",
      paddingBottom: "var(--space-xl)",
    }}>
      <Container>
        {/* Logo top-left */}
        <div style={{ marginBottom: 64 }}>
          <img src="assets/logo-lockup-on-dark.png" alt="austin sports therapy" style={{ height: 36 }}/>
        </div>

        {/* 3-column grid */}
        <div className="ast-footer-grid" style={{
          display: "grid",
          gridTemplateColumns: "1.2fr 1fr 1fr",
          gap: 64,
          alignItems: "start",
        }}>
          {/* Contact */}
          <div>
            <Eyebrow color="paper-soft" style={{ marginBottom: 20 }}>Contact</Eyebrow>
            <div style={{ display: "flex", flexDirection: "column", gap: 12 }}>
              <div style={{ fontFamily: "var(--font-mono)", fontSize: 13, letterSpacing: "0.06em", color: "rgba(255,255,255,0.85)", lineHeight: 1.6 }}>
                3303 NORTHLAND DR #301<br/>AUSTIN, TX 78731
              </div>
              <a href="tel:5124078292" style={{ fontFamily: "var(--font-mono)", fontSize: 13, letterSpacing: "0.06em", color: "var(--paper)", textDecoration: "none" }}>(512) 407&middot;8292</a>
              <a href="mailto:astfrontdesk@gmail.com" style={{ fontFamily: "var(--font-mono)", fontSize: 13, letterSpacing: "0.06em", color: "var(--paper)", textDecoration: "none" }}>ASTFRONTDESK@GMAIL.COM</a>
              <div style={{ fontFamily: "var(--font-mono)", fontSize: 13, letterSpacing: "0.06em", color: "rgba(255,255,255,0.85)", lineHeight: 1.6, marginTop: 12 }}>
                M&ndash;F &nbsp; 8A&ndash;6P<br/>SAT &nbsp; BY APPT<br/>SUN &nbsp; CLOSED
              </div>
            </div>
          </div>

          {/* Quick links */}
          <div>
            <Eyebrow color="paper-soft" style={{ marginBottom: 20 }}>Site</Eyebrow>
            <FooterLinks links={[
              { href: "about.html", label: "About AST" },
              { href: "doctor-profile.html", label: "Our doctors" },
              { href: "modality-detail.html", label: "Modalities" },
              { href: "index.html#journal", label: "Recovery journal" },
              { href: "faq.html", label: "FAQ" },
              { href: "contact.html", label: "Contact &amp; map" },
            ]}/>
          </div>

          {/* Services */}
          <div>
            <Eyebrow color="paper-soft" style={{ marginBottom: 20 }}>What we treat</Eyebrow>
            <FooterLinks links={[
              { href: "service-detail.html", label: "Neck" },
              { href: "service-detail.html", label: "Shoulders" },
              { href: "service-detail.html", label: "Elbows" },
              { href: "service-detail.html", label: "Mid back" },
              { href: "service-detail.html", label: "Low back" },
              { href: "service-detail.html", label: "Hips" },
              { href: "service-detail.html", label: "Knees" },
              { href: "service-detail.html", label: "Ankles" },
            ]}/>
          </div>
        </div>

        <hr style={{ border: 0, borderTop: "1px solid var(--navy-soft)", margin: "64px 0 24px" }}/>

        <div style={{ display: "flex", justifyContent: "space-between", flexWrap: "wrap", gap: 12 }}>
          <div style={{ fontFamily: "var(--font-mono)", fontSize: 11, letterSpacing: "0.14em", textTransform: "uppercase", color: "rgba(255,255,255,0.55)" }}>
            &copy; 2007&ndash;2026 Austin Sports Therapy &nbsp;&middot;&nbsp; Open since 2007
          </div>
          <div style={{ fontFamily: "var(--font-mono)", fontSize: 11, letterSpacing: "0.14em", textTransform: "uppercase", color: "rgba(255,255,255,0.55)" }}>
            Privacy &nbsp;&middot;&nbsp; Accessibility
          </div>
        </div>
      </Container>
    </footer>
  );
}

function FooterLinks({ links }) {
  return (
    <div style={{ display: "flex", flexDirection: "column", gap: 10 }}>
      {links.map(l => (
        <a key={l.label + l.href} href={l.href}
          dangerouslySetInnerHTML={{ __html: l.label }}
          style={{
            fontFamily: "var(--font-body)",
            fontSize: 15,
            fontWeight: 500,
            color: "var(--paper)",
            textDecoration: "none",
          }}
        />
      ))}
    </div>
  );
}

window.AST = window.AST || {};
Object.assign(window.AST, {
  Eyebrow, Button, TextLink, Container,
  TopNav, MobileBookingPill, Footer,
  BOOKING_URL, SITE_NAV,
});
