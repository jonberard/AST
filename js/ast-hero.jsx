/* ============================================================
   AST · HeroVideo, StatStrip, PullQuote
   ============================================================ */

const { Eyebrow: H_Eyebrow, Button: H_Button } = window.AST;

function HeroVideo({
  videoSrc,
  posterSrc = "assets/placeholder-hero.svg",
  eyebrow = "Austin's sports chiro · est. 2007",
  headlinePlain = "Austin's Sports Chiro for Athletes Who",
  headlineEmphasis = "Can't Afford Downtime.",
  emphasisStyle = "magenta",
  subhead = (
    <>
      No referral needed. Same-week appointments.<br/>
      One-on-one care from doctors trained in elite sports-medicine programs.<br/>
      Eighteen years treating Austin&rsquo;s athletes.
    </>
  ),
  stats = [
    { figure: "18+", label: "Years in Austin" },
    { figure: "6",   label: "Doctors on staff" },
    { figure: "0",   label: "Referrals needed" },
    { figure: "1:1", label: "Every visit" },
  ],
}) {
  const [muted, setMuted] = React.useState(true);
  const videoRef = React.useRef(null);

  const onToggleSound = () => {
    setMuted(m => {
      const next = !m;
      if (videoRef.current) videoRef.current.muted = next;
      return next;
    });
  };

  const emphasis = emphasisStyle === "italic"
    ? <em className="italic-display" style={{ fontStyle: "italic" }}>{headlineEmphasis}</em>
    : <span style={{ color: "var(--magenta)" }}>{headlineEmphasis}</span>;

  return (
    <section
      data-screen-label="01 Hero"
      className="on-dark"
      style={{
        position: "relative",
        minHeight: "min(880px, 96vh)",
        height: "96vh",
        width: "100%",
        background: "var(--navy-deep)",
        overflow: "hidden",
        color: "var(--paper)",
      }}
    >
      <video
        ref={videoRef}
        autoPlay muted loop playsInline
        poster={posterSrc}
        style={{ position: "absolute", inset: 0, width: "100%", height: "100%", objectFit: "cover" }}
      >
        {videoSrc && <source src={videoSrc} type="video/mp4"/>}
      </video>

      <div style={{ position: "absolute", inset: 0, background: "rgba(15, 31, 94, 0.08)", mixBlendMode: "multiply", pointerEvents: "none" }}/>
      <div style={{ position: "absolute", inset: 0, background: "linear-gradient(to top, rgba(15, 31, 94, 0.90) 0%, rgba(15, 31, 94, 0.60) 28%, rgba(15, 31, 94, 0.10) 62%, rgba(15, 31, 94, 0.10) 100%)", pointerEvents: "none" }}/>

      <div style={{ position: "absolute", left: "var(--page-margin)", right: "var(--page-margin)", bottom: 96, maxWidth: 980, zIndex: 2 }}>
        <H_Eyebrow color="magenta" style={{ marginBottom: 28, letterSpacing: "0.22em" }}>{eyebrow}</H_Eyebrow>
        <h1 style={{
          fontFamily: "var(--font-display)",
          fontSize: "clamp(2.5rem, 6.6vw, 5.25rem)",
          fontWeight: 600,
          lineHeight: 0.98,
          letterSpacing: "-0.02em",
          fontVariationSettings: '"opsz" 40',
          color: "var(--paper)",
          margin: "0 0 32px",
          textWrap: "balance",
          maxWidth: "14ch",
        }}>
          {headlinePlain} {emphasis}
        </h1>
        <p className="body-lg" style={{
          color: "rgba(255,255,255,0.92)",
          maxWidth: 560,
          marginBottom: 40,
          fontSize: "1.1875rem",
          lineHeight: 1.5,
        }}>
          {subhead}
        </p>
        <H_Button href={window.AST.BOOKING_URL} variant="primary">Book an appointment</H_Button>
      </div>

      <div className="ast-hero-stats" style={{
        position: "absolute",
        right: "var(--page-margin)",
        top: 128,
        width: 220,
        display: "flex",
        flexDirection: "column",
        gap: 22,
        zIndex: 2,
      }}>
        {stats.map((s, i) => (
          <React.Fragment key={s.label}>
            <div>
              <div className="stat-sm" style={{ color: "var(--paper)", fontWeight: 500 }}>{s.figure}</div>
              <div className="stat-label" style={{ color: "rgba(255,255,255,0.7)", marginTop: 8 }}>{s.label}</div>
            </div>
            {i < stats.length - 1 && <div className="ast-stat-rule" style={{ height: 1, background: "rgba(255,255,255,0.18)", width: "100%" }}/>}
          </React.Fragment>
        ))}
      </div>

      <button
        onClick={onToggleSound}
        aria-label={muted ? "Unmute video" : "Mute video"}
        style={{
          position: "absolute", right: 32, bottom: 32,
          width: 48, height: 48,
          borderRadius: 9999,
          background: "rgba(255,255,255,0.92)",
          backdropFilter: "blur(8px)",
          WebkitBackdropFilter: "blur(8px)",
          border: muted ? 0 : "1.5px solid var(--magenta)",
          boxShadow: "var(--shadow-sm)",
          display: "flex", alignItems: "center", justifyContent: "center",
          cursor: "pointer",
          zIndex: 3,
        }}
      >
        <SoundIcon muted={muted}/>
      </button>
    </section>
  );
}

function SoundIcon({ muted }) {
  return muted ? (
    <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="var(--ink)" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round">
      <polygon points="11 5 6 9 2 9 2 15 6 15 11 19 11 5"/>
      <line x1="22" y1="9" x2="16" y2="15"/>
      <line x1="16" y1="9" x2="22" y2="15"/>
    </svg>
  ) : (
    <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="var(--ink)" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round">
      <polygon points="11 5 6 9 2 9 2 15 6 15 11 19 11 5"/>
      <path d="M15.54 8.46a5 5 0 0 1 0 7.07"/>
      <path d="M19.07 4.93a10 10 0 0 1 0 14.14"/>
    </svg>
  );
}

/* ============================================================
   StatStrip — mid-page rhythm break (larger than hero stats).
   ============================================================ */
function StatStrip({ items = [
  { figure: "18+", label: "Years in Austin" },
  { figure: "6",   label: "Doctors on staff" },
  { figure: "0",   label: "Referrals needed" },
  { figure: "1:1", label: "Every visit" },
] }) {
  return (
    <section
      data-screen-label="Stat strip"
      style={{
        background: "var(--paper-warm)",
        padding: "var(--space-3xl) 0",
        borderTop: "1px solid var(--divider)",
        borderBottom: "1px solid var(--divider)",
      }}
    >
      <div style={{
        maxWidth: "var(--container-content)",
        margin: "0 auto",
        padding: "0 var(--page-margin)",
      }}>
        <div className="ast-stat-strip-grid" style={{
          display: "grid",
          gridTemplateColumns: `repeat(${items.length}, 1fr)`,
          alignItems: "end",
          gap: 0,
        }}>
          {items.map((it, i) => (
            <div key={i} style={{
              padding: "8px 40px",
              borderLeft: i === 0 ? "0" : "1px solid var(--divider)",
            }}>
              <div style={{
                fontFamily: "var(--font-display)",
                fontSize: "clamp(3.5rem, 8vw, 6.5rem)",
                fontWeight: 500,
                lineHeight: 1,
                letterSpacing: "-0.035em",
                color: "var(--ink)",
                fontVariationSettings: '"opsz" 40',
                textWrap: "balance",
              }}>{it.figure}</div>
              <div className="stat-label" style={{ color: "var(--muted)", marginTop: 24 }}>{it.label}</div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

/* ============================================================
   PullQuote — single editorial moment
   ============================================================ */
function PullQuote({
  quote,
  attribution = "Michael S. · Patient, 10+ years",
  bg = "paper",
}) {
  const bgColor = bg === "paper-warm" ? "var(--paper-warm)" : bg === "navy-deep" ? "var(--navy-deep)" : "var(--paper)";
  const inverted = bg === "navy-deep";
  return (
    <section
      data-screen-label="Pull quote"
      className={inverted ? "on-dark" : ""}
      style={{
        background: bgColor,
        padding: "var(--space-2xl) 0",
        color: inverted ? "var(--paper)" : "var(--ink)",
      }}
    >
      <div style={{ maxWidth: 920, margin: "0 auto", padding: "0 var(--page-margin)" }}>
        <div style={{
          fontFamily: "var(--font-display)",
          color: "var(--magenta)",
          fontSize: "5rem",
          fontStyle: "italic",
          lineHeight: 0.7,
          marginBottom: 16,
          fontVariationSettings: '"opsz" 28',
        }}>
          &ldquo;
        </div>
        <blockquote style={{
          fontFamily: "var(--font-display)",
          fontStyle: "italic",
          fontSize: "clamp(1.5rem, 3vw, 2.25rem)",
          lineHeight: 1.25,
          letterSpacing: "-0.005em",
          color: inverted ? "var(--paper)" : "var(--ink)",
          margin: 0,
          fontVariationSettings: '"opsz" 28',
          textWrap: "balance",
        }}>
          {quote}
        </blockquote>
        <div className="eyebrow" style={{
          color: inverted ? "rgba(255,255,255,0.7)" : "var(--muted)",
          marginTop: 32,
        }}>
          {attribution}
        </div>
      </div>
    </section>
  );
}

window.AST = window.AST || {};
Object.assign(window.AST, { HeroVideo, StatStrip, PullQuote });
