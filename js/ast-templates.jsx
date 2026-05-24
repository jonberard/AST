/* ============================================================
   AST · Interior page templates
   Building blocks for: About, Service detail, Modality detail,
   Doctor profile, FAQ, Contact.
   ============================================================ */

const { useState: useTState } = React;
const { Eyebrow: T_Eyebrow, Button: T_Button, TextLink: T_TextLink, Container: T_Container } = window.AST;

/* ============================================================
   InteriorHero — paper-warm hero (no video) for inner pages
   ============================================================ */
function InteriorHero({
  eyebrow,
  title,
  emphasis,
  emphasisStyle = "italic",
  subhead,
  bg = "paper-warm",
  meta, // optional sidebar: array of {label, value}
}) {
  const bgColor = bg === "navy-deep" ? "var(--navy-deep)" : bg === "paper" ? "var(--paper)" : "var(--paper-warm)";
  const inverted = bg === "navy-deep";
  const fg = inverted ? "var(--paper)" : "var(--ink)";
  const fgMuted = inverted ? "rgba(255,255,255,0.8)" : "var(--muted)";

  const emphasisEl = emphasis
    ? (emphasisStyle === "italic"
        ? <em style={{ fontStyle: "italic" }}>{emphasis}</em>
        : <span style={{ color: "var(--magenta)" }}>{emphasis}</span>)
    : null;

  return (
    <section
      data-screen-label={`Interior hero · ${title}`}
      className={inverted ? "on-dark" : ""}
      style={{
        background: bgColor,
        paddingTop: 200,
        paddingBottom: 96,
        color: fg,
        borderBottom: inverted ? "none" : "1px solid var(--divider)",
      }}
    >
      <T_Container width="content">
        <div style={{
          display: "grid",
          gridTemplateColumns: meta ? "8fr 4fr" : "1fr",
          gap: 64,
          alignItems: "end",
        }} className="ast-editorial-with-media">
          <div>
            {eyebrow && <T_Eyebrow color={inverted ? "magenta" : "magenta"} style={{ marginBottom: 24 }}>{eyebrow}</T_Eyebrow>}
            <h1 style={{
              fontFamily: "var(--font-display)",
              fontSize: "clamp(2.5rem, 6vw, 5rem)",
              fontWeight: 600,
              lineHeight: 1.0,
              letterSpacing: "-0.02em",
              fontVariationSettings: '"opsz" 40',
              color: fg,
              margin: 0,
              textWrap: "balance",
              maxWidth: "16ch",
            }}>
              {title} {emphasisEl}
            </h1>
            {subhead && (
              <p className="body-lg" style={{
                color: fgMuted,
                maxWidth: 640,
                marginTop: 28,
                marginBottom: 0,
                fontSize: "1.1875rem",
                lineHeight: 1.5,
              }}>
                {subhead}
              </p>
            )}
          </div>
          {meta && (
            <div style={{ display: "flex", flexDirection: "column", gap: 24, paddingBottom: 8 }}>
              {meta.map(m => (
                <div key={m.label} style={{ borderTop: `1px solid ${inverted ? "var(--navy-soft)" : "var(--divider)"}`, paddingTop: 16 }}>
                  <div className="eyebrow" style={{ color: fgMuted }}>{m.label}</div>
                  <div style={{
                    fontFamily: "var(--font-body)",
                    fontWeight: 600, fontSize: 17,
                    color: fg, marginTop: 8, lineHeight: 1.4,
                  }}>{m.value}</div>
                </div>
              ))}
            </div>
          )}
        </div>
      </T_Container>
    </section>
  );
}

/* ============================================================
   ProseSection — long-form body copy
   ============================================================ */
function ProseSection({ eyebrow, headline, children, bg = "paper", id, narrow = false }) {
  const bgColor = bg === "paper-warm" ? "var(--paper-warm)" : bg === "navy-deep" ? "var(--navy-deep)" : "var(--paper)";
  const inverted = bg === "navy-deep";
  return (
    <section id={id} className={inverted ? "on-dark" : ""} style={{
      background: bgColor, padding: "var(--section-y) 0",
      color: inverted ? "var(--paper)" : "var(--ink)",
    }}>
      <T_Container width="content">
        <div style={{
          display: "grid",
          gridTemplateColumns: narrow ? "1fr" : "4fr 1fr 7fr",
          gap: 32, alignItems: "start",
        }} className={narrow ? "" : "ast-editorial-no-media"}>
          {!narrow && (
            <div>
              {eyebrow && <T_Eyebrow color="magenta" style={{ marginBottom: 24, position: "sticky", top: 120 }}>{eyebrow}</T_Eyebrow>}
              {headline && (
                <h2 className="h1" style={{ color: inverted ? "var(--paper)" : "var(--ink)", textWrap: "balance", position: "sticky", top: 144 }}>{headline}</h2>
              )}
            </div>
          )}
          {!narrow && <div/>}
          <div style={{ maxWidth: narrow ? 720 : "none", margin: narrow ? "0 auto" : undefined }}>
            {narrow && eyebrow && <T_Eyebrow color="magenta" style={{ marginBottom: 20 }}>{eyebrow}</T_Eyebrow>}
            {narrow && headline && <h2 className="h1" style={{ color: inverted ? "var(--paper)" : "var(--ink)", textWrap: "balance", marginBottom: 32 }}>{headline}</h2>}
            <div className="ast-prose" style={{
              color: inverted ? "rgba(255,255,255,0.85)" : "var(--ink)",
              fontFamily: "var(--font-body)",
              fontSize: 17,
              lineHeight: 1.65,
            }}>
              {children}
            </div>
          </div>
        </div>
      </T_Container>
    </section>
  );
}

/* ============================================================
   ConditionsList — bullets in 2-3 columns, used on service detail
   ============================================================ */
function ConditionsList({ eyebrow = "Common conditions", title = "What we treat in this region.", items = [], columns = 2 }) {
  return (
    <section style={{ background: "var(--paper)", padding: "var(--section-y) 0", borderTop: "1px solid var(--divider)" }}>
      <T_Container width="content">
        <div style={{ marginBottom: 56, maxWidth: 720 }}>
          <T_Eyebrow color="magenta" style={{ marginBottom: 20 }}>{eyebrow}</T_Eyebrow>
          <h2 className="h1" style={{ color: "var(--ink)", textWrap: "balance" }}>{title}</h2>
        </div>
        <div style={{
          display: "grid",
          gridTemplateColumns: `repeat(${columns}, 1fr)`,
          gap: 0,
        }} className="ast-conditions-grid">
          {items.map((it, i) => (
            <div key={i} style={{
              padding: "20px 32px 20px 0",
              borderTop: "1px solid var(--divider)",
              borderBottom: i >= items.length - columns ? "1px solid var(--divider)" : 0,
              display: "flex",
              gap: 24,
              alignItems: "baseline",
            }}>
              <div className="eyebrow" style={{ color: "var(--muted)", minWidth: 32 }}>{String(i + 1).padStart(2, "0")}</div>
              <div style={{ flex: 1 }}>
                <div style={{ fontFamily: "var(--font-body)", fontWeight: 700, fontSize: 16, color: "var(--ink)" }}>{it.name}</div>
                {it.note && <div className="body-sm" style={{ color: "var(--muted)", marginTop: 4 }}>{it.note}</div>}
              </div>
            </div>
          ))}
        </div>
      </T_Container>
    </section>
  );
}

/* ============================================================
   ModalitiesUsedRow — compact 4-up of small modality references
   ============================================================ */
function ModalitiesUsedRow({ eyebrow = "Modalities we use", title = "How we&rsquo;ll likely treat it.", items = [] }) {
  return (
    <section style={{ background: "var(--paper-warm)", padding: "var(--section-y) 0" }}>
      <T_Container width="content">
        <div style={{ marginBottom: 56, maxWidth: 720 }}>
          <T_Eyebrow color="magenta" style={{ marginBottom: 20 }}>{eyebrow}</T_Eyebrow>
          <h2 className="h1" style={{ color: "var(--ink)", textWrap: "balance" }} dangerouslySetInnerHTML={{ __html: title }}/>
        </div>
        <div className="ast-modality-grid" style={{
          display: "grid",
          gridTemplateColumns: `repeat(${Math.min(4, items.length)}, 1fr)`,
          gap: 32,
        }}>
          {items.map(m => (
            <a key={m.name} href={m.href || "modality-detail.html"} className="ast-modality-card" style={{
              display: "flex", flexDirection: "column", gap: 14,
              textDecoration: "none", color: "inherit",
            }}>
              <div className="ast-photo" style={{
                aspectRatio: "4/3",
                borderRadius: "var(--radius-sm)",
                background: m.photo
                  ? `#0F1F5E url('${m.photo}') center/cover no-repeat`
                  : "linear-gradient(135deg, #2D3E8C, #0F1F5E)",
              }}/>
              <h3 style={{
                fontFamily: "var(--font-display)",
                fontSize: 20, fontWeight: 600, letterSpacing: "-0.01em",
                fontVariationSettings: '"opsz" 40',
                color: "var(--ink)", margin: 0, lineHeight: 1.15,
              }}>{m.name}</h3>
              {m.desc && <p className="body-sm" style={{ color: "var(--muted)", margin: 0 }}>{m.desc}</p>}
            </a>
          ))}
        </div>
      </T_Container>
    </section>
  );
}

/* ============================================================
   DoctorMiniRow — recommended doctors cards (used on detail pages)
   ============================================================ */
function DoctorMiniRow({ eyebrow = "Recommended doctors", title = "Who you&rsquo;ll see.", doctors = [] }) {
  return (
    <section style={{ background: "var(--paper)", padding: "var(--section-y) 0", borderTop: "1px solid var(--divider)" }}>
      <T_Container width="content">
        <div style={{ marginBottom: 56, maxWidth: 720 }}>
          <T_Eyebrow color="magenta" style={{ marginBottom: 20 }}>{eyebrow}</T_Eyebrow>
          <h2 className="h1" style={{ color: "var(--ink)", textWrap: "balance" }} dangerouslySetInnerHTML={{ __html: title }}/>
        </div>
        <div className="ast-modality-grid" style={{
          display: "grid",
          gridTemplateColumns: `repeat(${Math.min(3, doctors.length)}, 1fr)`,
          gap: 32,
        }}>
          {doctors.map(d => (
            <a key={d.id} href="doctor-profile.html" className="ast-modality-card" style={{
              display: "flex", flexDirection: "column", gap: 18,
              textDecoration: "none", color: "inherit",
            }}>
              <div className="ast-photo" style={{
                aspectRatio: "4/5",
                borderRadius: "var(--radius-sm)",
                background: d.portrait
                  ? `#0F1F5E url('${d.portrait}') center/cover no-repeat`
                  : `linear-gradient(135deg, ${d.avatarColors?.[0] || "#2D3E8C"}, ${d.avatarColors?.[1] || "#0F1F5E"})`,
              }}/>
              <div>
                <h3 style={{
                  fontFamily: "var(--font-display)", fontSize: 24, fontWeight: 600,
                  letterSpacing: "-0.01em", fontVariationSettings: '"opsz" 40',
                  color: "var(--ink)", margin: "0 0 8px", lineHeight: 1.15,
                }}>{d.name}</h3>
                <div className="eyebrow" style={{ color: "var(--muted)" }}>{d.credential}</div>
              </div>
            </a>
          ))}
        </div>
      </T_Container>
    </section>
  );
}

/* ============================================================
   RelatedBodyParts — chip row at the bottom of body-part detail
   ============================================================ */
function RelatedBodyParts({ items = [] }) {
  return (
    <section style={{ background: "var(--paper-warm)", padding: "var(--section-y) 0" }}>
      <T_Container width="content">
        <div style={{ marginBottom: 40, maxWidth: 720 }}>
          <T_Eyebrow color="magenta" style={{ marginBottom: 20 }}>Related</T_Eyebrow>
          <h2 className="h1" style={{ color: "var(--ink)", textWrap: "balance" }}>Pain rarely stays in one place.</h2>
        </div>
        <div className="ast-related-grid" style={{
          display: "grid",
          gridTemplateColumns: `repeat(${Math.min(4, items.length)}, 1fr)`,
          gap: 0,
        }}>
          {items.map((t, i) => (
            <a key={t.name} href={t.href || "service-detail.html"} className="ast-service-tile" style={{
              textDecoration: "none",
              padding: "32px 24px 32px 0",
              borderTop: "1px solid var(--divider)",
              borderBottom: "1px solid var(--divider)",
              display: "flex", flexDirection: "column", gap: 10,
              color: "var(--ink)",
            }}>
              <div className="eyebrow" style={{ color: "var(--muted)" }}>{String(i + 1).padStart(2, "0")}</div>
              <h3 style={{
                fontFamily: "var(--font-display)", fontSize: 26, fontWeight: 600,
                letterSpacing: "-0.01em", fontVariationSettings: '"opsz" 40',
                color: "var(--ink)", margin: 0, lineHeight: 1.05,
              }}>{t.name}</h3>
              <div className="body-sm" style={{ color: "var(--muted)" }}>{t.conditions.slice(0, 3).join(" · ")}</div>
            </a>
          ))}
        </div>
      </T_Container>
    </section>
  );
}

/* ============================================================
   CTAStrip — magenta-prominent book row used near end of pages
   ============================================================ */
function CTAStrip({
  eyebrow = "Same week",
  headline = "Get on the table,",
  emphasis = "not on a waitlist.",
  body = "Most appointments book within the week. No referral. One-on-one with a doctor every visit.",
  bg = "navy-deep",
}) {
  const inverted = bg === "navy-deep";
  const bgColor = bg === "paper-warm" ? "var(--paper-warm)" : bg === "navy-deep" ? "var(--navy-deep)" : "var(--paper)";
  const fg = inverted ? "var(--paper)" : "var(--ink)";
  const fgMuted = inverted ? "rgba(255,255,255,0.8)" : "var(--muted)";
  return (
    <section className={inverted ? "on-dark" : ""} style={{ background: bgColor, padding: "var(--section-y) 0", color: fg }}>
      <T_Container width="content">
        <div style={{
          display: "grid", gridTemplateColumns: "7fr 5fr", gap: 64, alignItems: "center",
        }} className="ast-editorial-with-media">
          <div>
            <T_Eyebrow color="magenta" style={{ marginBottom: 24 }}>{eyebrow}</T_Eyebrow>
            <h2 className="display-lg" style={{ color: fg, textWrap: "balance", margin: "0 0 24px" }}>
              {headline} <em style={{ fontStyle: "italic" }}>{emphasis}</em>
            </h2>
            <p className="body-lg" style={{ color: fgMuted, margin: 0, maxWidth: 540 }}>{body}</p>
          </div>
          <div style={{ display: "flex", flexDirection: "column", gap: 16, alignItems: "flex-start" }}>
            <T_Button href={window.AST.BOOKING_URL} variant="primary">Book an appointment</T_Button>
            <a href="contact.html" className="ast-text-link" style={{
              color: "var(--magenta)", fontFamily: "var(--font-body)", fontWeight: 600, fontSize: 15,
              textDecoration: "underline", textDecorationThickness: 1, textUnderlineOffset: 4,
            }}>Or call (512) 407·8292 &rarr;</a>
          </div>
        </div>
      </T_Container>
    </section>
  );
}

/* ============================================================
   FaqAccordion — grouped accordion list
   ============================================================ */
function FaqAccordion({ groups = [] }) {
  return (
    <section style={{ background: "var(--paper)", padding: "var(--section-y) 0" }}>
      <T_Container width="content">
        <div style={{ display: "grid", gridTemplateColumns: "4fr 8fr", gap: 64, alignItems: "start" }} className="ast-editorial-with-media">
          <div style={{ position: "sticky", top: 120 }}>
            <T_Eyebrow color="magenta" style={{ marginBottom: 20 }}>FAQ</T_Eyebrow>
            <h2 className="display-lg" style={{ color: "var(--ink)", textWrap: "balance" }}>
              The questions <em style={{ fontStyle: "italic" }}>everyone asks.</em>
            </h2>
            <p className="body-lg" style={{ color: "var(--muted)", marginTop: 24 }}>
              Still wondering? <a href="contact.html" style={{ color: "var(--magenta)", textDecoration: "underline" }}>Send us a note</a> &mdash; the doctors answer them directly.
            </p>
          </div>
          <div>
            {groups.map((g, gi) => (
              <div key={g.title} style={{ marginBottom: 56 }}>
                <T_Eyebrow color="muted" style={{ marginBottom: 20 }}>{g.title}</T_Eyebrow>
                <div>
                  {g.items.map((q, qi) => (
                    <details key={qi} className="ast-faq-item" style={{
                      borderTop: qi === 0 ? "1px solid var(--ink)" : "1px solid var(--divider)",
                      borderBottom: qi === g.items.length - 1 ? "1px solid var(--ink)" : 0,
                      padding: "24px 0",
                    }}>
                      <summary style={{
                        display: "flex", justifyContent: "space-between", alignItems: "center", gap: 24,
                      }}>
                        <span style={{
                          fontFamily: "var(--font-display)",
                          fontSize: 22, fontWeight: 600,
                          letterSpacing: "-0.01em", fontVariationSettings: '"opsz" 40',
                          color: "var(--ink)", lineHeight: 1.25,
                        }}>{q.q}</span>
                        <span className="ast-faq-plus" style={{
                          flex: "none", width: 36, height: 36,
                          borderRadius: 9999, border: "1.5px solid var(--ink)",
                          display: "flex", alignItems: "center", justifyContent: "center",
                          color: "var(--ink)", fontWeight: 600, fontSize: 22, lineHeight: 1,
                        }}>+</span>
                      </summary>
                      <div className="body-md" style={{ color: "var(--muted)", maxWidth: 640, marginTop: 16, lineHeight: 1.6 }}>
                        {q.a}
                      </div>
                    </details>
                  ))}
                </div>
              </div>
            ))}
          </div>
        </div>
      </T_Container>
    </section>
  );
}

/* ============================================================
   ContactBlock — map + hours + form
   ============================================================ */
function ContactBlock() {
  return (
    <section style={{ background: "var(--paper)", padding: "var(--section-y) 0", borderTop: "1px solid var(--divider)" }}>
      <T_Container width="content">
        <div className="ast-contact-grid" style={{
          display: "grid",
          gridTemplateColumns: "7fr 5fr",
          gap: 64,
          alignItems: "start",
        }}>
          {/* Left: map + parking */}
          <div>
            <div style={{
              aspectRatio: "16/10",
              borderRadius: "var(--radius-sm)",
              overflow: "hidden",
              border: "1px solid var(--divider)",
              marginBottom: 32,
            }}>
              {/* Map placeholder — owner swaps to live embed */}
              <svg viewBox="0 0 800 500" preserveAspectRatio="xMidYMid slice" style={{ width: "100%", height: "100%", display: "block", background: "#EFEAE0" }}>
                <defs>
                  <pattern id="grid" width="48" height="48" patternUnits="userSpaceOnUse">
                    <path d="M48 0H0v48" fill="none" stroke="#D9D3C2" strokeWidth="1"/>
                  </pattern>
                </defs>
                <rect width="800" height="500" fill="url(#grid)"/>
                <path d="M0 230 L800 220" stroke="#C6BEA8" strokeWidth="6" fill="none"/>
                <path d="M0 232 L800 222" stroke="#FFFFFF" strokeWidth="2" fill="none" opacity="0.6"/>
                <path d="M360 0 L380 500" stroke="#C6BEA8" strokeWidth="4" fill="none"/>
                <path d="M362 0 L382 500" stroke="#FFFFFF" strokeWidth="1.5" fill="none" opacity="0.5"/>
                <path d="M120 0 C 160 200, 240 320, 200 500" stroke="#A8C9D8" strokeWidth="40" fill="none" opacity="0.5"/>
                <text x="40" y="40" fontFamily="JetBrains Mono, monospace" fontSize="12" fill="#7E7665" letterSpacing="4">NORTHLAND DR</text>
                <text x="540" y="40" fontFamily="JetBrains Mono, monospace" fontSize="12" fill="#7E7665" letterSpacing="4">N · MOPAC</text>
                {/* Pin */}
                <g transform="translate(380, 220)">
                  <circle cx="0" cy="0" r="38" fill="#EE2D5E" opacity="0.18"/>
                  <circle cx="0" cy="0" r="14" fill="#EE2D5E"/>
                  <circle cx="0" cy="0" r="5" fill="#FFFFFF"/>
                </g>
                <text x="406" y="226" fontFamily="DM Sans, sans-serif" fontSize="14" fontWeight="600" fill="#0F1729">Austin Sports Therapy</text>
                <text x="406" y="246" fontFamily="JetBrains Mono, monospace" fontSize="11" fill="#5C6178" letterSpacing="2">3303 NORTHLAND DR #301</text>
              </svg>
            </div>
            <T_Eyebrow color="magenta" style={{ marginBottom: 12 }}>Parking</T_Eyebrow>
            <p className="body-md" style={{ color: "var(--muted)", margin: 0, maxWidth: 540 }}>
              Free parking in the building lot off Northland Dr. Suite 301 is on the third floor. Bike racks at the south entrance. The clinic is a quick drive from MoPac and 360.
            </p>
          </div>

          {/* Right: hours + form */}
          <div>
            <T_Eyebrow color="magenta" style={{ marginBottom: 20 }}>Hours</T_Eyebrow>
            <div style={{
              fontFamily: "var(--font-mono)", fontSize: 14, letterSpacing: "0.06em",
              color: "var(--ink)", lineHeight: 1.9, marginBottom: 40,
            }}>
              <div style={{ display: "flex", justifyContent: "space-between", borderBottom: "1px solid var(--divider)", padding: "6px 0" }}>
                <span>MON&ndash;FRI</span><span>8A &mdash; 6P</span>
              </div>
              <div style={{ display: "flex", justifyContent: "space-between", borderBottom: "1px solid var(--divider)", padding: "6px 0" }}>
                <span>SAT</span><span>BY APPT</span>
              </div>
              <div style={{ display: "flex", justifyContent: "space-between", padding: "6px 0" }}>
                <span>SUN</span><span>CLOSED</span>
              </div>
            </div>

            <T_Eyebrow color="magenta" style={{ marginBottom: 20 }}>Send a note</T_Eyebrow>
            <form style={{ display: "flex", flexDirection: "column", gap: 16 }} onSubmit={(e) => e.preventDefault()}>
              <Field label="Name" name="name" placeholder="First and last"/>
              <Field label="Email" name="email" type="email" placeholder="you@yourdomain.com"/>
              <Field label="Phone" name="phone" type="tel" placeholder="(512) 407-8292"/>
              <FieldArea label="Tell us what's going on" name="message" placeholder="What hurts, how long, what you're training for."/>
              <p className="body-sm" style={{ color: "var(--muted)", margin: 0 }}>
                For appointments, please <a href={window.AST.BOOKING_URL} target="_blank" rel="noopener" style={{ color: "var(--magenta)", textDecoration: "underline" }}>book directly through Jane</a>. This form is for everything else.
              </p>
              <T_Button as="button" variant="primary">Send message</T_Button>
            </form>
          </div>
        </div>
      </T_Container>
    </section>
  );
}

function Field({ label, name, placeholder, type = "text" }) {
  return (
    <label style={{ display: "flex", flexDirection: "column", gap: 6 }}>
      <span className="eyebrow" style={{ color: "var(--muted)" }}>{label}</span>
      <input name={name} type={type} placeholder={placeholder} style={{
        height: 48, padding: "0 16px",
        border: "1.5px solid var(--divider)",
        borderRadius: "var(--radius-md)",
        fontFamily: "var(--font-body)", fontSize: 15,
        color: "var(--ink)", background: "var(--paper)",
        outline: "none",
      }}/>
    </label>
  );
}

function FieldArea({ label, name, placeholder }) {
  return (
    <label style={{ display: "flex", flexDirection: "column", gap: 6 }}>
      <span className="eyebrow" style={{ color: "var(--muted)" }}>{label}</span>
      <textarea name={name} placeholder={placeholder} rows={4} style={{
        padding: "12px 16px",
        border: "1.5px solid var(--divider)",
        borderRadius: "var(--radius-md)",
        fontFamily: "var(--font-body)", fontSize: 15,
        color: "var(--ink)", background: "var(--paper)",
        outline: "none", resize: "vertical",
      }}/>
    </label>
  );
}

window.AST = window.AST || {};
Object.assign(window.AST, {
  InteriorHero, ProseSection, ConditionsList, ModalitiesUsedRow,
  DoctorMiniRow, RelatedBodyParts, CTAStrip, FaqAccordion, ContactBlock,
});
