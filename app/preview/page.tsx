import type { Metadata } from "next";
import {
  Flame,
  ShieldCheck,
  KeyRound,
  Cctv,
  Network,
  Radio,
  ArrowUpRight,
  Phone,
  Star,
  MapPin,
  Check,
} from "lucide-react";

export const metadata: Metadata = {
  title: "Preview — Beacon",
  robots: { index: false, follow: false },
};

/* ── Beacon palette ─────────────────────────────────────────── */
const BASE = "#0A0C0D";
const SURFACE = "#11171A";
const SURFACE_2 = "#171F22";
const PATINA = "#7FB2A8";
const PATINA_HOT = "#A4D4CB";
const INK = "#EDEFEE";
const INK_MUTED = "#8A9398";
const FAINT = "#5B6468";
const HAIR = "rgba(237,239,238,0.09)";
const HAIR_HOT = "rgba(127,178,168,0.22)";

const FONT = "var(--font-geist), system-ui, sans-serif";
const MONO = "var(--font-geist-mono), ui-monospace, monospace";

const PHONE = "(732) 737-7680";
const TEL = "tel:+17327377680";
const BOOK = "https://cal.com/shielded-solutions-c9lhtw/assessment";

const services = [
  { n: "01", icon: Flame, title: "Fire Detection", blurb: "Code-compliant alarm design, installation, and inspection — supervised by a licensed technician on every job." },
  { n: "02", icon: ShieldCheck, title: "Intrusion Alarms", blurb: "Layered detection with Alarm.com smart control and 24/7 professional monitoring behind it." },
  { n: "03", icon: KeyRound, title: "Access Control", blurb: "Cloud-managed credentials, auditable entry logs, and instant revocation — no rekeying locks." },
  { n: "04", icon: Cctv, title: "Surveillance", blurb: "Camera systems engineered for evidentiary clarity, long retention, and quiet day-to-day reliability." },
  { n: "05", icon: Network, title: "Networking", blurb: "Commercial-grade cabling, PoE switching, VLANs, managed Wi-Fi — the backbone every system rides on." },
  { n: "06", icon: Radio, title: "Communication", blurb: "VoIP, paging, and intercom integrated cleanly into modern premises and historic buildings alike." },
];

const reviews = [
  { name: "Dean Storm", org: "Your Home LLC", quote: "From start to finish, Matthew demonstrated outstanding professionalism and expertise. His pricing was fair and transparent, with no hidden surprises. We absolutely recommend Shielded." },
  { name: "Laurie M.", org: "Homeowner", quote: "Matthew is very knowledgeable and knows how to get the project done. He installed our security cameras and computer networking. I would not hesitate to recommend him." },
  { name: "Carolyn Franklin", org: "Homeowner", quote: "Matthew responds very quickly to troubleshooting that arises. His rates are very reasonable. Friendly, listens well, and helps us be kind to ourselves over our own missteps." },
];

export default function BeaconPreview() {
  return (
    <div style={{ backgroundColor: BASE, color: INK, fontFamily: FONT, minHeight: "100vh", overflowX: "hidden" }}>
      <Grain />

      {/* ── Header ── */}
      <header style={{ position: "sticky", top: 0, zIndex: 50, backdropFilter: "blur(14px)", backgroundColor: "rgba(10,12,13,0.72)", borderBottom: `1px solid ${HAIR}` }}>
        <div style={{ maxWidth: 1240, margin: "0 auto", padding: "16px 28px", display: "flex", alignItems: "center", justifyContent: "space-between" }}>
          <div style={{ display: "flex", alignItems: "center", gap: 11 }}>
            <Mark />
            <span style={{ fontSize: 15, fontWeight: 600, letterSpacing: "0.16em", textTransform: "uppercase" }}>Shielded <span style={{ color: PATINA }}>Solutions</span></span>
          </div>
          <nav className="bcn-nav" style={{ display: "flex", gap: 34, fontSize: 13.5, color: INK_MUTED }}>
            {["Services", "Why Us", "Coverage", "Reviews"].map((l) => (
              <a key={l} href="#" style={{ textDecoration: "none", color: "inherit" }} className="bcn-navlink">{l}</a>
            ))}
          </nav>
          <div style={{ display: "flex", alignItems: "center", gap: 18 }}>
            <a href={TEL} className="bcn-phone" style={{ display: "flex", alignItems: "center", gap: 7, color: INK, textDecoration: "none", fontSize: 13.5, fontFamily: MONO }}>
              <Phone size={14} style={{ color: PATINA }} /> {PHONE}
            </a>
            <a href={BOOK} target="_blank" rel="noopener" className="bcn-cta" style={{ display: "inline-flex", alignItems: "center", gap: 7, padding: "10px 18px", borderRadius: 999, background: PATINA, color: "#06201B", fontSize: 13.5, fontWeight: 600, textDecoration: "none" }}>
              Book Assessment <ArrowUpRight size={15} />
            </a>
          </div>
        </div>
      </header>

      {/* ── Hero ── */}
      <section style={{ position: "relative" }}>
        <div style={{ position: "absolute", inset: 0, background: `radial-gradient(900px 520px at 78% 8%, rgba(127,178,168,0.10), transparent 60%), radial-gradient(700px 500px at 8% 90%, rgba(127,178,168,0.05), transparent 55%)`, pointerEvents: "none" }} />
        <div style={{ position: "relative", maxWidth: 1240, margin: "0 auto", padding: "104px 28px 88px", display: "grid", gridTemplateColumns: "1.15fr 0.85fr", gap: 56, alignItems: "center" }} className="bcn-hero">
          <div className="bcn-reveal">
            <div style={{ display: "inline-flex", alignItems: "center", gap: 10, fontSize: 11, letterSpacing: "0.2em", textTransform: "uppercase", color: PATINA, fontFamily: MONO, border: `1px solid ${HAIR_HOT}`, borderRadius: 999, padding: "6px 14px", marginBottom: 30 }}>
              <span style={{ width: 6, height: 6, borderRadius: 99, background: PATINA, boxShadow: `0 0 10px ${PATINA}` }} /> Licensed · Bonded · Oregon &amp; Washington
            </div>
            <h1 style={{ fontSize: "clamp(44px, 6vw, 78px)", lineHeight: 1.02, letterSpacing: "-0.03em", fontWeight: 600, margin: 0 }}>
              Whole-property security,<br /><span style={{ color: PATINA }}>engineered by one team.</span>
            </h1>
            <p style={{ marginTop: 26, fontSize: 18, lineHeight: 1.6, color: INK_MUTED, maxWidth: "46ch" }}>
              Fire, intrusion, access control, surveillance, networking, and communication — designed, installed, and monitored by the same licensed crew across the greater Portland metro.
            </p>
            <div style={{ marginTop: 36, display: "flex", gap: 14, flexWrap: "wrap" }}>
              <a href={BOOK} target="_blank" rel="noopener" className="bcn-cta" style={{ display: "inline-flex", alignItems: "center", gap: 8, padding: "15px 26px", borderRadius: 999, background: PATINA, color: "#06201B", fontWeight: 600, textDecoration: "none", fontSize: 15 }}>
                Book a Free Assessment <ArrowUpRight size={17} />
              </a>
              <a href={TEL} className="bcn-ghost" style={{ display: "inline-flex", alignItems: "center", gap: 8, padding: "15px 26px", borderRadius: 999, border: `1px solid ${HAIR}`, color: INK, textDecoration: "none", fontSize: 15, fontFamily: MONO }}>
                <Phone size={16} /> {PHONE}
              </a>
            </div>
          </div>
          {/* Hero visual slot */}
          <div className="bcn-reveal bcn-d2" style={{ position: "relative", aspectRatio: "4/5", borderRadius: 18, border: `1px solid ${HAIR}`, background: `linear-gradient(160deg, ${SURFACE_2}, ${BASE})`, overflow: "hidden" }}>
            <div style={{ position: "absolute", inset: 0, display: "grid", placeItems: "center", color: FAINT }}>
              <div style={{ textAlign: "center" }}>
                <Cctv size={40} style={{ color: PATINA, opacity: 0.7 }} />
                <div style={{ fontFamily: MONO, fontSize: 11, marginTop: 12, letterSpacing: "0.1em" }}>PHOTO: install / team / truck</div>
              </div>
            </div>
            <div style={{ position: "absolute", left: 18, bottom: 18, right: 18, display: "flex", justifyContent: "space-between", fontFamily: MONO, fontSize: 11, color: INK_MUTED }}>
              <span>EST. 2013</span><span style={{ color: PATINA }}>● ARMED</span>
            </div>
          </div>
        </div>
        {/* Trust strip */}
        <div style={{ borderTop: `1px solid ${HAIR}`, borderBottom: `1px solid ${HAIR}` }}>
          <div style={{ maxWidth: 1240, margin: "0 auto", padding: "20px 28px", display: "flex", gap: 40, flexWrap: "wrap", alignItems: "center", fontSize: 13, color: INK_MUTED, fontFamily: MONO }}>
            <span style={{ color: FAINT, letterSpacing: "0.14em", textTransform: "uppercase", fontSize: 11 }}>Trusted partners</span>
            <span>Honeywell</span><span>Alarm.com</span>
            <span style={{ marginLeft: "auto", display: "flex", alignItems: "center", gap: 6 }}><Star size={13} style={{ color: PATINA, fill: PATINA }} /> 5.0 from real client reviews</span>
          </div>
        </div>
      </section>

      {/* ── Services ── */}
      <section style={{ maxWidth: 1240, margin: "0 auto", padding: "96px 28px" }}>
        <div style={{ display: "flex", alignItems: "flex-end", justifyContent: "space-between", flexWrap: "wrap", gap: 16, marginBottom: 52 }}>
          <div>
            <div style={{ fontFamily: MONO, fontSize: 11, letterSpacing: "0.2em", textTransform: "uppercase", color: PATINA }}>What we do</div>
            <h2 style={{ fontSize: "clamp(30px,4vw,46px)", fontWeight: 600, letterSpacing: "-0.02em", margin: "12px 0 0" }}>Six disciplines, one team.</h2>
          </div>
          <p style={{ color: INK_MUTED, maxWidth: "38ch", fontSize: 15.5, lineHeight: 1.6 }}>Most shops do one slice. We design the whole stack so the pieces actually talk to each other.</p>
        </div>
        <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(300px, 1fr))", gap: 1, background: HAIR, border: `1px solid ${HAIR}`, borderRadius: 16, overflow: "hidden" }}>
          {services.map((s) => (
            <div key={s.n} className="bcn-svc" style={{ background: BASE, padding: "34px 30px", position: "relative" }}>
              <div style={{ display: "flex", justifyContent: "space-between", alignItems: "flex-start" }}>
                <s.icon size={26} style={{ color: PATINA }} strokeWidth={1.5} />
                <span style={{ fontFamily: MONO, fontSize: 13, color: FAINT }}>{s.n}</span>
              </div>
              <h3 style={{ fontSize: 20, fontWeight: 600, margin: "22px 0 10px" }}>{s.title}</h3>
              <p style={{ color: INK_MUTED, fontSize: 14.5, lineHeight: 1.6, margin: 0 }}>{s.blurb}</p>
            </div>
          ))}
        </div>
      </section>

      {/* ── Differentiator ── */}
      <section style={{ background: SURFACE, borderTop: `1px solid ${HAIR}`, borderBottom: `1px solid ${HAIR}` }}>
        <div style={{ maxWidth: 1240, margin: "0 auto", padding: "90px 28px", display: "grid", gridTemplateColumns: "1fr 1fr", gap: 56, alignItems: "center" }} className="bcn-hero">
          <div>
            <div style={{ fontFamily: MONO, fontSize: 11, letterSpacing: "0.2em", textTransform: "uppercase", color: PATINA }}>Why Shielded</div>
            <h2 style={{ fontSize: "clamp(28px,3.5vw,42px)", fontWeight: 600, letterSpacing: "-0.02em", margin: "12px 0 20px", lineHeight: 1.1 }}>Your security is only as strong as the network it runs on.</h2>
            <p style={{ color: INK_MUTED, fontSize: 16, lineHeight: 1.65 }}>
              Founders <span style={{ color: INK }}>David Wachter</span> (licensed limited energy technician, 13+ years) and <span style={{ color: INK }}>Matthew Fisher</span> (networking &amp; communications) bring the rare combination of life-safety credentials and real IT. Cameras, access, and alarms all live on the network we build — so nothing is bolted on as an afterthought.
            </p>
          </div>
          <div style={{ display: "grid", gap: 14 }}>
            {[
              ["Licensed, bonded & insured", "Work supervised by a licensed limited energy technician on every job."],
              ["24/7 professional monitoring", "Alarm.com-powered, with smart control from your phone."],
              ["One accountable team", "The people who design it install it and service it. No subcontractor roulette."],
            ].map(([t, d]) => (
              <div key={t} style={{ display: "flex", gap: 14, padding: "20px 22px", borderRadius: 13, border: `1px solid ${HAIR}`, background: BASE }}>
                <div style={{ flexShrink: 0, width: 34, height: 34, borderRadius: 9, display: "grid", placeItems: "center", background: "rgba(127,178,168,0.12)" }}><Check size={17} style={{ color: PATINA }} /></div>
                <div><div style={{ fontWeight: 600, fontSize: 15.5 }}>{t}</div><div style={{ color: INK_MUTED, fontSize: 14, marginTop: 3, lineHeight: 1.5 }}>{d}</div></div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ── Reviews ── */}
      <section style={{ maxWidth: 1240, margin: "0 auto", padding: "96px 28px" }}>
        <div style={{ fontFamily: MONO, fontSize: 11, letterSpacing: "0.2em", textTransform: "uppercase", color: PATINA }}>Reviews</div>
        <h2 style={{ fontSize: "clamp(28px,3.5vw,42px)", fontWeight: 600, letterSpacing: "-0.02em", margin: "12px 0 44px" }}>What clients actually say.</h2>
        <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(300px,1fr))", gap: 20 }}>
          {reviews.map((r) => (
            <figure key={r.name} className="bcn-svc" style={{ margin: 0, padding: "28px 26px", borderRadius: 15, border: `1px solid ${HAIR}`, background: SURFACE }}>
              <div style={{ display: "flex", gap: 3, marginBottom: 16 }}>{[...Array(5)].map((_, i) => <Star key={i} size={15} style={{ color: PATINA, fill: PATINA }} />)}</div>
              <blockquote style={{ margin: 0, fontSize: 15, lineHeight: 1.6, color: INK }}>“{r.quote}”</blockquote>
              <figcaption style={{ marginTop: 18, fontSize: 13.5, color: INK_MUTED }}><span style={{ color: INK, fontWeight: 600 }}>{r.name}</span> · {r.org}</figcaption>
            </figure>
          ))}
        </div>
      </section>

      {/* ── Coverage + CTA ── */}
      <section style={{ background: SURFACE_2, borderTop: `1px solid ${HAIR}` }}>
        <div style={{ maxWidth: 1240, margin: "0 auto", padding: "84px 28px", display: "grid", gridTemplateColumns: "1fr 1fr", gap: 56 }} className="bcn-hero">
          <div>
            <div style={{ display: "flex", alignItems: "center", gap: 9, fontFamily: MONO, fontSize: 11, letterSpacing: "0.2em", textTransform: "uppercase", color: PATINA }}><MapPin size={14} /> Coverage</div>
            <h2 style={{ fontSize: "clamp(26px,3vw,38px)", fontWeight: 600, letterSpacing: "-0.02em", margin: "12px 0 16px", lineHeight: 1.1 }}>Western Oregon &amp; Southern Washington.</h2>
            <p style={{ color: INK_MUTED, fontSize: 15.5, lineHeight: 1.6 }}>Serving the greater Portland metro on both sides of the river. Phone every day 8am–10pm · scheduling Mon–Fri 8am–5pm · emergency availability on request.</p>
          </div>
          <div style={{ display: "flex", flexDirection: "column", justifyContent: "center", gap: 18, padding: "32px 30px", borderRadius: 16, border: `1px solid ${HAIR_HOT}`, background: `linear-gradient(150deg, rgba(127,178,168,0.08), ${BASE})` }}>
            <h3 style={{ fontSize: 24, fontWeight: 600, margin: 0 }}>Ready when you are.</h3>
            <p style={{ color: INK_MUTED, margin: 0, fontSize: 15 }}>Free, no-pressure on-site assessment. We walk the property and give you a straight recommendation.</p>
            <div style={{ display: "flex", gap: 12, flexWrap: "wrap" }}>
              <a href={BOOK} target="_blank" rel="noopener" className="bcn-cta" style={{ display: "inline-flex", alignItems: "center", gap: 8, padding: "14px 24px", borderRadius: 999, background: PATINA, color: "#06201B", fontWeight: 600, textDecoration: "none" }}>Book Assessment <ArrowUpRight size={16} /></a>
              <a href={TEL} className="bcn-ghost" style={{ display: "inline-flex", alignItems: "center", gap: 8, padding: "14px 24px", borderRadius: 999, border: `1px solid ${HAIR}`, color: INK, textDecoration: "none", fontFamily: MONO }}><Phone size={15} /> {PHONE}</a>
            </div>
          </div>
        </div>
      </section>

      {/* ── Footer ── */}
      <footer style={{ borderTop: `1px solid ${HAIR}`, background: BASE }}>
        <div style={{ maxWidth: 1240, margin: "0 auto", padding: "48px 28px", display: "flex", justifyContent: "space-between", flexWrap: "wrap", gap: 24, alignItems: "center" }}>
          <div style={{ display: "flex", alignItems: "center", gap: 11 }}><Mark /><span style={{ fontSize: 14, fontWeight: 600, letterSpacing: "0.16em", textTransform: "uppercase" }}>Shielded Solutions</span></div>
          <div style={{ fontFamily: MONO, fontSize: 13, color: INK_MUTED, display: "flex", gap: 22, flexWrap: "wrap" }}>
            <a href={TEL} style={{ color: "inherit", textDecoration: "none" }}>{PHONE}</a>
            <a href="mailto:customerservice@shielded.solutions" style={{ color: "inherit", textDecoration: "none" }}>customerservice@shielded.solutions</a>
          </div>
          <div style={{ fontSize: 12, color: FAINT }}>© 2026 Shielded Solutions LLC</div>
        </div>
      </footer>

      <style>{`
        .bcn-navlink:hover { color: ${INK}; }
        .bcn-cta { transition: transform .15s ease, box-shadow .15s ease; }
        .bcn-cta:hover { transform: translateY(-1px); box-shadow: 0 10px 30px -10px ${PATINA}; }
        .bcn-ghost { transition: border-color .15s ease, color .15s ease; }
        .bcn-ghost:hover { border-color: ${HAIR_HOT}; color: ${PATINA_HOT}; }
        .bcn-svc { transition: background .2s ease; }
        .bcn-svc:hover { background: ${SURFACE_2} !important; }
        .bcn-reveal { animation: bcnUp .7s cubic-bezier(.2,.7,.2,1) both; }
        .bcn-d2 { animation-delay: .12s; }
        @keyframes bcnUp { from { opacity: 0; transform: translateY(18px); } to { opacity: 1; transform: none; } }
        @media (max-width: 860px) {
          .bcn-hero { grid-template-columns: 1fr !important; }
          .bcn-nav, .bcn-phone { display: none !important; }
        }
      `}</style>
    </div>
  );
}

function Mark() {
  return (
    <span style={{ display: "grid", placeItems: "center", width: 30, height: 30, borderRadius: 8, border: "1px solid rgba(127,178,168,0.4)", color: "#7FB2A8" }}>
      <ShieldCheck size={16} strokeWidth={1.75} />
    </span>
  );
}

function Grain() {
  return (
    <div aria-hidden style={{ position: "fixed", inset: 0, zIndex: 0, pointerEvents: "none", opacity: 0.04, mixBlendMode: "overlay", backgroundImage: "url(\"data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='120' height='120'%3E%3Cfilter id='n'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='0.9' numOctaves='2'/%3E%3C/filter%3E%3Crect width='100%25' height='100%25' filter='url(%23n)'/%3E%3C/svg%3E\")" }} />
  );
}
