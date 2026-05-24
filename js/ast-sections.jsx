/* ============================================================
   AST · Editorial sections, ServiceGrid, ModalityCards,
   DoctorTeam, TestimonialGrid, JournalRow
   ============================================================ */

const { useState: useS } = React;
const { Eyebrow: S_Eyebrow, Button: S_Button, TextLink: S_TextLink, Container: S_Container } = window.AST;

/* ============================================================
   PositioningStatement — 2-col editorial on paper-warm
   Left = display headline; right = 2-3 body paragraphs.
   ============================================================ */
function PositioningStatement({
  eyebrow = "What makes AST different",
  headline = "Not a general chiro practice",
  emphasis = "that sees athletes on the side.",
  emphasisStyle = "italic",
  body,
  cta,
  id = "about-positioning",
}) {
  const emphasisEl = emphasisStyle === "italic"
    ? <em style={{ fontStyle: "italic" }}>{emphasis}</em>
    : <span style={{ color: "var(--magenta)" }}>{emphasis}</span>;

  return (
    <section
      id={id}
      data-screen-label="02 Positioning"
      style={{ background: "var(--paper-warm)", padding: "var(--section-y) 0" }}
    >
      <S_Container width="content">
        <div className="ast-editorial-no-media" style={{
          display: "grid",
          gridTemplateColumns: "5fr 1fr 6fr",
          gap: 32,
          alignItems: "start",
        }}>
          <div>
            <S_Eyebrow color="magenta" style={{ marginBottom: 24 }}>{eyebrow}</S_Eyebrow>
            <h2 className="display-lg" style={{ color: "var(--ink)", textWrap: "balance" }}>
              {headline} {emphasisEl}
            </h2>
          </div>
          <div/>
          <div>
            {body || (
              <>
                <p className="body-lg" style={{ color: "var(--ink)", marginTop: 0, marginBottom: 20, lineHeight: 1.6 }}>
                  Austin Sports Therapy opened in 2007 with a working thesis: athletes need a chiropractor who understands what they&rsquo;re training for before deciding what to do. Eighteen years and six doctors later, that&rsquo;s still the practice.
                </p>
                <p className="body-lg" style={{ color: "var(--muted)", margin: "0 0 20px", lineHeight: 1.6 }}>
                  Every doctor on staff trained in an elite sports-medicine program. The clinic runs cash-pay — no referral, no insurance gauntlet, no thirty-minute insurance call before your appointment. Same-week bookings are the default, not the exception.
                </p>
                <p className="body-lg" style={{ color: "var(--muted)", margin: 0, lineHeight: 1.6 }}>
                  Every visit is one-on-one with a doctor. No assistants doing the work, no double-booked rooms. You get the time it takes to fix the problem you came in with.
                </p>
              </>
            )}
            {cta && <div style={{ marginTop: 28 }}>{cta}</div>}
          </div>
        </div>
      </S_Container>
    </section>
  );
}

/* ============================================================
   EditorialSection — generic 2-col content (used by interior pages)
   ============================================================ */
function EditorialSection({
  eyebrow, headline, emphasis, emphasisStyle = "italic",
  body, cta, bg = "paper", id,
}) {
  const isInverted = bg === "navy-deep";
  const bgColor = bg === "paper-warm" ? "var(--paper-warm)" : bg === "navy-deep" ? "var(--navy-deep)" : "var(--paper)";
  const fg = isInverted ? "var(--paper)" : "var(--ink)";
  const fgMuted = isInverted ? "rgba(255,255,255,0.8)" : "var(--muted)";
  const emphasisEl = emphasis
    ? (emphasisStyle === "italic"
        ? <em style={{ fontStyle: "italic" }}>{emphasis}</em>
        : <span style={{ color: "var(--magenta)" }}>{emphasis}</span>)
    : null;
  return (
    <section
      id={id}
      data-screen-label={id ? `Editorial · ${id}` : "Editorial section"}
      className={isInverted ? "on-dark" : ""}
      style={{ background: bgColor, color: fg, padding: "var(--section-y) 0" }}
    >
      <S_Container width="content">
        <div className="ast-editorial-no-media" style={{
          display: "grid",
          gridTemplateColumns: "5fr 1fr 6fr",
          gap: 32,
          alignItems: "start",
        }}>
          <div>
            {eyebrow && <S_Eyebrow color="magenta" style={{ marginBottom: 24 }}>{eyebrow}</S_Eyebrow>}
            <h2 className="display-lg" style={{ color: fg, textWrap: "balance" }}>
              {headline} {emphasisEl}
            </h2>
          </div>
          <div/>
          <div>
            {typeof body === "string" ? (
              <p className="body-lg" style={{ color: fgMuted, marginTop: 8 }}>{body}</p>
            ) : body}
            {cta && <div style={{ marginTop: 32 }}>{cta}</div>}
          </div>
        </div>
      </S_Container>
    </section>
  );
}

/* ============================================================
   ServiceGrid — 8 body-part tiles, borderless, paper-warm
   ============================================================ */
function ServiceGrid({
  eyebrow = "What we treat",
  headline = "Eight regions.",
  emphasis = "Hundreds of conditions.",
  emphasisStyle = "italic",
  intro,
  tiles = DEFAULT_BODY_PARTS,
}) {
  const emphasisEl = emphasis
    ? (emphasisStyle === "italic"
        ? <em style={{ fontStyle: "italic" }}>{emphasis}</em>
        : <span style={{ color: "var(--magenta)" }}>{emphasis}</span>)
    : null;

  return (
    <section
      id="services"
      data-screen-label="03 Body-part service grid"
      style={{ background: "var(--paper-warm)", padding: "var(--section-y) 0" }}
    >
      <S_Container width="content">
        <div className="ast-section-header-2col" style={{
          display: "grid", gridTemplateColumns: "5fr 1fr 6fr", gap: 32, marginBottom: 88, alignItems: "end",
        }}>
          <div>
            <S_Eyebrow color="magenta" style={{ marginBottom: 24 }}>{eyebrow}</S_Eyebrow>
            <h2 className="display-lg" style={{ color: "var(--ink)", textWrap: "balance" }}>
              {headline} {emphasisEl}
            </h2>
          </div>
          <div/>
          <div>
            {intro || (
              <p className="body-lg" style={{ color: "var(--muted)", margin: 0, maxWidth: 520 }}>
                We treat the full kinetic chain. Most problems present in one place and originate two joints away — so we look at all of it.
              </p>
            )}
          </div>
        </div>

        <div className="ast-service-grid" style={{
          display: "grid",
          gridTemplateColumns: "repeat(4, 1fr)",
          gap: 0,
        }}>
          {tiles.map((t, i) => {
            const row = Math.floor(i / 4);
            return (
              <a
                key={t.name}
                href={t.href || "service-detail.html"}
                className="ast-service-tile"
                style={{
                  textDecoration: "none",
                  padding: "40px 28px 40px 0",
                  borderTop: "1px solid var(--divider)",
                  borderBottom: i >= tiles.length - (tiles.length % 4 || 4) ? "1px solid var(--divider)" : "0",
                  display: "flex",
                  flexDirection: "column",
                  gap: 14,
                  color: "var(--ink)",
                }}
              >
                <div className="eyebrow" style={{ color: "var(--muted)" }}>{String(i + 1).padStart(2, "0")}</div>
                <h3 style={{
                  fontFamily: "var(--font-display)",
                  fontSize: 30,
                  fontWeight: 600,
                  letterSpacing: "-0.01em",
                  fontVariationSettings: '"opsz" 40',
                  color: "var(--ink)",
                  lineHeight: 1.05,
                  margin: 0,
                }}>{t.name}</h3>
                <ul style={{ margin: 0, padding: 0, listStyle: "none", display: "flex", flexDirection: "column", gap: 2 }}>
                  {t.conditions.map(c => (
                    <li key={c} style={{ position: "relative", paddingLeft: 14, fontSize: 14, color: "var(--ink)", lineHeight: 1.55 }}>
                      <span style={{ position: "absolute", left: 0, color: "var(--muted)", fontWeight: 700 }}>·</span>
                      {c}
                    </li>
                  ))}
                </ul>
                <div className="body-sm" style={{ color: "var(--muted)", fontStyle: "italic", marginTop: 6, fontFamily: "var(--font-display)", fontVariationSettings: '"opsz" 28' }}>
                  {t.note}
                </div>
                <div style={{ marginTop: 6 }}>
                  <span className="ast-text-link" style={{
                    color: "var(--magenta)", fontFamily: "var(--font-body)", fontWeight: 600, fontSize: 15,
                    textDecoration: "underline", textDecorationThickness: 1, textUnderlineOffset: 4,
                  }}>Learn more &rarr;</span>
                </div>
              </a>
            );
          })}
        </div>
      </S_Container>
    </section>
  );
}

const DEFAULT_BODY_PARTS = [
  { name: "Neck",      conditions: ["Cervical strain", "Disc bulge", "Whiplash", "Tension headaches"],            note: "ART and Cox flexion-distraction restore segmental motion.", href: "service-detail.html" },
  { name: "Shoulders", conditions: ["Rotator cuff strain", "Impingement", "Frozen shoulder", "AC sprain"],         note: "PiezoWave breaks up calcific deposits at depth.", href: "service-detail.html" },
  { name: "Elbows",    conditions: ["Tennis elbow", "Golfer's elbow", "Biceps strain", "Ulnar impingement"],       note: "ART clears load-bearing tissue at the common extensor.", href: "service-detail.html" },
  { name: "Mid back",  conditions: ["Thoracic stiffness", "Rib subluxation", "Postural pain", "Costochondritis"],  note: "Mobilization first; dry needling for the rib heads.", href: "service-detail.html" },
  { name: "Low back",  conditions: ["Disc herniation", "SI joint dysfunction", "Facet syndrome", "Sciatica"],      note: "Cox distraction unloads the disc; rehab keeps it out.", href: "service-detail.html" },
  { name: "Hips",      conditions: ["Glute med tendinopathy", "Hip impingement", "Labral irritation", "Bursitis"], note: "Often a glute med problem disguised as low back pain.", href: "service-detail.html" },
  { name: "Knees",     conditions: ["Patellar tendinopathy", "IT band syndrome", "Runner's knee", "Meniscus"],     note: "The fix is usually two joints away — hip or ankle.", href: "service-detail.html" },
  { name: "Ankles",    conditions: ["Plantar fasciopathy", "Achilles tendinopathy", "Lateral sprain", "Post. tib."],note: "PiezoWave for the chronic stuff; ART for the acute.", href: "service-detail.html" },
];

/* ============================================================
   ModalityCards — 3-up grid, photo + name + 2-sentence desc
   ============================================================ */
function ModalityCards({
  eyebrow = "How we treat",
  headline = "Six modalities.",
  emphasis = "One plan per athlete.",
  emphasisStyle = "italic",
  items = DEFAULT_MODALITIES,
}) {
  const emphasisEl = emphasis
    ? (emphasisStyle === "italic"
        ? <em style={{ fontStyle: "italic" }}>{emphasis}</em>
        : <span style={{ color: "var(--magenta)" }}>{emphasis}</span>)
    : null;

  return (
    <section
      id="modalities"
      data-screen-label="04 Modality cards"
      style={{ background: "var(--paper)", padding: "var(--section-y) 0" }}
    >
      <S_Container width="content">
        <div className="ast-section-header-2col" style={{
          display: "grid", gridTemplateColumns: "5fr 1fr 6fr", gap: 32, marginBottom: 88, alignItems: "end",
        }}>
          <div>
            <S_Eyebrow color="magenta" style={{ marginBottom: 24 }}>{eyebrow}</S_Eyebrow>
            <h2 className="display-lg" style={{ color: "var(--ink)", textWrap: "balance" }}>
              {headline} {emphasisEl}
            </h2>
          </div>
          <div/>
          <div>
            <p className="body-lg" style={{ color: "var(--muted)", margin: 0, maxWidth: 520 }}>
              No single technique fixes every athlete. Every visit combines what the diagnosis calls for — and nothing it doesn&rsquo;t.
            </p>
          </div>
        </div>

        <div className="ast-modality-grid" style={{
          display: "grid",
          gridTemplateColumns: "repeat(3, 1fr)",
          gap: 48,
          rowGap: 80,
        }}>
          {items.map(m => (
            <a key={m.name} href={m.href || "modality-detail.html"} className="ast-modality-card" style={{
              display: "flex", flexDirection: "column", gap: 20,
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
                fontSize: 26,
                fontWeight: 600,
                letterSpacing: "-0.01em",
                fontVariationSettings: '"opsz" 40',
                color: "var(--ink)",
                lineHeight: 1.1,
                margin: 0,
              }}>{m.name}</h3>
              <p className="body-md" style={{ color: "var(--muted)", margin: 0, lineHeight: 1.55 }}>{m.desc}</p>
              <div>
                <span className="ast-text-link" style={{
                  color: "var(--magenta)", fontFamily: "var(--font-body)", fontWeight: 600, fontSize: 15,
                  textDecoration: "underline", textDecorationThickness: 1, textUnderlineOffset: 4,
                }}>Read more &rarr;</span>
              </div>
            </a>
          ))}
        </div>
      </S_Container>
    </section>
  );
}

const DEFAULT_MODALITIES = [
  { name: "Active Release Technique", slug: "art",          desc: "Hands-on soft-tissue work that breaks scar tissue between muscle layers. The fastest way out of a tendon flare-up.", photo: "assets/placeholder-modality.svg", href: "modality-detail.html" },
  { name: "Chiropractic Care",        slug: "chiro",        desc: "Specific spinal adjustments to restore joint motion. Sports-trained chiropractic — not pop-and-pray.",                photo: "assets/placeholder-modality.svg", href: "modality-detail.html" },
  { name: "Cox Flexion-Distraction",  slug: "cox",          desc: "Mechanical decompression for the disc. The gentlest way out of a low-back crisis without surgery.",                  photo: "assets/placeholder-modality.svg", href: "modality-detail.html" },
  { name: "Functional Rehab",         slug: "rehab",        desc: "The exercise prescription that keeps the problem from coming back. Movement, not bands and clams.",                  photo: "assets/placeholder-modality.svg", href: "modality-detail.html" },
  { name: "PiezoWave Shockwave",      slug: "piezowave",    desc: "Focused acoustic pulses break up calcified tissue at depth — where manual therapy alone can&rsquo;t reach.",          photo: "assets/placeholder-modality.svg", href: "modality-detail.html" },
  { name: "Trigger-Point Dry Needling", slug: "dryneedling", desc: "Filament needles into the trigger point. Fastest route to a stuck muscle when you need to train tomorrow.",          photo: "assets/placeholder-modality.svg", href: "modality-detail.html" },
];

/* ============================================================
   DoctorTeam — navy-deep, left list + right featured profile
   ============================================================ */
function DoctorTeam({
  eyebrow = "Our doctors",
  headline = "Six chiropractors.",
  emphasis = "Elite-program training.",
  emphasisStyle = "italic",
  doctors = DEFAULT_DOCTORS,
}) {
  const [activeId, setActiveId] = useS(doctors[0].id);
  const active = doctors.find(d => d.id === activeId) || doctors[0];
  const emphasisEl = emphasisStyle === "italic"
    ? <em style={{ fontStyle: "italic" }}>{emphasis}</em>
    : <span style={{ color: "var(--magenta)" }}>{emphasis}</span>;

  return (
    <section
      id="doctors"
      data-screen-label="05 Doctor team"
      className="on-dark"
      style={{ background: "var(--navy-deep)", color: "var(--paper)", padding: "var(--section-y-lg) 0" }}
    >
      <S_Container width="content">
        <div style={{ marginBottom: 80, maxWidth: 760 }}>
          <S_Eyebrow color="magenta" style={{ marginBottom: 24 }}>{eyebrow}</S_Eyebrow>
          <h2 className="display-lg" style={{ color: "var(--paper)", textWrap: "balance" }}>
            {headline} {emphasisEl}
          </h2>
        </div>

        <div className="ast-doctor-team-grid" style={{
          display: "grid",
          gridTemplateColumns: "4fr 8fr",
          gap: 64,
          alignItems: "start",
        }}>
          <div>
            {doctors.map(d => {
              const isActive = d.id === activeId;
              return (
                <button
                  key={d.id}
                  onClick={() => setActiveId(d.id)}
                  className="ast-doctor-row"
                  style={{
                    width: "100%",
                    background: isActive ? "rgba(255,255,255,0.06)" : "transparent",
                    border: 0,
                    borderBottom: "1px solid var(--navy-soft)",
                    borderLeft: isActive ? "2px solid var(--magenta)" : "2px solid transparent",
                    color: "var(--paper)",
                    padding: "20px 16px",
                    display: "flex",
                    alignItems: "center",
                    gap: 16,
                    cursor: "pointer",
                    textAlign: "left",
                  }}
                >
                  <div style={{
                    width: 48, height: 48, borderRadius: 9999, flex: "none",
                    background: `linear-gradient(135deg, ${d.avatarColors[0]}, ${d.avatarColors[1]})`,
                    border: "1px solid rgba(255,255,255,0.12)",
                  }}/>
                  <div style={{ minWidth: 0 }}>
                    <div className="ast-doctor-row-name" style={{
                      fontFamily: "var(--font-body)", fontWeight: 700, fontSize: 17, lineHeight: 1.2,
                      color: isActive ? "var(--magenta)" : "var(--paper)", transition: "color var(--dur) var(--ease)",
                    }}>{d.name}</div>
                    <div className="eyebrow" style={{ color: "rgba(255,255,255,0.6)", marginTop: 6 }}>{d.credential}</div>
                  </div>
                </button>
              );
            })}
          </div>

          <div key={active.id} className="ast-doctor-featured" style={{
            paddingLeft: 16,
            animation: "ast-fade 200ms var(--ease)",
            display: "grid",
            gridTemplateColumns: "5fr 7fr",
            gap: 48,
            alignItems: "start",
          }}>
            <div style={{
              aspectRatio: "4/5",
              borderRadius: "var(--radius-sm)",
              background: active.portrait
                ? `#0F1F5E url('${active.portrait}') center/cover no-repeat`
                : "linear-gradient(135deg, #2D3E8C, #0F1F5E)",
            }}/>
            <div>
              <S_Eyebrow color="magenta" style={{ marginBottom: 20 }}>{active.credential}</S_Eyebrow>
              <h3 style={{
                fontFamily: "var(--font-display)", fontWeight: 600,
                fontSize: "clamp(2rem, 3.4vw, 2.75rem)",
                lineHeight: 1.0, letterSpacing: "-0.02em",
                color: "var(--paper)", margin: "0 0 24px",
                fontVariationSettings: '"opsz" 40',
              }}>{active.name}</h3>
              <p className="body-lg" style={{ color: "rgba(255,255,255,0.9)", margin: 0, lineHeight: 1.55 }}>{active.bio}</p>
              {active.quote && (
                <div style={{ marginTop: 32 }}>
                  <blockquote style={{
                    fontFamily: "var(--font-display)", fontStyle: "italic",
                    fontSize: 22, lineHeight: 1.35, color: "var(--paper)", margin: 0,
                    fontVariationSettings: '"opsz" 28', textWrap: "balance",
                  }}>
                    &ldquo;{active.quote}&rdquo;
                  </blockquote>
                  {active.quoteAttribution && (
                    <div className="eyebrow" style={{ color: "rgba(255,255,255,0.6)", marginTop: 16 }}>
                      &mdash; {active.quoteAttribution}
                    </div>
                  )}
                </div>
              )}
              <div style={{ marginTop: 32 }}>
                <a href="doctor-profile.html" className="ast-text-link" style={{
                  color: "var(--magenta)", fontFamily: "var(--font-body)", fontWeight: 600, fontSize: 15,
                  textDecoration: "underline", textDecorationThickness: 1, textUnderlineOffset: 4,
                }}>Full profile &rarr;</a>
              </div>
            </div>
          </div>
        </div>
      </S_Container>
    </section>
  );
}

/* All AST doctors are CCSP, ART-certified, Cox-certified,
   Dry Needling-certified, FMS-certified, and RockTape Power
   Taping instructors per the AST team page. */
const DEFAULT_DOCTORS = [
  {
    id: "arbuckle",
    name: "Dr. Tommer Arbuckle",
    credential: "Chiropractor · DC · CCSP",
    portrait: "assets/placeholder-portrait.svg",
    avatarColors: ["#4a557a", "#1a223e"],
    bio: "Founder of Austin Sports Therapy. Certified Chiropractic Sports Physician with two decades treating triathletes, ultra-runners, and lifters who refuse to deload. The doctor most often called for the second opinion before a surgical consult.",
    quote: "So many good things to say about Dr. Arbuckle. Professional, thorough, strong and gentle — and most importantly, he knows how to fix the rotator cuffs and frozen shoulders other clinics give up on.",
    quoteAttribution: "Jennifer C. · Patient",
  },
  {
    id: "thomson",
    name: "Dr. Jill Thomson",
    credential: "Chiropractor · DC · CCSP",
    portrait: "assets/placeholder-portrait.svg",
    avatarColors: ["#6a5a78", "#2a1f3e"],
    bio: "Toronto native, former competitive figure skater, and two-sport varsity athlete (All-Canadian in figure skating and rugby). MS in Exercise Physiology; Palmer College of Chiropractic West, magna cum laude. Currently the ART specialist for University of Texas women's athletics.",
    quote: "Dr. Jill is wonderful. I went in with pain running up and down my arm and she knew exactly what to do to fix it. She advised me how to adjust my workouts while I worked through the injury.",
    quoteAttribution: "Stacey C. · Patient",
  },
  {
    id: "bordunov",
    name: "Dr. Steve Bordunov",
    credential: "Chiropractor · DC · CCSP",
    portrait: "assets/placeholder-portrait.svg",
    avatarColors: ["#5a6a7a", "#1a2a3e"],
    bio: "Diagnostic-first chiropractor known for catching the cause everyone else missed. Combines Cox flexion-distraction, ART, and trigger-point dry needling. Treats a heavy youth-athlete caseload — swimmers, climbers, and competitive runners.",
    quote: "Dr. Steve was great. My son is a nationally-ranked swimmer and hadn't practiced in six weeks. After his appointment he was back in the pool the same day.",
    quoteAttribution: "William S. · Patient",
  },
  {
    id: "lindenfield",
    name: "Dr. Carter Lindenfield",
    credential: "Chiropractor · DC · CCSP",
    portrait: "assets/placeholder-portrait.svg",
    avatarColors: ["#7a5a6a", "#3e1f2a"],
    bio: "Patient-first communicator. Spends the first half of every intake listening, the second explaining exactly what he's doing and why. Treats the spectrum from acute lifters to chronic desk-warrior necks.",
    quote: "Dr. Lindenfield is awesome. He asks lots of questions and more importantly listens to you. He explains everything he's going to do in detail and just simply makes you feel comfortable.",
    quoteAttribution: "Eric B. · Patient",
  },
  {
    id: "perez",
    name: "Dr. Jesus Perez",
    credential: "Chiropractor · DC · CCSP",
    portrait: "assets/placeholder-portrait.svg",
    avatarColors: ["#5a7a6a", "#1f3e2a"],
    bio: "Functional-rehab side of the practice. CCSP, full-body ART, Cox-certified, trigger-point dry needling, FMS, RockTape. Specializes in return-to-play work — the bridge between treatment and full training load.",
  },
  {
    id: "rachal",
    name: "Dr. Zach Rachal",
    credential: "Chiropractor · DC · CCSP",
    portrait: "assets/placeholder-portrait.svg",
    avatarColors: ["#7a6a5a", "#3e2a1f"],
    bio: "Strength-sport background. Treats the lifters and the field-sport athletes — anyone whose problem involves chronic asymmetry under load. Heavy emphasis on the diagnostic screen before the treatment plan.",
  },
];

/* ============================================================
   TestimonialGrid — 3 cards on paper-warm.
   PATIENT or ATHLETE eyebrow, optional magenta star rating.
   ============================================================ */
function TestimonialGrid({
  eyebrow = "What athletes and patients say",
  headline = "Specific. Earned.",
  emphasis = "Not hype.",
  emphasisStyle = "italic",
  items = DEFAULT_TESTIMONIALS,
}) {
  const emphasisEl = emphasis
    ? (emphasisStyle === "italic"
        ? <em style={{ fontStyle: "italic" }}>{emphasis}</em>
        : <span style={{ color: "var(--magenta)" }}>{emphasis}</span>)
    : null;
  return (
    <section
      id="testimonials"
      data-screen-label="07 Testimonials"
      style={{ background: "var(--paper-warm)", padding: "var(--section-y) 0" }}
    >
      <S_Container width="content">
        <div className="ast-section-header-2col" style={{
          display: "grid", gridTemplateColumns: "5fr 1fr 6fr", gap: 32, marginBottom: 80, alignItems: "end",
        }}>
          <div>
            <S_Eyebrow color="magenta" style={{ marginBottom: 24 }}>{eyebrow}</S_Eyebrow>
            <h2 className="display-lg" style={{ color: "var(--ink)", textWrap: "balance" }}>
              {headline} {emphasisEl}
            </h2>
          </div>
        </div>

        <div className="ast-testimonial-grid" style={{
          display: "grid",
          gridTemplateColumns: "repeat(3, 1fr)",
          gap: 0,
        }}>
          {items.map((t, i) => (
            <div key={i} style={{
              padding: "0 36px",
              borderLeft: i % 3 === 0 ? 0 : "1px solid var(--divider)",
              display: "flex",
              flexDirection: "column",
              gap: 20,
              minHeight: 280,
            }}>
              <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center" }}>
                <S_Eyebrow color={t.type === "ATHLETE" ? "magenta" : "muted"}>{t.type}</S_Eyebrow>
                {t.rating && <StarRow value={t.rating}/>}
              </div>
              <p style={{
                fontFamily: "var(--font-display)",
                fontStyle: "italic",
                fontSize: 19,
                lineHeight: 1.45,
                color: "var(--ink)",
                margin: 0,
                flex: 1,
                fontVariationSettings: '"opsz" 28',
                textWrap: "pretty",
              }}>&ldquo;{t.quote}&rdquo;</p>
              <div>
                <div style={{ fontFamily: "var(--font-body)", fontWeight: 700, fontSize: 15, color: "var(--ink)" }}>{t.name}</div>
                <div className="eyebrow" style={{ color: "var(--muted)", marginTop: 6 }}>{t.role}</div>
              </div>
            </div>
          ))}
        </div>
      </S_Container>
    </section>
  );
}

function StarRow({ value = 5, max = 5 }) {
  return (
    <div style={{ display: "flex", gap: 2 }} aria-label={`${value} of ${max} stars`}>
      {Array.from({ length: max }).map((_, i) => (
        <svg key={i} width="14" height="14" viewBox="0 0 24 24" fill={i < value ? "var(--magenta)" : "none"} stroke="var(--magenta)" strokeWidth="1.5">
          <polygon points="12 2 15.09 8.26 22 9.27 17 14.14 18.18 21.02 12 17.77 5.82 21.02 7 14.14 2 9.27 8.91 8.26 12 2"/>
        </svg>
      ))}
    </div>
  );
}

const DEFAULT_TESTIMONIALS = [
  { type: "ATHLETE", rating: 5, quote: "She found a glute med problem I'd been training around for two seasons. Two months later I PR'd the marathon by four minutes.", name: "Lena R.",    role: "Marathoner · Austin" },
  { type: "PATIENT", rating: 5, quote: "AST is the only chiro I've been to that asks what I'm training for before deciding what to do. Real diagnosis, real plan.",        name: "Michael S.", role: "Patient · 10+ years" },
  { type: "ATHLETE", rating: 5, quote: "Saved my season. Two visits and I was back lifting; six weeks of rehab and the imbalance hasn't come back.",                       name: "Devin J.",   role: "Powerlifter · 308 class" },
];

/* ============================================================
   JournalRow — 3 cards horizontal. Hide if no items.
   ============================================================ */
function JournalRow({
  eyebrow = "Recovery journal",
  headline = "Notes from the treatment table.",
  items = DEFAULT_JOURNAL,
}) {
  if (!items || items.length === 0) return null;
  return (
    <section
      id="journal"
      data-screen-label="08 Journal row"
      style={{ background: "var(--paper)", padding: "var(--section-y) 0" }}
    >
      <S_Container width="content">
        <div style={{
          display: "flex", alignItems: "flex-end", justifyContent: "space-between",
          marginBottom: 72, gap: 32, flexWrap: "wrap",
        }}>
          <div style={{ maxWidth: 720 }}>
            <S_Eyebrow color="magenta" style={{ marginBottom: 24 }}>{eyebrow}</S_Eyebrow>
            <h2 className="display-lg" style={{ color: "var(--ink)", textWrap: "balance" }}>{headline}</h2>
          </div>
          <S_TextLink href="#all">View all entries &rarr;</S_TextLink>
        </div>

        <div className="ast-journal-grid" style={{
          display: "grid",
          gridTemplateColumns: "repeat(3, 1fr)",
          gap: 48,
        }}>
          {items.map(j => (
            <a key={j.title} href={j.url || "#"} className="ast-journal-card" style={{
              display: "flex", flexDirection: "column", gap: 20,
              textDecoration: "none", color: "inherit",
            }}>
              <div className="ast-photo" style={{
                aspectRatio: "4/3",
                borderRadius: "var(--radius-sm)",
                background: j.image
                  ? `#0F1F5E url('${j.image}') center/cover no-repeat`
                  : "linear-gradient(135deg, #2D3E8C, #0F1F5E)",
              }}/>
              <div className="eyebrow" style={{ color: "var(--muted)" }}>
                {j.date} &nbsp;&middot;&nbsp; {j.author}
              </div>
              <h3 style={{
                fontFamily: "var(--font-display)",
                fontWeight: 600,
                fontSize: 26,
                lineHeight: 1.15,
                letterSpacing: "-0.01em",
                color: "var(--ink)",
                fontVariationSettings: '"opsz" 40',
                margin: 0,
              }}>{j.title}</h3>
              <p className="body-sm" style={{ color: "var(--muted)", margin: 0, lineHeight: 1.55 }}>{j.preview}</p>
              <div>
                <span className="ast-text-link" style={{
                  color: "var(--magenta)", fontFamily: "var(--font-body)", fontWeight: 600, fontSize: 15,
                  textDecoration: "underline", textDecorationThickness: 1, textUnderlineOffset: 4,
                }}>Read more &rarr;</span>
              </div>
            </a>
          ))}
        </div>
      </S_Container>
    </section>
  );
}

const DEFAULT_JOURNAL = [
  {
    image: "assets/placeholder-modality.svg",
    date: "May 12, 2026", author: "Dr. Arbuckle",
    title: "Why your IT band isn't the problem",
    preview: "Lateral knee pain almost never starts at the IT band. The fix is usually two joints away — here's how to know where to look.",
    url: "#",
  },
  {
    image: "assets/placeholder-modality.svg",
    date: "April 28, 2026", author: "Dr. Thomson",
    title: "Cadence: the cheapest gait fix",
    preview: "If you're hurting and you can't change your shoes, change your cadence first. 5% higher, 90% of runners feel a difference inside a week.",
    url: "#",
  },
  {
    image: "assets/placeholder-modality.svg",
    date: "April 14, 2026", author: "Dr. Rachal",
    title: "How to deload without losing fitness",
    preview: "A two-week deload after an injury isn't a setback. Here's the framework we use with the powerlifters and the marathoners alike.",
    url: "#",
  },
];

window.AST = window.AST || {};
Object.assign(window.AST, {
  PositioningStatement, EditorialSection,
  ServiceGrid, ModalityCards, DoctorTeam,
  TestimonialGrid, JournalRow,
  DEFAULT_BODY_PARTS, DEFAULT_MODALITIES, DEFAULT_DOCTORS,
});
