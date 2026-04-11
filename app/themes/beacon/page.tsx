import Link from "next/link";
import type { Metadata } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import {
  ArrowLeft,
  ArrowRight,
  ArrowUpRight,
  Shield,
  Flame,
  Cctv,
  KeyRound,
  Network,
  Radio,
  Phone,
  Dot,
} from "lucide-react";

const geist = Geist({
  subsets: ["latin"],
  weight: ["300", "400", "500", "600", "700"],
  variable: "--font-geist",
  display: "swap",
});

const geistMono = Geist_Mono({
  subsets: ["latin"],
  weight: ["400", "500"],
  variable: "--font-geist-mono",
  display: "swap",
});

export const metadata: Metadata = {
  title: "Beacon theme",
};

// Beacon palette — modern dark with patina copper accent
const BASE = "#0A0C0D";
const SURFACE = "#13191C";
const SURFACE_2 = "#1A2124";
const PATINA = "#7FB2A8"; // oxidized copper / sea-green patina
const PATINA_HOT = "#A4D4CB";
const INK = "#EDEFEE";
const INK_MUTED = "#8A9398";
const MUTED = "#5B6468";
const HAIRLINE = "rgba(237,239,238,0.08)";
const HAIRLINE_HOT = "rgba(127,178,168,0.24)";

const services = [
  {
    id: "fire",
    icon: Flame,
    title: "Fire Detection",
    blurb:
      "Code-compliant alarm design, installation, and annual inspection.",
  },
  {
    id: "intrusion",
    icon: Shield,
    title: "Intrusion Alarms",
    blurb:
      "Layered detection backed by 24/7 UL-listed central station monitoring.",
  },
  {
    id: "access",
    icon: KeyRound,
    title: "Access Control",
    blurb:
      "Cloud-managed credentials. Mobile access. Instant revocation.",
  },
  {
    id: "surveillance",
    icon: Cctv,
    title: "Surveillance",
    blurb:
      "4K cameras with on-device analytics and evidentiary-grade retention.",
  },
  {
    id: "networking",
    icon: Network,
    title: "Networking",
    blurb:
      "PoE switching, VLAN design, managed Wi-Fi — the infrastructure that carries it all.",
  },
  {
    id: "communication",
    icon: Radio,
    title: "Communication",
    blurb:
      "VoIP phones, paging systems, intercoms — integrated with your workflow.",
  },
];

export default function BeaconThemePreview() {
  return (
    <div
      className={`${geist.variable} ${geistMono.variable} min-h-screen antialiased`}
      style={{
        backgroundColor: BASE,
        color: INK,
        fontFamily: "var(--font-geist), system-ui, sans-serif",
      }}
    >
      <AmbientLight />
      <ThemeSwitcher active="beacon" />

      {/* =================================================================
          HEADER
          ================================================================= */}
      <header
        className="sticky top-0 z-40 border-b backdrop-blur-xl"
        style={{
          borderColor: HAIRLINE,
          backgroundColor: "rgba(10,12,13,0.78)",
        }}
      >
        <div className="mx-auto flex max-w-[1280px] items-center justify-between px-8 py-5">
          <div className="flex items-center gap-2.5">
            <div
              className="flex h-8 w-8 items-center justify-center rounded-md"
              style={{
                background: `linear-gradient(135deg, ${PATINA}, ${PATINA_HOT})`,
                color: BASE,
              }}
            >
              <Shield className="h-4 w-4" strokeWidth={2} />
            </div>
            <div className="flex items-baseline gap-2">
              <span
                className="text-[15px] font-semibold tracking-[-0.01em]"
                style={{ color: INK }}
              >
                Shielded
              </span>
              <span
                className="font-mono text-[10px] uppercase tracking-[0.12em]"
                style={{ color: PATINA }}
              >
                v13
              </span>
            </div>
          </div>
          <nav className="hidden items-center gap-8 md:flex">
            {[
              ["Platform", "platform"],
              ["Services", "services"],
              ["Work", "work"],
              ["Pricing", "pricing"],
              ["Contact", "contact"],
            ].map(([label, href]) => (
              <a
                key={href}
                href={`#${href}`}
                className="text-[13px] font-medium tracking-tight transition-colors"
                style={{ color: INK_MUTED }}
              >
                {label}
              </a>
            ))}
          </nav>
          <div className="flex items-center gap-3">
            <a
              href="#"
              className="hidden text-[13px] font-medium tracking-tight transition-colors md:inline-flex"
              style={{ color: INK_MUTED }}
            >
              Sign in
            </a>
            <a
              href="#"
              className="group relative inline-flex items-center gap-2 rounded-md px-4 py-2 text-[13px] font-semibold tracking-tight transition-all"
              style={{
                backgroundColor: PATINA,
                color: BASE,
              }}
            >
              Book a walkthrough
              <ArrowRight
                className="h-3.5 w-3.5 transition-transform group-hover:translate-x-0.5"
                strokeWidth={2.5}
              />
            </a>
          </div>
        </div>
      </header>

      {/* =================================================================
          HERO — tight dark composition with a thin patina sweep line
          ================================================================= */}
      <section className="relative overflow-hidden">
        {/* Geometric accent: thin sweeping line */}
        <svg
          className="pointer-events-none absolute inset-0 h-full w-full"
          viewBox="0 0 1280 900"
          preserveAspectRatio="none"
          style={{ opacity: 0.5 }}
        >
          <defs>
            <linearGradient id="sweep" x1="0" y1="0" x2="1" y2="0.5">
              <stop offset="0%" stopColor={PATINA} stopOpacity="0" />
              <stop offset="40%" stopColor={PATINA} stopOpacity="0.45" />
              <stop offset="100%" stopColor={PATINA} stopOpacity="0" />
            </linearGradient>
          </defs>
          <path
            d="M 0 720 Q 400 620 800 560 T 1280 380"
            fill="none"
            stroke="url(#sweep)"
            strokeWidth="1"
          />
          <path
            d="M 0 780 Q 500 680 900 630 T 1280 440"
            fill="none"
            stroke="url(#sweep)"
            strokeWidth="1"
            style={{ opacity: 0.5 }}
          />
        </svg>

        <div className="relative mx-auto max-w-[1280px] px-8 pb-28 pt-28">
          {/* Tiny availability pill */}
          <div
            className="inline-flex items-center gap-2 rounded-full border px-3 py-1 text-[11px] tracking-tight"
            style={{
              borderColor: HAIRLINE_HOT,
              backgroundColor: "rgba(127,178,168,0.06)",
            }}
          >
            <span className="relative flex h-1.5 w-1.5">
              <span
                className="absolute inline-flex h-full w-full animate-ping rounded-full opacity-75"
                style={{ backgroundColor: PATINA }}
              />
              <span
                className="relative inline-flex h-1.5 w-1.5 rounded-full"
                style={{ backgroundColor: PATINA_HOT }}
              />
            </span>
            <span style={{ color: INK }}>
              Now taking commercial projects · Spring 2026
            </span>
          </div>

          <h1
            className="mt-10 text-[72px] font-semibold leading-[0.96] tracking-[-0.035em] sm:text-[96px] lg:text-[112px]"
            style={{ color: INK }}
          >
            Security infrastructure
            <br />
            <span style={{ color: PATINA }}>built to hold.</span>
          </h1>

          <div className="mt-12 grid grid-cols-12 gap-6">
            <p
              className="col-span-12 text-[17px] leading-[1.6] md:col-span-6"
              style={{ color: INK_MUTED }}
            >
              Fire, intrusion, access control, surveillance, networking. One
              licensed crew, designing and installing commercial systems for
              the Lehigh Valley and greater Philadelphia — engineered to be
              quiet, reliable, and still serviceable ten years from now.
            </p>
            <div className="col-span-12 md:col-span-6 md:flex md:justify-end">
              <div className="flex flex-wrap items-center gap-3">
                <a
                  href="#"
                  className="group inline-flex items-center gap-2 rounded-md px-6 py-3.5 text-[13px] font-semibold tracking-tight transition-all"
                  style={{ backgroundColor: PATINA, color: BASE }}
                >
                  Book a walkthrough
                  <ArrowRight
                    className="h-4 w-4 transition-transform group-hover:translate-x-0.5"
                    strokeWidth={2.25}
                  />
                </a>
                <a
                  href="#"
                  className="inline-flex items-center gap-2 rounded-md border px-6 py-3.5 text-[13px] font-semibold tracking-tight transition-all"
                  style={{
                    borderColor: HAIRLINE,
                    color: INK,
                  }}
                >
                  <Phone className="h-3.5 w-3.5" style={{ color: PATINA }} />
                  (877) 877-5692
                </a>
              </div>
            </div>
          </div>

          {/* Stats strip */}
          <div
            className="mt-24 grid grid-cols-2 gap-px overflow-hidden rounded-xl md:grid-cols-4"
            style={{
              backgroundColor: HAIRLINE,
              border: `1px solid ${HAIRLINE}`,
            }}
          >
            {[
              { label: "Years licensed", value: "13" },
              { label: "Systems deployed", value: "420+" },
              { label: "Service SLA", value: "4h" },
              { label: "Monitoring uptime", value: "99.98%" },
            ].map((s) => (
              <div
                key={s.label}
                className="flex flex-col items-start gap-2 px-8 py-7"
                style={{ backgroundColor: BASE }}
              >
                <span
                  className="font-mono text-[10px] uppercase tracking-[0.12em]"
                  style={{ color: INK_MUTED }}
                >
                  {s.label}
                </span>
                <span
                  className="text-[40px] font-semibold leading-none tracking-[-0.03em]"
                  style={{ color: INK }}
                >
                  {s.value}
                </span>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* =================================================================
          SERVICES GRID
          ================================================================= */}
      <section
        className="relative border-y"
        style={{
          borderColor: HAIRLINE,
          backgroundColor: SURFACE,
        }}
      >
        <div className="mx-auto max-w-[1280px] px-8 py-24">
          <div className="flex flex-wrap items-end justify-between gap-6">
            <div>
              <p
                className="font-mono text-[10px] uppercase tracking-[0.18em]"
                style={{ color: PATINA }}
              >
                — What we build
              </p>
              <h2
                className="mt-3 max-w-3xl text-[48px] font-semibold leading-[1.02] tracking-[-0.025em] sm:text-[56px]"
                style={{ color: INK }}
              >
                Every system.
                <br />
                <span style={{ color: PATINA }}>One accountable crew.</span>
              </h2>
            </div>
            <a
              href="#"
              className="group inline-flex items-center gap-2 text-[13px] font-medium"
              style={{ color: INK_MUTED }}
            >
              View full capability matrix
              <ArrowUpRight
                className="h-3.5 w-3.5 transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5"
                strokeWidth={2}
              />
            </a>
          </div>

          <div
            className="mt-16 grid grid-cols-1 gap-px overflow-hidden rounded-2xl md:grid-cols-2 lg:grid-cols-3"
            style={{
              backgroundColor: HAIRLINE,
              border: `1px solid ${HAIRLINE}`,
            }}
          >
            {services.map((s, i) => {
              const Icon = s.icon;
              return (
                <div
                  key={s.id}
                  className="group relative flex flex-col gap-5 p-8 transition-colors"
                  style={{ backgroundColor: BASE }}
                >
                  <div className="flex items-center justify-between">
                    <div
                      className="flex h-10 w-10 items-center justify-center rounded-lg border transition-all group-hover:border-[#7FB2A8] group-hover:bg-[#7FB2A810]"
                      style={{ borderColor: HAIRLINE }}
                    >
                      <Icon
                        className="h-4 w-4 transition-colors group-hover:text-[#A4D4CB]"
                        strokeWidth={1.75}
                        style={{ color: INK }}
                      />
                    </div>
                    <span
                      className="font-mono text-[10px] tracking-[0.1em]"
                      style={{ color: MUTED }}
                    >
                      /{String(i + 1).padStart(2, "0")}
                    </span>
                  </div>
                  <h3
                    className="text-[22px] font-semibold leading-tight tracking-[-0.015em]"
                    style={{ color: INK }}
                  >
                    {s.title}
                  </h3>
                  <p
                    className="text-[14px] leading-[1.65]"
                    style={{ color: INK_MUTED }}
                  >
                    {s.blurb}
                  </p>
                  <div
                    className="mt-auto flex items-center gap-2 text-[12px] opacity-0 transition-opacity group-hover:opacity-100"
                    style={{ color: PATINA }}
                  >
                    Learn more
                    <ArrowRight className="h-3 w-3" strokeWidth={2} />
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* =================================================================
          SIGNATURE BLOCK DEMO
          ================================================================= */}
      <section className="relative overflow-hidden">
        {/* Gradient mesh atmosphere */}
        <div
          className="absolute inset-0 opacity-[0.35]"
          style={{
            background: `radial-gradient(ellipse 900px 500px at 20% 30%, rgba(127,178,168,0.12), transparent 55%), radial-gradient(ellipse 700px 400px at 80% 70%, rgba(127,178,168,0.08), transparent 55%)`,
          }}
        />
        <div className="relative mx-auto max-w-[1280px] px-8 py-28">
          <div className="grid grid-cols-12 gap-6">
            <div className="col-span-12 md:col-span-5">
              <p
                className="font-mono text-[10px] uppercase tracking-[0.18em]"
                style={{ color: PATINA }}
              >
                — Paperless contracts
              </p>
              <h2
                className="mt-3 text-[48px] font-semibold leading-[1] tracking-[-0.025em] sm:text-[56px]"
                style={{ color: INK }}
              >
                Sign it. Store it.
                <br />
                <span style={{ color: PATINA }}>Done.</span>
              </h2>
              <p
                className="mt-6 max-w-md text-[15px] leading-[1.65]"
                style={{ color: INK_MUTED }}
              >
                Every agreement is signed inline by both parties, audit-logged
                with IP and timestamp, and stored with a SHA-256 content hash.
                No printing, no scanning, no DocuSign envelopes.
              </p>

              <ul className="mt-8 space-y-3">
                {[
                  "Inline signing in-browser",
                  "Both parties, audit-trail recorded",
                  "SHA-256 tamper evidence",
                  "ESIGN Act compliant",
                ].map((bullet) => (
                  <li
                    key={bullet}
                    className="flex items-center gap-3 text-[13px]"
                    style={{ color: INK_MUTED }}
                  >
                    <div
                      className="h-1 w-1 rounded-full"
                      style={{ backgroundColor: PATINA }}
                    />
                    {bullet}
                  </li>
                ))}
              </ul>
            </div>

            <div className="col-span-12 md:col-span-7">
              <div
                className="rounded-2xl border p-8"
                style={{
                  backgroundColor: SURFACE,
                  borderColor: HAIRLINE,
                  boxShadow:
                    "0 40px 80px -40px rgba(127,178,168,0.25), 0 0 0 1px rgba(127,178,168,0.08)",
                }}
              >
                {/* Fake window chrome */}
                <div className="flex items-center gap-2 border-b pb-4" style={{ borderColor: HAIRLINE }}>
                  <div className="flex gap-1.5">
                    <div className="h-2 w-2 rounded-full" style={{ backgroundColor: MUTED }} />
                    <div className="h-2 w-2 rounded-full" style={{ backgroundColor: MUTED }} />
                    <div className="h-2 w-2 rounded-full" style={{ backgroundColor: MUTED }} />
                  </div>
                  <div
                    className="ml-auto flex items-center gap-2 rounded-md border px-3 py-1 font-mono text-[10px]"
                    style={{ borderColor: HAIRLINE, color: INK_MUTED }}
                  >
                    <span style={{ color: PATINA }}>●</span>
                    shielded.solutions/sign/msa-0412
                  </div>
                </div>

                {/* Status header */}
                <div className="mt-6 flex items-center justify-between">
                  <div>
                    <p className="text-[13px] font-semibold" style={{ color: INK }}>
                      Master Service Agreement
                    </p>
                    <p className="mt-0.5 text-[11px]" style={{ color: INK_MUTED }}>
                      Awaiting client signature · Partially executed
                    </p>
                  </div>
                  <div
                    className="flex items-center gap-1.5 rounded-full px-2.5 py-1 text-[10px] font-medium"
                    style={{
                      backgroundColor: "rgba(127,178,168,0.12)",
                      color: PATINA,
                      border: `1px solid ${HAIRLINE_HOT}`,
                    }}
                  >
                    <div className="h-1.5 w-1.5 rounded-full" style={{ backgroundColor: PATINA }} />
                    1 of 2 signed
                  </div>
                </div>

                {/* Signature grid */}
                <div className="mt-6 grid grid-cols-1 gap-4 md:grid-cols-2">
                  {/* Signed side */}
                  <div
                    className="rounded-xl border p-5"
                    style={{
                      backgroundColor: "rgba(127,178,168,0.05)",
                      borderColor: HAIRLINE_HOT,
                    }}
                  >
                    <div className="flex items-center justify-between">
                      <p className="font-mono text-[9px] uppercase tracking-[0.15em]" style={{ color: INK_MUTED }}>
                        Shielded Solutions
                      </p>
                      <span
                        className="flex items-center gap-1 rounded-full px-2 py-0.5 font-mono text-[9px] font-semibold"
                        style={{
                          backgroundColor: "rgba(127,178,168,0.2)",
                          color: PATINA_HOT,
                        }}
                      >
                        ✓ Signed
                      </span>
                    </div>
                    <p
                      className="mt-4 text-[28px] leading-none"
                      style={{
                        fontFamily: "'Brush Script MT', cursive",
                        color: INK,
                      }}
                    >
                      Matthew Fisher
                    </p>
                    <div className="mt-1.5 border-b" style={{ borderColor: HAIRLINE }} />
                    <p
                      className="mt-1.5 font-mono text-[9px] uppercase tracking-[0.12em]"
                      style={{ color: INK_MUTED }}
                    >
                      Signature
                    </p>
                    <p className="mt-3 text-[12px]" style={{ color: INK }}>
                      Matthew Fisher · Owner
                    </p>
                    <p className="mt-1 font-mono text-[10px]" style={{ color: MUTED }}>
                      Apr 11, 2026 · 2:37 PM
                    </p>
                  </div>

                  {/* Editable (your turn) side */}
                  <div
                    className="relative rounded-xl border-2 p-5"
                    style={{
                      borderColor: PATINA,
                      backgroundColor: "rgba(127,178,168,0.03)",
                      boxShadow: "0 0 0 4px rgba(127,178,168,0.1)",
                    }}
                  >
                    <div
                      className="absolute -top-2.5 right-4 rounded-full px-2.5 py-0.5 font-mono text-[9px] font-bold uppercase tracking-[0.12em]"
                      style={{
                        backgroundColor: PATINA,
                        color: BASE,
                      }}
                    >
                      ← Your turn
                    </div>
                    <p
                      className="font-mono text-[9px] uppercase tracking-[0.15em]"
                      style={{ color: INK_MUTED }}
                    >
                      Young Professional Plaza
                    </p>
                    <p
                      className="mt-4 text-[28px] leading-none italic"
                      style={{
                        fontFamily: "'Brush Script MT', cursive",
                        color: "#2A3438",
                      }}
                    >
                      Your name
                    </p>
                    <div className="mt-1.5 border-b" style={{ borderColor: HAIRLINE }} />
                    <p
                      className="mt-1.5 font-mono text-[9px] uppercase tracking-[0.12em]"
                      style={{ color: INK_MUTED }}
                    >
                      Signature
                    </p>
                    <div
                      className="mt-3 rounded-md border px-3 py-2 text-[12px] italic"
                      style={{
                        borderColor: HAIRLINE_HOT,
                        backgroundColor: "rgba(10,12,13,0.5)",
                        color: MUTED,
                      }}
                    >
                      Type your full name to sign
                    </div>
                  </div>
                </div>

                <div
                  className="mt-6 flex items-center justify-between border-t pt-4 text-[10px] font-mono"
                  style={{ borderColor: HAIRLINE, color: MUTED }}
                >
                  <span>Hash: 3f7c9a...b21e</span>
                  <span>ESIGN Act · UETA</span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* =================================================================
          CTA BAND
          ================================================================= */}
      <section
        className="border-y"
        style={{
          borderColor: HAIRLINE,
          backgroundColor: SURFACE,
        }}
      >
        <div className="mx-auto max-w-[1280px] px-8 py-20">
          <div className="flex flex-wrap items-center justify-between gap-8">
            <div>
              <h3
                className="max-w-xl text-[40px] font-semibold leading-[1.05] tracking-[-0.02em]"
                style={{ color: INK }}
              >
                Ready to build something
                <br />
                <span style={{ color: PATINA }}>that actually holds?</span>
              </h3>
              <p
                className="mt-4 max-w-md text-[14px] leading-[1.65]"
                style={{ color: INK_MUTED }}
              >
                A free on-site walkthrough. No sales scripts. Just a
                conversation about what your property actually needs.
              </p>
            </div>
            <a
              href="#"
              className="group inline-flex items-center gap-2 rounded-md px-7 py-4 text-[13px] font-semibold transition-all"
              style={{ backgroundColor: PATINA, color: BASE }}
            >
              Schedule walkthrough
              <ArrowRight
                className="h-4 w-4 transition-transform group-hover:translate-x-0.5"
                strokeWidth={2.25}
              />
            </a>
          </div>
        </div>
      </section>

      {/* =================================================================
          FOOTER
          ================================================================= */}
      <footer>
        <div className="mx-auto max-w-[1280px] px-8 py-14">
          <div className="flex flex-wrap items-center justify-between gap-6">
            <div className="flex items-center gap-2.5">
              <div
                className="flex h-7 w-7 items-center justify-center rounded-md"
                style={{
                  background: `linear-gradient(135deg, ${PATINA}, ${PATINA_HOT})`,
                  color: BASE,
                }}
              >
                <Shield className="h-3.5 w-3.5" strokeWidth={2} />
              </div>
              <span className="text-[13px] font-semibold" style={{ color: INK }}>
                Shielded
              </span>
              <Dot className="h-3 w-3" style={{ color: MUTED }} />
              <span className="font-mono text-[10px] uppercase tracking-[0.12em]" style={{ color: INK_MUTED }}>
                © {new Date().getFullYear()} · PA LE-0013
              </span>
            </div>
            <div className="flex items-center gap-6 text-[11px]" style={{ color: INK_MUTED }}>
              <a href="#">About</a>
              <a href="#">Services</a>
              <a href="#">Work</a>
              <a href="#">Contact</a>
              <a href="#">Status</a>
            </div>
          </div>
        </div>
      </footer>

      <BeaconAnimations />
    </div>
  );
}

// ---------------------------------------------------------------------------
// Subtle ambient gradient mesh behind everything — like the horizon glow of
// a monitoring dashboard at 3am. No grain, no texture — this theme is about
// crisp modern darkness, not physical weight.
// ---------------------------------------------------------------------------
function AmbientLight() {
  return (
    <div
      className="pointer-events-none fixed inset-0 z-0"
      style={{
        background: `
          radial-gradient(ellipse 1200px 800px at 15% -10%, rgba(127,178,168,0.06), transparent 60%),
          radial-gradient(ellipse 800px 600px at 95% 10%, rgba(127,178,168,0.04), transparent 55%)
        `,
      }}
    />
  );
}

function BeaconAnimations() {
  return (
    <style>{`
      @keyframes beaconRise {
        from { opacity: 0; transform: translateY(12px); }
        to   { opacity: 1; transform: translateY(0); }
      }
      h1, h2, h3, section p { animation: beaconRise 0.7s cubic-bezier(0.2, 0.7, 0.1, 1) both; }
      h1 { animation-delay: 80ms; }
      h2 { animation-delay: 140ms; }
      h3 { animation-delay: 200ms; }
      section p { animation-delay: 260ms; }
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
      className="fixed bottom-6 left-6 z-50 flex items-center gap-2 rounded-lg border px-3 py-2 text-[11px] font-medium backdrop-blur"
      style={{
        borderColor: HAIRLINE,
        backgroundColor: "rgba(10,12,13,0.85)",
        color: INK,
      }}
    >
      <Link
        href="/themes"
        className="flex items-center gap-1"
        style={{ color: INK_MUTED }}
      >
        <ArrowLeft className="h-3 w-3" />
        All
      </Link>
      <span className="h-3 w-px" style={{ backgroundColor: HAIRLINE }} />
      <div className="flex items-center gap-1">
        {(["shield", "ironwood", "beacon"] as const).map((t) => (
          <Link
            key={t}
            href={`/themes/${t}`}
            className="rounded-md px-2 py-0.5 capitalize"
            style={
              active === t
                ? { backgroundColor: PATINA, color: BASE }
                : { color: INK_MUTED }
            }
          >
            {t}
          </Link>
        ))}
      </div>
    </div>
  );
}
