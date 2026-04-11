import Link from "next/link";
import type { Metadata } from "next";
import { Fraunces, Manrope } from "next/font/google";
import {
  ArrowLeft,
  ArrowUpRight,
  Shield,
  Flame,
  Cctv,
  KeyRound,
  Network,
  Radio,
  Phone,
  MapPin,
} from "lucide-react";

const fraunces = Fraunces({
  subsets: ["latin"],
  weight: ["300", "400", "500", "600", "700"],
  variable: "--font-fraunces",
  axes: ["opsz", "SOFT"],
  display: "swap",
});

const manrope = Manrope({
  subsets: ["latin"],
  weight: ["300", "400", "500", "600", "700"],
  variable: "--font-manrope",
  display: "swap",
});

export const metadata: Metadata = {
  title: "Ironwood theme",
};

// Ironwood palette — warm graphite workshop
const BASE = "#0E1111";
const SURFACE = "#17201E";
const SURFACE_2 = "#1C2522";
const BRASS = "#C8A27B";
const BRASS_SOFT = "#D9BC96";
const PAPER = "#F2EDE4";
const PAPER_MUTED = "#B7B1A3";
const MUTED = "#6B6B66";
const HAIRLINE = "rgba(200,162,123,0.14)";

const services = [
  {
    num: "01",
    icon: Flame,
    title: "Fire Detection",
    blurb:
      "Code-compliant alarm design, installation, and annual inspection — supervised by a licensed technician on every job.",
  },
  {
    num: "02",
    icon: Shield,
    title: "Intrusion",
    blurb:
      "Layered detection for the people, records, and inventory that cannot afford a lapse in coverage.",
  },
  {
    num: "03",
    icon: KeyRound,
    title: "Access Control",
    blurb:
      "Cloud-managed credentials, auditable entry logs, and instant revocation without rekeying locks.",
  },
  {
    num: "04",
    icon: Cctv,
    title: "Surveillance",
    blurb:
      "4K camera systems engineered for evidentiary clarity, long retention, and quiet day-to-day reliability.",
  },
  {
    num: "05",
    icon: Network,
    title: "Networking",
    blurb:
      "Commercial-grade cabling and infrastructure — PoE switching, VLANs, managed Wi-Fi — built for continuity.",
  },
  {
    num: "06",
    icon: Radio,
    title: "Communication",
    blurb:
      "VoIP, paging, and intercom systems integrated cleanly into modern premises and historic buildings alike.",
  },
];

export default function IronwoodThemePreview() {
  return (
    <div
      className={`${fraunces.variable} ${manrope.variable} min-h-screen antialiased`}
      style={{
        backgroundColor: BASE,
        color: PAPER,
        fontFamily: "var(--font-manrope), system-ui, sans-serif",
      }}
    >
      <Grain />
      <ThemeSwitcher active="ironwood" />

      {/* =================================================================
          HEADER
          ================================================================= */}
      <header
        className="sticky top-0 z-40 border-b backdrop-blur-xl"
        style={{
          borderColor: HAIRLINE,
          backgroundColor: "rgba(14,17,17,0.82)",
        }}
      >
        <div className="mx-auto flex max-w-[1280px] items-center justify-between px-8 py-5">
          <div className="flex items-center gap-3">
            <div
              className="flex h-9 w-9 items-center justify-center rounded-sm"
              style={{
                border: `1px solid ${BRASS}`,
                color: BRASS,
              }}
            >
              <Shield className="h-4 w-4" strokeWidth={1.5} />
            </div>
            <div>
              <div
                className="text-[13px] font-medium leading-none tracking-[0.02em]"
                style={{
                  color: PAPER,
                  fontFamily: "var(--font-fraunces), serif",
                  fontFeatureSettings: '"ss01"',
                }}
              >
                Shielded Solutions
              </div>
              <div
                className="mt-1.5 text-[9px] uppercase leading-none tracking-[0.22em]"
                style={{ color: BRASS_SOFT }}
              >
                Lic. &amp; bonded · Pennsylvania
              </div>
            </div>
          </div>
          <nav className="hidden items-center gap-10 md:flex">
            {["Practice", "Services", "Work", "Journal", "Contact"].map(
              (label, i) => (
                <a
                  key={label}
                  href="#"
                  className="group relative text-[13px] tracking-wide transition-colors"
                  style={{ color: PAPER_MUTED }}
                >
                  <span
                    className="mr-2 font-mono text-[9px]"
                    style={{ color: BRASS }}
                  >
                    {String(i + 1).padStart(2, "0")}
                  </span>
                  {label}
                </a>
              )
            )}
          </nav>
          <a
            href="#"
            className="group inline-flex items-center gap-2 text-[13px] tracking-wide transition-all"
            style={{
              color: BRASS,
              borderBottom: `1px solid ${BRASS}`,
              paddingBottom: "2px",
            }}
          >
            Request a consultation
            <ArrowUpRight
              className="h-3.5 w-3.5 transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5"
              strokeWidth={1.5}
            />
          </a>
        </div>
      </header>

      {/* =================================================================
          HERO
          ================================================================= */}
      <section className="relative overflow-hidden">
        <div
          className="absolute inset-0 opacity-[0.35]"
          style={{
            background: `radial-gradient(ellipse 1400px 700px at 22% 18%, ${SURFACE_2}, transparent 60%), radial-gradient(ellipse 900px 500px at 85% 90%, rgba(200,162,123,0.06), transparent 60%)`,
          }}
        />
        <div className="relative mx-auto max-w-[1280px] px-8 pb-24 pt-32">
          {/* Eyebrow row */}
          <div
            className="mb-16 flex items-center gap-4 text-[11px] uppercase tracking-[0.24em]"
            style={{ color: BRASS }}
          >
            <span className="h-px w-12" style={{ backgroundColor: BRASS }} />
            <span>Est. 2013 · Volume I</span>
            <span className="ml-auto hidden md:inline-flex items-center gap-2" style={{ color: PAPER_MUTED }}>
              <MapPin className="h-3 w-3" strokeWidth={1.5} />
              Serving the Lehigh Valley &amp; greater Philadelphia
            </span>
          </div>

          {/* Huge editorial headline */}
          <div className="relative grid grid-cols-12 gap-6">
            <h1
              className="col-span-12 text-[80px] font-light leading-[0.95] tracking-[-0.02em] sm:text-[104px] lg:text-[128px]"
              style={{
                color: PAPER,
                fontFamily: "var(--font-fraunces), serif",
                fontFeatureSettings: '"ss01", "ss02"',
                fontVariationSettings: '"opsz" 144, "SOFT" 20',
              }}
            >
              Security
              <br />
              <span style={{ color: BRASS, fontStyle: "italic" }}>
                as a craft.
              </span>
            </h1>
          </div>

          {/* Sub + CTA row */}
          <div className="mt-20 grid grid-cols-12 gap-6">
            <div className="col-span-12 md:col-span-5">
              <p
                className="text-[17px] leading-relaxed"
                style={{ color: PAPER_MUTED, maxWidth: "42ch" }}
              >
                Thirteen years of fire, intrusion, access control, and
                surveillance work across Pennsylvania. Every system designed
                and installed by the same two licensed hands that will return
                to service it.
              </p>
              <div className="mt-10 flex flex-wrap items-center gap-6">
                <a
                  href="#"
                  className="group inline-flex items-center gap-3 px-8 py-4 text-[13px] uppercase tracking-[0.12em] transition-all"
                  style={{ backgroundColor: BRASS, color: BASE }}
                >
                  Request a walkthrough
                  <ArrowUpRight
                    className="h-4 w-4 transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5"
                    strokeWidth={1.75}
                  />
                </a>
                <a
                  href="#"
                  className="inline-flex items-center gap-2 text-[13px] tracking-wide"
                  style={{ color: PAPER }}
                >
                  <Phone className="h-3.5 w-3.5" style={{ color: BRASS }} />
                  (877) 877-5692
                </a>
              </div>
            </div>

            {/* Right-side specifier column — feels like an architectural studio */}
            <div className="col-span-12 md:col-start-8 md:col-span-5">
              <div
                className="border-l pl-6"
                style={{ borderColor: HAIRLINE }}
              >
                <p
                  className="text-[10px] uppercase tracking-[0.2em]"
                  style={{ color: BRASS }}
                >
                  Current practice
                </p>
                <dl className="mt-5 space-y-3 text-[12px]">
                  {[
                    ["Licensure", "PA Limited Energy LE-0013"],
                    ["Partnerships", "Honeywell · Alarm.com · Brivo"],
                    ["Monitoring", "UL-listed central station, 24/7"],
                    ["Service area", "Lehigh Valley, Philly, South Jersey"],
                    ["Founded", "Allentown, 2013"],
                  ].map(([k, v]) => (
                    <div
                      key={k as string}
                      className="flex items-baseline justify-between gap-8 border-b py-2"
                      style={{ borderColor: HAIRLINE }}
                    >
                      <dt
                        className="text-[10px] uppercase tracking-[0.14em]"
                        style={{ color: MUTED }}
                      >
                        {k}
                      </dt>
                      <dd
                        className="text-right"
                        style={{ color: PAPER, letterSpacing: "0.01em" }}
                      >
                        {v}
                      </dd>
                    </div>
                  ))}
                </dl>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* =================================================================
          OVERTURE DIVIDER
          ================================================================= */}
      <section className="border-y" style={{ borderColor: HAIRLINE }}>
        <div className="mx-auto grid max-w-[1280px] grid-cols-12 gap-6 px-8 py-12">
          <div
            className="col-span-12 md:col-span-3 text-[10px] uppercase tracking-[0.24em]"
            style={{ color: BRASS }}
          >
            § I · Services
          </div>
          <div className="col-span-12 md:col-span-9">
            <p
              className="text-[28px] leading-[1.15] tracking-[-0.01em]"
              style={{
                color: PAPER,
                fontFamily: "var(--font-fraunces), serif",
                fontFeatureSettings: '"ss01"',
              }}
            >
              Six disciplines. One accountable crew.
              <span style={{ color: BRASS }}> </span>
              <em style={{ color: BRASS_SOFT, fontStyle: "italic" }}>
                Designed, installed, and cared for by the same people.
              </em>
            </p>
          </div>
        </div>
      </section>

      {/* =================================================================
          SERVICES INDEX
          ================================================================= */}
      <section className="mx-auto max-w-[1280px] px-8 py-24">
        <div
          className="grid grid-cols-1 border"
          style={{ borderColor: HAIRLINE }}
        >
          {services.map((s, i) => {
            const Icon = s.icon;
            return (
              <div
                key={s.num}
                className="group grid grid-cols-12 items-start gap-6 px-6 py-10 transition-colors hover:bg-[#17201E]"
                style={{
                  borderTop: i === 0 ? "none" : `1px solid ${HAIRLINE}`,
                }}
              >
                <div
                  className="col-span-2 font-mono text-[11px] tracking-[0.1em]"
                  style={{ color: BRASS }}
                >
                  {s.num}
                </div>
                <div className="col-span-4">
                  <div className="flex items-start gap-4">
                    <Icon
                      className="mt-1 h-4 w-4 shrink-0"
                      strokeWidth={1.25}
                      style={{ color: BRASS }}
                    />
                    <h3
                      className="text-[28px] leading-[1] tracking-[-0.01em]"
                      style={{
                        color: PAPER,
                        fontFamily: "var(--font-fraunces), serif",
                        fontFeatureSettings: '"ss01"',
                      }}
                    >
                      {s.title}
                    </h3>
                  </div>
                </div>
                <div className="col-span-12 md:col-span-5">
                  <p
                    className="text-[14px] leading-[1.7]"
                    style={{ color: PAPER_MUTED }}
                  >
                    {s.blurb}
                  </p>
                </div>
                <div className="col-span-1 flex justify-end">
                  <ArrowUpRight
                    className="h-5 w-5 transition-transform group-hover:-translate-y-1 group-hover:translate-x-1"
                    strokeWidth={1.25}
                    style={{ color: MUTED }}
                  />
                </div>
              </div>
            );
          })}
        </div>
      </section>

      {/* =================================================================
          SIGNATURE BLOCK PREVIEW (inline-sign)
          ================================================================= */}
      <section
        className="relative overflow-hidden border-y"
        style={{
          borderColor: HAIRLINE,
          backgroundColor: SURFACE,
        }}
      >
        <div className="mx-auto grid max-w-[1280px] grid-cols-12 gap-6 px-8 py-28">
          <div
            className="col-span-12 md:col-span-3 text-[10px] uppercase tracking-[0.24em]"
            style={{ color: BRASS }}
          >
            § II · Paperwork
          </div>
          <div className="col-span-12 md:col-span-9">
            <h2
              className="text-[56px] leading-[1] tracking-[-0.02em]"
              style={{
                color: PAPER,
                fontFamily: "var(--font-fraunces), serif",
                fontFeatureSettings: '"ss01"',
                fontVariationSettings: '"opsz" 144, "SOFT" 20',
              }}
            >
              Agreements that respect the
              <br />
              <em style={{ color: BRASS, fontStyle: "italic" }}>
                gravity of the moment.
              </em>
            </h2>
            <p
              className="mt-6 max-w-xl text-[15px] leading-relaxed"
              style={{ color: PAPER_MUTED }}
            >
              Every contract is signed inline by both parties, audit-logged,
              and stored with a SHA-256 content hash. No printing, no scanning,
              no chasing down a DocuSign envelope.
            </p>

            {/* The contract frame */}
            <div
              className="mt-14 rounded-sm p-12"
              style={{
                backgroundColor: PAPER,
                color: BASE,
                boxShadow:
                  "0 60px 120px -40px rgba(0,0,0,0.6), 0 0 0 1px rgba(200,162,123,0.2)",
              }}
            >
              <div className="text-center">
                <p
                  className="text-[10px] uppercase tracking-[0.24em]"
                  style={{ color: BRASS, fontWeight: 600 }}
                >
                  Article IX
                </p>
                <h3
                  className="mt-2 text-[22px]"
                  style={{
                    fontFamily: "var(--font-fraunces), serif",
                    color: BASE,
                    fontFeatureSettings: '"ss01"',
                  }}
                >
                  Acceptance
                </h3>
                <div className="mx-auto mt-3 flex items-center justify-center">
                  <div
                    className="h-px w-12"
                    style={{ backgroundColor: BRASS }}
                  />
                  <Shield
                    className="mx-3 h-3 w-3"
                    strokeWidth={1.5}
                    style={{ color: BRASS }}
                  />
                  <div
                    className="h-px w-12"
                    style={{ backgroundColor: BRASS }}
                  />
                </div>
                <p
                  className="mx-auto mt-6 max-w-2xl text-[13px] leading-[1.7]"
                  style={{ color: "#474238" }}
                >
                  By affixing their signature below, each party acknowledges
                  that it has read, understood, and agrees to be bound by all
                  terms and conditions of this Master Service Agreement.
                </p>
              </div>

              <div className="mt-12 grid grid-cols-1 gap-12 md:grid-cols-2">
                {/* Signed side */}
                <div>
                  <p
                    className="text-[10px] uppercase tracking-[0.18em]"
                    style={{ color: BRASS, fontWeight: 600 }}
                  >
                    For Shielded Solutions
                  </p>
                  <p
                    className="mt-6 text-[44px] leading-none"
                    style={{
                      fontFamily:
                        "'Pinyon Script', 'Brush Script MT', cursive",
                      color: BASE,
                    }}
                  >
                    Matthew Fisher
                  </p>
                  <div
                    className="mt-2 border-b"
                    style={{ borderColor: "#BFB69F" }}
                  />
                  <p
                    className="mt-2 text-[9px] uppercase tracking-[0.2em]"
                    style={{ color: "#7C7464" }}
                  >
                    Signature
                  </p>
                  <p
                    className="mt-5 text-[13px]"
                    style={{ color: BASE }}
                  >
                    Matthew Fisher&nbsp;&nbsp;·&nbsp;&nbsp;Owner
                  </p>
                  <p
                    className="mt-1 text-[11px] italic"
                    style={{ color: "#7C7464" }}
                  >
                    Executed this 11th day of April, A.D. 2026
                  </p>
                </div>
                {/* Editable side (the user's turn) */}
                <div
                  className="relative -m-4 rounded-sm p-4"
                  style={{
                    backgroundColor: "rgba(200,162,123,0.08)",
                    border: `1px solid ${BRASS}`,
                  }}
                >
                  <span
                    className="absolute -top-2.5 right-4 px-3 py-0.5 text-[9px] font-semibold uppercase tracking-[0.2em]"
                    style={{ backgroundColor: BRASS, color: BASE }}
                  >
                    Your turn
                  </span>
                  <p
                    className="text-[10px] uppercase tracking-[0.18em]"
                    style={{ color: BRASS, fontWeight: 600 }}
                  >
                    For Young Professional Plaza
                  </p>
                  <p
                    className="mt-6 text-[44px] leading-none italic"
                    style={{
                      fontFamily:
                        "'Pinyon Script', 'Brush Script MT', cursive",
                      color: "#D8CEBB",
                    }}
                  >
                    Your name
                  </p>
                  <div
                    className="mt-2 border-b"
                    style={{ borderColor: "#BFB69F" }}
                  />
                  <p
                    className="mt-2 text-[9px] uppercase tracking-[0.2em]"
                    style={{ color: "#7C7464" }}
                  >
                    Signature
                  </p>
                  <div
                    className="mt-4 rounded-sm px-4 py-3 text-[12px] italic"
                    style={{
                      backgroundColor: PAPER,
                      border: `1px solid ${BRASS}`,
                      color: "#7C7464",
                    }}
                  >
                    Type your full name to sign
                  </div>
                  <p
                    className="mt-2 text-[9px] uppercase tracking-[0.2em]"
                    style={{ color: "#7C7464" }}
                  >
                    Printed Name / Title
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* =================================================================
          CTA
          ================================================================= */}
      <section>
        <div className="mx-auto max-w-[1280px] px-8 py-28 text-center">
          <p
            className="text-[10px] uppercase tracking-[0.24em]"
            style={{ color: BRASS }}
          >
            § III · Begin
          </p>
          <h3
            className="mx-auto mt-6 max-w-3xl text-[56px] leading-[1.05] tracking-[-0.02em]"
            style={{
              color: PAPER,
              fontFamily: "var(--font-fraunces), serif",
              fontFeatureSettings: '"ss01"',
              fontVariationSettings: '"opsz" 144, "SOFT" 20',
            }}
          >
            A walk of the property,
            <br />
            <em style={{ color: BRASS, fontStyle: "italic" }}>
              then a thoughtful proposal.
            </em>
          </h3>
          <p
            className="mx-auto mt-8 max-w-lg text-[15px] leading-relaxed"
            style={{ color: PAPER_MUTED }}
          >
            Every engagement begins with an on-site consultation. No sales
            scripts, no pressure — just an honest assessment of what your
            property actually needs.
          </p>
          <a
            href="#"
            className="group mt-14 inline-flex items-center gap-3 px-10 py-5 text-[12px] uppercase tracking-[0.18em] transition-all"
            style={{ backgroundColor: BRASS, color: BASE }}
          >
            Schedule a consultation
            <ArrowUpRight
              className="h-4 w-4 transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5"
              strokeWidth={1.5}
            />
          </a>
        </div>
      </section>

      {/* =================================================================
          FOOTER
          ================================================================= */}
      <footer className="border-t" style={{ borderColor: HAIRLINE }}>
        <div className="mx-auto grid max-w-[1280px] grid-cols-12 gap-6 px-8 py-16">
          <div className="col-span-12 md:col-span-4">
            <div className="flex items-center gap-3">
              <div
                className="flex h-9 w-9 items-center justify-center rounded-sm"
                style={{ border: `1px solid ${BRASS}`, color: BRASS }}
              >
                <Shield className="h-4 w-4" strokeWidth={1.5} />
              </div>
              <div>
                <div
                  className="text-[13px]"
                  style={{
                    fontFamily: "var(--font-fraunces), serif",
                    color: PAPER,
                  }}
                >
                  Shielded Solutions
                </div>
                <div
                  className="mt-1 text-[9px] uppercase tracking-[0.22em]"
                  style={{ color: BRASS_SOFT }}
                >
                  Est. 2013 · Pennsylvania
                </div>
              </div>
            </div>
            <p
              className="mt-8 max-w-xs text-[12px] leading-[1.7]"
              style={{ color: PAPER_MUTED }}
            >
              A two-person licensed practice serving commercial and select
              residential clients across the Lehigh Valley and greater
              Philadelphia.
            </p>
          </div>
          {[
            {
              heading: "Practice",
              items: ["About", "Work", "Licensing", "Service Area"],
            },
            {
              heading: "Services",
              items: ["Fire", "Intrusion", "Access", "Surveillance"],
            },
            {
              heading: "Contact",
              items: [
                "(877) 877-5692",
                "matt@shielded.solutions",
                "Allentown, PA",
              ],
            },
          ].map((col) => (
            <div key={col.heading} className="col-span-6 md:col-span-2 md:col-start-auto">
              <div
                className="text-[10px] uppercase tracking-[0.18em]"
                style={{ color: BRASS }}
              >
                {col.heading}
              </div>
              <ul className="mt-5 space-y-3">
                {col.items.map((item) => (
                  <li
                    key={item}
                    className="text-[12px]"
                    style={{ color: PAPER_MUTED }}
                  >
                    {item}
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>
        <div
          className="border-t py-6"
          style={{ borderColor: HAIRLINE, backgroundColor: SURFACE }}
        >
          <div className="mx-auto flex max-w-[1280px] items-center justify-between px-8 text-[10px] uppercase tracking-[0.18em]">
            <span style={{ color: MUTED }}>
              © {new Date().getFullYear()} Shielded Solutions LLC
            </span>
            <span style={{ color: MUTED }}>
              Licensed · Bonded · Insured · PA LE-0013
            </span>
          </div>
        </div>
      </footer>

      <PageLoadAnimations />
    </div>
  );
}

// ---------------------------------------------------------------------------
// Subtle grain overlay — gives the dark surface physical weight (workshop
// feel) without being noisy. Pure SVG feTurbulence, baked into a fixed
// position div so it costs nothing on scroll.
// ---------------------------------------------------------------------------
function Grain() {
  return (
    <div
      className="pointer-events-none fixed inset-0 z-30"
      style={{
        backgroundImage: `url("data:image/svg+xml,%3Csvg viewBox='0 0 200 200' xmlns='http://www.w3.org/2000/svg'%3E%3Cfilter id='n'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='0.9' numOctaves='2' stitchTiles='stitch'/%3E%3CfeColorMatrix values='0 0 0 0 0.78 0 0 0 0 0.64 0 0 0 0 0.48 0 0 0 0.12 0'/%3E%3C/filter%3E%3Crect width='100%25' height='100%25' filter='url(%23n)'/%3E%3C/svg%3E")`,
        mixBlendMode: "overlay",
        opacity: 0.5,
      }}
    />
  );
}

function PageLoadAnimations() {
  return (
    <style>{`
      @keyframes ironwoodRise {
        from { opacity: 0; transform: translateY(16px); }
        to   { opacity: 1; transform: translateY(0); }
      }
      h1, h2, h3, section p { animation: ironwoodRise 0.9s cubic-bezier(0.2, 0.7, 0.1, 1) both; }
      h1 { animation-delay: 60ms; }
      h2 { animation-delay: 120ms; }
      h3 { animation-delay: 180ms; }
      section p { animation-delay: 240ms; }
    `}</style>
  );
}

function ThemeSwitcher({
  active,
}: {
  active: "shield" | "ironwood" | "beacon";
}) {
  return (
    <div
      className="fixed bottom-6 left-6 z-50 flex items-center gap-2 rounded-sm border px-3 py-2 text-[10px] uppercase tracking-[0.18em] backdrop-blur"
      style={{
        borderColor: "rgba(200,162,123,0.4)",
        backgroundColor: "rgba(14,17,17,0.85)",
        color: "#F2EDE4",
      }}
    >
      <Link
        href="/themes"
        className="flex items-center gap-1"
        style={{ color: "#B7B1A3" }}
      >
        <ArrowLeft className="h-3 w-3" />
        All
      </Link>
      <span className="h-3 w-px" style={{ backgroundColor: "#6B6B66" }} />
      <div className="flex items-center gap-1">
        {(["shield", "ironwood", "beacon"] as const).map((t) => (
          <Link
            key={t}
            href={`/themes/${t}`}
            className="px-2 py-1"
            style={
              active === t
                ? { backgroundColor: "#C8A27B", color: "#0E1111" }
                : { color: "#B7B1A3" }
            }
          >
            {t}
          </Link>
        ))}
      </div>
    </div>
  );
}
