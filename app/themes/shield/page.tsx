import Link from "next/link";
import type { Metadata } from "next";
import { Hanken_Grotesk, Instrument_Serif } from "next/font/google";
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
  CheckCircle2,
  Sparkles,
} from "lucide-react";

const hanken = Hanken_Grotesk({
  subsets: ["latin"],
  weight: ["300", "400", "500", "600", "700", "800"],
  variable: "--font-hanken",
  display: "swap",
});

// Used only for a single editorial accent moment in the hero.
const editorial = Instrument_Serif({
  subsets: ["latin"],
  weight: ["400"],
  variable: "--font-editorial",
  display: "swap",
});

export const metadata: Metadata = {
  title: "Shield theme",
};

// Shield palette — refined light, electric blue
const BASE = "#FFFFFF";
const SURFACE = "#F8FAFC";
const SURFACE_2 = "#F1F5F9";
const ACCENT = "#2563EB";
const ACCENT_DARK = "#1D4ED8";
const ACCENT_SOFT = "#DBEAFE";
const INK = "#0B1120";
const INK_MUTED = "#475569";
const MUTED = "#94A3B8";
const HAIRLINE = "#E2E8F0";

const services = [
  {
    icon: Flame,
    title: "Fire Detection",
    blurb:
      "Code-compliant alarm design, installation, and annual inspection by a licensed technician.",
  },
  {
    icon: Shield,
    title: "Intrusion Alarms",
    blurb:
      "Layered detection paired with 24/7 UL-listed central station monitoring.",
  },
  {
    icon: KeyRound,
    title: "Access Control",
    blurb:
      "Cloud-managed credentials. Mobile access. Instant revocation without rekeying.",
  },
  {
    icon: Cctv,
    title: "Surveillance",
    blurb:
      "4K cameras with on-device analytics and evidence-grade retention.",
  },
  {
    icon: Network,
    title: "Networking",
    blurb:
      "PoE switching, VLANs, managed Wi-Fi — the infrastructure behind it all.",
  },
  {
    icon: Radio,
    title: "Communication",
    blurb:
      "VoIP phones, paging, intercoms — integrated into your workflow.",
  },
];

export default function ShieldThemePreview() {
  return (
    <div
      className={`${hanken.variable} ${editorial.variable} min-h-screen antialiased`}
      style={{
        backgroundColor: BASE,
        color: INK,
        fontFamily: "var(--font-hanken), system-ui, sans-serif",
      }}
    >
      <ThemeSwitcher active="shield" />

      {/* =================================================================
          HEADER
          ================================================================= */}
      <header
        className="sticky top-0 z-40 border-b backdrop-blur-xl"
        style={{
          borderColor: HAIRLINE,
          backgroundColor: "rgba(255,255,255,0.85)",
        }}
      >
        <div className="mx-auto flex max-w-[1280px] items-center justify-between px-8 py-5">
          <div className="flex items-center gap-2.5">
            <div
              className="flex h-9 w-9 items-center justify-center rounded-lg"
              style={{ backgroundColor: ACCENT, color: "#fff" }}
            >
              <Shield className="h-4 w-4" strokeWidth={2.25} />
            </div>
            <div>
              <div
                className="text-[14px] font-bold leading-none tracking-[-0.01em]"
                style={{ color: INK }}
              >
                Shielded Solutions
              </div>
              <div
                className="mt-1 text-[10px] font-medium tracking-wider"
                style={{ color: MUTED }}
              >
                Licensed · Bonded · Since 2013
              </div>
            </div>
          </div>
          <nav className="hidden items-center gap-8 md:flex">
            {["Services", "Work", "Pricing", "About", "Contact"].map((l) => (
              <a
                key={l}
                href="#"
                className="text-[13px] font-medium tracking-tight transition-colors"
                style={{ color: INK_MUTED }}
              >
                {l}
              </a>
            ))}
          </nav>
          <div className="flex items-center gap-3">
            <a
              href="#"
              className="hidden text-[13px] font-medium md:inline-flex"
              style={{ color: INK_MUTED }}
            >
              Sign in
            </a>
            <a
              href="#"
              className="group inline-flex items-center gap-1.5 rounded-lg px-4 py-2 text-[13px] font-semibold text-white transition-all"
              style={{ backgroundColor: ACCENT }}
            >
              Book Now
              <ArrowRight
                className="h-3.5 w-3.5 transition-transform group-hover:translate-x-0.5"
                strokeWidth={2.5}
              />
            </a>
          </div>
        </div>
      </header>

      {/* =================================================================
          HERO
          ================================================================= */}
      <section className="relative overflow-hidden">
        {/* Soft gradient wash */}
        <div
          className="pointer-events-none absolute inset-0"
          style={{
            background: `
              radial-gradient(ellipse 1200px 600px at 20% -10%, ${ACCENT_SOFT}, transparent 55%),
              radial-gradient(ellipse 800px 400px at 90% 0%, rgba(37,99,235,0.06), transparent 60%)
            `,
          }}
        />
        {/* Diagonal accent line */}
        <svg
          className="pointer-events-none absolute inset-0 h-full w-full"
          viewBox="0 0 1280 900"
          preserveAspectRatio="none"
        >
          <defs>
            <linearGradient id="shieldSweep" x1="0" y1="0" x2="1" y2="1">
              <stop offset="0%" stopColor={ACCENT} stopOpacity="0" />
              <stop offset="50%" stopColor={ACCENT} stopOpacity="0.3" />
              <stop offset="100%" stopColor={ACCENT} stopOpacity="0" />
            </linearGradient>
          </defs>
          <path
            d="M -50 620 L 1400 220"
            fill="none"
            stroke="url(#shieldSweep)"
            strokeWidth="1"
          />
        </svg>

        <div className="relative mx-auto max-w-[1280px] px-8 pb-28 pt-24">
          {/* Availability pill */}
          <div
            className="inline-flex items-center gap-2 rounded-full border px-3 py-1 text-[11px] font-medium"
            style={{
              borderColor: ACCENT_SOFT,
              backgroundColor: "rgba(37,99,235,0.04)",
            }}
          >
            <Sparkles className="h-3 w-3" style={{ color: ACCENT }} strokeWidth={2.25} />
            <span style={{ color: INK }}>
              Now booking commercial walkthroughs · Spring 2026
            </span>
          </div>

          <h1
            className="mt-10 text-[76px] font-bold leading-[0.96] tracking-[-0.035em] sm:text-[96px] lg:text-[118px]"
            style={{ color: INK }}
          >
            Security systems{" "}
            <span
              className="italic"
              style={{
                fontFamily: "var(--font-editorial), serif",
                fontWeight: 400,
                color: ACCENT,
              }}
            >
              that show up
            </span>
            <br />
            when it counts.
          </h1>

          <div className="mt-12 grid grid-cols-12 gap-6">
            <p
              className="col-span-12 text-[17px] leading-[1.6] md:col-span-6"
              style={{ color: INK_MUTED }}
            >
              Fire, intrusion, access control, surveillance, networking. One
              licensed crew designing and installing commercial systems across
              the Lehigh Valley and greater Philadelphia — built to be quiet,
              reliable, and still serviceable ten years from now.
            </p>
            <div className="col-span-12 flex flex-wrap items-start gap-3 md:col-span-6 md:justify-end">
              <a
                href="#"
                className="group inline-flex items-center gap-2 rounded-lg px-6 py-3.5 text-[13px] font-semibold text-white transition-all"
                style={{ backgroundColor: ACCENT }}
              >
                Schedule a free assessment
                <ArrowRight
                  className="h-4 w-4 transition-transform group-hover:translate-x-0.5"
                  strokeWidth={2.25}
                />
              </a>
              <a
                href="#"
                className="inline-flex items-center gap-2 rounded-lg border px-6 py-3.5 text-[13px] font-semibold transition-all hover:bg-slate-50"
                style={{ borderColor: HAIRLINE, color: INK }}
              >
                <Phone className="h-3.5 w-3.5" style={{ color: ACCENT }} />
                (877) 877-5692
              </a>
            </div>
          </div>

          {/* Trust row */}
          <div className="mt-20 flex flex-wrap items-center gap-x-10 gap-y-4">
            {[
              "Licensed PA LE-0013",
              "Bonded & insured",
              "Honeywell partner",
              "Alarm.com certified",
              "UL-listed monitoring",
            ].map((t) => (
              <span
                key={t}
                className="flex items-center gap-2 text-[12px] font-medium"
                style={{ color: INK_MUTED }}
              >
                <CheckCircle2
                  className="h-3.5 w-3.5"
                  style={{ color: ACCENT }}
                  strokeWidth={2.25}
                />
                {t}
              </span>
            ))}
          </div>
        </div>
      </section>

      {/* =================================================================
          SERVICES
          ================================================================= */}
      <section className="mx-auto max-w-[1280px] px-8 py-24">
        <div className="flex flex-wrap items-end justify-between gap-6">
          <div>
            <p
              className="text-[11px] font-bold uppercase tracking-[0.15em]"
              style={{ color: ACCENT }}
            >
              What we do
            </p>
            <h2
              className="mt-3 max-w-3xl text-[48px] font-bold leading-[1.02] tracking-[-0.025em] sm:text-[56px]"
              style={{ color: INK }}
            >
              Every system.
              <br />
              <span
                style={{
                  fontFamily: "var(--font-editorial), serif",
                  fontWeight: 400,
                  fontStyle: "italic",
                  color: ACCENT,
                }}
              >
                One accountable crew.
              </span>
            </h2>
          </div>
        </div>

        <div className="mt-16 grid grid-cols-1 gap-5 md:grid-cols-2 lg:grid-cols-3">
          {services.map((s, i) => {
            const Icon = s.icon;
            return (
              <div
                key={s.title}
                className="group relative overflow-hidden rounded-2xl border bg-white p-7 transition-all hover:-translate-y-1 hover:shadow-[0_20px_60px_-20px_rgba(37,99,235,0.25)]"
                style={{ borderColor: HAIRLINE }}
              >
                <div className="flex items-start justify-between">
                  <div
                    className="flex h-11 w-11 items-center justify-center rounded-lg transition-colors"
                    style={{
                      backgroundColor: ACCENT_SOFT,
                      color: ACCENT_DARK,
                    }}
                  >
                    <Icon className="h-5 w-5" strokeWidth={2} />
                  </div>
                  <span
                    className="text-[11px] font-mono font-medium tracking-tight"
                    style={{ color: MUTED }}
                  >
                    /{String(i + 1).padStart(2, "0")}
                  </span>
                </div>
                <h3
                  className="mt-6 text-[22px] font-bold leading-tight tracking-[-0.015em]"
                  style={{ color: INK }}
                >
                  {s.title}
                </h3>
                <p
                  className="mt-3 text-[14px] leading-[1.65]"
                  style={{ color: INK_MUTED }}
                >
                  {s.blurb}
                </p>
                <div
                  className="mt-6 inline-flex items-center gap-1.5 text-[12px] font-medium opacity-0 transition-opacity group-hover:opacity-100"
                  style={{ color: ACCENT }}
                >
                  Learn more
                  <ArrowUpRight className="h-3 w-3" strokeWidth={2.5} />
                </div>
              </div>
            );
          })}
        </div>
      </section>

      {/* =================================================================
          SIGNATURE BLOCK DEMO
          ================================================================= */}
      <section
        className="border-y"
        style={{
          borderColor: HAIRLINE,
          backgroundColor: SURFACE,
        }}
      >
        <div className="mx-auto max-w-[1280px] px-8 py-28">
          <div className="grid grid-cols-12 gap-6">
            <div className="col-span-12 md:col-span-5">
              <p
                className="text-[11px] font-bold uppercase tracking-[0.15em]"
                style={{ color: ACCENT }}
              >
                Paperless contracts
              </p>
              <h2
                className="mt-3 text-[48px] font-bold leading-[1.02] tracking-[-0.025em] sm:text-[56px]"
                style={{ color: INK }}
              >
                Sign agreements
                <br />
                <span
                  style={{
                    fontFamily: "var(--font-editorial), serif",
                    fontWeight: 400,
                    fontStyle: "italic",
                    color: ACCENT,
                  }}
                >
                  right in your browser.
                </span>
              </h2>
              <p
                className="mt-6 max-w-md text-[15px] leading-[1.65]"
                style={{ color: INK_MUTED }}
              >
                Every agreement is signed inline by both parties, audit-logged
                with IP and timestamp, and stored with a SHA-256 content hash.
                No printing, no scanning, no DocuSign envelopes.
              </p>
            </div>

            <div className="col-span-12 md:col-span-7">
              <div
                className="rounded-2xl border bg-white p-8 shadow-sm"
                style={{ borderColor: HAIRLINE }}
              >
                <div
                  className="flex items-center justify-between border-b pb-4"
                  style={{ borderColor: HAIRLINE }}
                >
                  <p className="text-[13px] font-bold" style={{ color: INK }}>
                    § 9. Acceptance
                  </p>
                  <span
                    className="rounded-full px-2.5 py-0.5 text-[10px] font-semibold"
                    style={{
                      backgroundColor: ACCENT_SOFT,
                      color: ACCENT_DARK,
                    }}
                  >
                    1 of 2 signed
                  </span>
                </div>
                <p
                  className="mt-5 text-[13px] leading-[1.65]"
                  style={{ color: INK_MUTED }}
                >
                  By signing below, each party acknowledges that it has read,
                  understood, and agrees to be bound by all terms of this
                  Master Service Agreement.
                </p>
                <div className="mt-6 grid grid-cols-1 gap-4 md:grid-cols-2">
                  <div className="rounded-xl border border-emerald-200 bg-emerald-50 p-5">
                    <div className="flex items-center justify-between">
                      <p
                        className="text-[10px] font-bold uppercase tracking-wider"
                        style={{ color: INK_MUTED }}
                      >
                        Shielded Solutions
                      </p>
                      <span className="rounded-full bg-emerald-600 px-2 py-0.5 text-[9px] font-bold uppercase tracking-wider text-white">
                        ✓ Signed
                      </span>
                    </div>
                    <p
                      className="mt-4 text-[28px] leading-none"
                      style={{ fontFamily: "'Brush Script MT', cursive", color: INK }}
                    >
                      Matthew Fisher
                    </p>
                    <div
                      className="mt-1 border-b"
                      style={{ borderColor: HAIRLINE }}
                    />
                    <p
                      className="mt-1.5 text-[10px] font-medium uppercase tracking-wider"
                      style={{ color: MUTED }}
                    >
                      Signature
                    </p>
                    <p className="mt-3 text-[12px]" style={{ color: INK }}>
                      Matthew Fisher · Owner
                    </p>
                  </div>

                  <div
                    className="relative rounded-xl border-2 p-5"
                    style={{
                      borderColor: ACCENT,
                      backgroundColor: "rgba(37,99,235,0.04)",
                      boxShadow: "0 0 0 4px rgba(37,99,235,0.08)",
                    }}
                  >
                    <div
                      className="absolute -top-2.5 right-4 rounded-full px-2.5 py-0.5 text-[9px] font-bold uppercase tracking-wider text-white"
                      style={{ backgroundColor: ACCENT }}
                    >
                      Your turn
                    </div>
                    <p
                      className="text-[10px] font-bold uppercase tracking-wider"
                      style={{ color: INK_MUTED }}
                    >
                      Young Professional Plaza
                    </p>
                    <p
                      className="mt-4 text-[28px] leading-none italic"
                      style={{
                        fontFamily: "'Brush Script MT', cursive",
                        color: "#CBD5E1",
                      }}
                    >
                      Your name
                    </p>
                    <div
                      className="mt-1 border-b"
                      style={{ borderColor: HAIRLINE }}
                    />
                    <p
                      className="mt-1.5 text-[10px] font-medium uppercase tracking-wider"
                      style={{ color: MUTED }}
                    >
                      Signature
                    </p>
                    <div
                      className="mt-3 rounded-md border bg-white px-3 py-2 text-[12px] italic"
                      style={{
                        borderColor: "#93C5FD",
                        color: MUTED,
                      }}
                    >
                      Type your full name to sign
                    </div>
                  </div>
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
        className="relative overflow-hidden"
        style={{ backgroundColor: ACCENT }}
      >
        <div
          className="pointer-events-none absolute inset-0 opacity-50"
          style={{
            background: `radial-gradient(ellipse 800px 400px at 90% 50%, rgba(255,255,255,0.15), transparent)`,
          }}
        />
        <div className="relative mx-auto flex max-w-[1280px] flex-col items-start justify-between gap-8 px-8 py-20 md:flex-row md:items-center">
          <div>
            <h3
              className="max-w-xl text-[44px] font-bold leading-[1.02] tracking-[-0.02em] text-white"
            >
              Ready for a walkthrough?
            </h3>
            <p className="mt-3 max-w-md text-[15px] leading-relaxed text-white/80">
              A free on-site assessment. No pressure. Just straight talk about
              what your property actually needs.
            </p>
          </div>
          <a
            href="#"
            className="group inline-flex items-center gap-2 rounded-lg bg-white px-7 py-4 text-[13px] font-semibold transition-all hover:-translate-y-0.5"
            style={{ color: ACCENT_DARK }}
          >
            Book your assessment
            <ArrowRight
              className="h-4 w-4 transition-transform group-hover:translate-x-0.5"
              strokeWidth={2.25}
            />
          </a>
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
                className="flex h-8 w-8 items-center justify-center rounded-lg"
                style={{ backgroundColor: ACCENT, color: "#fff" }}
              >
                <Shield className="h-4 w-4" strokeWidth={2.25} />
              </div>
              <span className="text-[13px] font-bold" style={{ color: INK }}>
                Shielded Solutions
              </span>
              <span
                className="text-[11px]"
                style={{ color: MUTED }}
              >
                © {new Date().getFullYear()} · PA LE-0013
              </span>
            </div>
            <div
              className="flex items-center gap-6 text-[12px] font-medium"
              style={{ color: INK_MUTED }}
            >
              <a href="#">About</a>
              <a href="#">Services</a>
              <a href="#">Contact</a>
              <a href="#">Privacy</a>
            </div>
          </div>
        </div>
      </footer>

      <ShieldAnimations />
    </div>
  );
}

function ShieldAnimations() {
  return (
    <style>{`
      @keyframes shieldRise {
        from { opacity: 0; transform: translateY(12px); }
        to   { opacity: 1; transform: translateY(0); }
      }
      h1, h2, h3, section p { animation: shieldRise 0.7s cubic-bezier(0.2, 0.7, 0.1, 1) both; }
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
    <div className="fixed bottom-6 left-6 z-50 flex items-center gap-2 rounded-lg border border-slate-200 bg-white/95 px-3 py-2 text-[11px] font-medium shadow-lg backdrop-blur">
      <Link
        href="/themes"
        className="flex items-center gap-1 text-slate-500 hover:text-slate-900"
      >
        <ArrowLeft className="h-3 w-3" />
        All
      </Link>
      <span className="h-3 w-px bg-slate-200" />
      <div className="flex items-center gap-1">
        {(["shield", "ironwood", "beacon"] as const).map((t) => (
          <Link
            key={t}
            href={`/themes/${t}`}
            className={`rounded-md px-2 py-0.5 capitalize ${
              active === t
                ? "bg-blue-600 text-white"
                : "text-slate-500 hover:bg-slate-100"
            }`}
          >
            {t}
          </Link>
        ))}
      </div>
    </div>
  );
}
