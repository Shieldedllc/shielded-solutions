import Link from "next/link";
import type { Metadata } from "next";
import { Hanken_Grotesk } from "next/font/google";
import { ArrowUpRight, Shield, Hammer, Radio } from "lucide-react";

const hanken = Hanken_Grotesk({
  subsets: ["latin"],
  weight: ["400", "500", "600", "700", "800"],
  variable: "--font-hanken",
  display: "swap",
});

export const metadata: Metadata = {
  title: "Theme Previews",
  description: "Three cosmetic directions for Shielded Solutions. Pick one.",
};

const themes = [
  {
    slug: "shield",
    name: "Shield",
    tagline: "Clean, modern, confident",
    description:
      "White base, electric blue, Hanken Grotesk with a single Instrument Serif italic accent for moments of character. Feels like a well-engineered modern SaaS — premium, minimal, tech-forward but grounded.",
    best: "Younger residential, SMB, office parks, tech-adjacent clients. Customers who equate 'modern' with 'reliable.'",
    icon: Shield,
    font: "Hanken Grotesk + Instrument Serif",
    palette: [
      { name: "Base", hex: "#FFFFFF" },
      { name: "Surface", hex: "#F8FAFC" },
      { name: "Accent", hex: "#2563EB" },
      { name: "Ink", hex: "#0B1120" },
      { name: "Muted", hex: "#94A3B8" },
    ],
    preview: {
      bg: "#FFFFFF",
      surface: "#F1F5F9",
      accent: "#2563EB",
      accentSoft: "#DBEAFE",
      ink: "#0B1120",
      muted: "#64748B",
    },
  },
  {
    slug: "ironwood",
    name: "Ironwood",
    tagline: "Warm workshop, editorial, considered",
    description:
      "Warm graphite base, aged brass accent, parchment type. Fraunces serif display with Manrope body. Reads like a restored Philadelphia workshop — handmade, technical, quietly expensive. Nothing in the security space looks like this, which is the point.",
    best: "Law firms, medical practices, HOA boards, high-end residential, historic properties. Customers who want 'this is a serious practice, not a tech fad.'",
    icon: Hammer,
    font: "Fraunces + Manrope",
    palette: [
      { name: "Base", hex: "#0E1111" },
      { name: "Surface", hex: "#17201E" },
      { name: "Brass", hex: "#C8A27B" },
      { name: "Paper", hex: "#F2EDE4" },
      { name: "Muted", hex: "#6B6B66" },
    ],
    preview: {
      bg: "#0E1111",
      surface: "#17201E",
      accent: "#C8A27B",
      accentSoft: "#1C2522",
      ink: "#F2EDE4",
      muted: "#B7B1A3",
    },
  },
  {
    slug: "beacon",
    name: "Beacon",
    tagline: "Modern infrastructure, dark mode, distinctive",
    description:
      "The premium cloud-security look Verkada and Rhombus popularized — but with an oxidized-copper accent instead of the generic cyan everyone else uses. Geist (Vercel's grotesk) throughout. Reads technical, current, and genuinely considered.",
    best: "Warehouses, multi-site retail, logistics, fleet operations, modern offices. Customers who've seen the big brands and expect that level of polish without the sameness.",
    icon: Radio,
    font: "Geist + Geist Mono",
    palette: [
      { name: "Base", hex: "#0A0C0D" },
      { name: "Surface", hex: "#13191C" },
      { name: "Patina", hex: "#7FB2A8" },
      { name: "Ink", hex: "#EDEFEE" },
      { name: "Muted", hex: "#8A9398" },
    ],
    preview: {
      bg: "#0A0C0D",
      surface: "#13191C",
      accent: "#7FB2A8",
      accentSoft: "#1A2124",
      ink: "#EDEFEE",
      muted: "#8A9398",
    },
  },
];

export default function ThemePickerPage() {
  return (
    <div
      className={`${hanken.variable} min-h-screen bg-slate-50`}
      style={{
        fontFamily: "var(--font-hanken), system-ui, sans-serif",
      }}
    >
      <div className="mx-auto max-w-[1360px] px-6 py-16 sm:px-10 lg:px-12">
        {/* Header */}
        <div className="max-w-2xl">
          <p className="text-[11px] font-bold uppercase tracking-[0.18em] text-blue-600">
            Cosmetic review · three directions
          </p>
          <h1 className="mt-3 text-[44px] font-bold leading-[1.05] tracking-[-0.025em] text-slate-900 sm:text-[56px]">
            Three genuine options for
            <br />
            the Shielded Solutions site.
          </h1>
          <p className="mt-6 text-[16px] leading-relaxed text-slate-600">
            Each is researched against what real commercial security brands
            actually look like — no alarm-red clichés, no trust-navy-and-gold
            insurance vibes. Click a card to open the full-page preview. You
            can jump between them from the floating switcher in each preview.
          </p>
          <p className="mt-3 text-[13px] text-slate-500">
            The underlying app — admin dashboard, inline signing, invoices,
            booking — is identical across all three. Only the marketing face
            changes.
          </p>
        </div>

        {/* Cards */}
        <div className="mt-14 grid grid-cols-1 gap-6 lg:grid-cols-3">
          {themes.map((theme) => {
            const Icon = theme.icon;
            return (
              <Link
                key={theme.slug}
                href={`/themes/${theme.slug}`}
                className="group flex flex-col overflow-hidden rounded-2xl border border-slate-200 bg-white shadow-sm transition-all hover:-translate-y-1 hover:shadow-xl"
              >
                {/* Mini-site thumbnail */}
                <div
                  className="relative h-64 overflow-hidden"
                  style={{ backgroundColor: theme.preview.bg }}
                >
                  {/* Atmospheric gradient */}
                  <div
                    className="pointer-events-none absolute inset-0"
                    style={{
                      background: `radial-gradient(ellipse 400px 200px at 20% 10%, ${theme.preview.accent}18, transparent 60%)`,
                    }}
                  />
                  {/* Mock header */}
                  <div
                    className="relative flex items-center justify-between border-b px-5 py-4"
                    style={{
                      borderColor: `${theme.preview.muted}33`,
                    }}
                  >
                    <div className="flex items-center gap-1.5">
                      <div
                        className="flex h-5 w-5 items-center justify-center rounded-sm"
                        style={{
                          backgroundColor: theme.preview.accent,
                          color: theme.preview.bg,
                        }}
                      >
                        <Shield className="h-2.5 w-2.5" strokeWidth={2.5} />
                      </div>
                      <span
                        className="text-[9px] font-bold"
                        style={{ color: theme.preview.ink }}
                      >
                        {theme.name === "Shield"
                          ? "SHIELDED"
                          : theme.name === "Ironwood"
                            ? "Shielded Solutions"
                            : "Shielded"}
                      </span>
                    </div>
                    <div
                      className="h-4 w-12 rounded-sm"
                      style={{ backgroundColor: theme.preview.accent }}
                    />
                  </div>
                  {/* Mock hero headline */}
                  <div className="relative px-5 pt-7">
                    <div
                      className="text-[11px] font-bold uppercase tracking-wider"
                      style={{ color: theme.preview.accent }}
                    >
                      Est. 2013
                    </div>
                    <div
                      className="mt-2 text-[22px] font-bold leading-[1.05] tracking-tight"
                      style={{ color: theme.preview.ink }}
                    >
                      Security systems
                      <br />
                      {theme.slug === "ironwood" ? (
                        <em
                          style={{
                            color: theme.preview.accent,
                            fontFamily: "'Fraunces', 'PT Serif', serif",
                            fontStyle: "italic",
                          }}
                        >
                          as a craft.
                        </em>
                      ) : (
                        <span style={{ color: theme.preview.accent }}>
                          {theme.slug === "beacon"
                            ? "built to hold."
                            : "that show up."}
                        </span>
                      )}
                    </div>
                  </div>
                  {/* Mock CTA strip */}
                  <div className="absolute inset-x-5 bottom-5 flex items-center gap-2">
                    <div
                      className="h-5 w-20 rounded-sm"
                      style={{ backgroundColor: theme.preview.accent }}
                    />
                    <div
                      className="h-5 w-14 rounded-sm border"
                      style={{ borderColor: `${theme.preview.muted}60` }}
                    />
                  </div>
                </div>

                {/* Card body */}
                <div className="flex flex-1 flex-col p-6">
                  <div className="flex items-start justify-between">
                    <div className="flex items-center gap-2.5">
                      <div className="flex h-10 w-10 items-center justify-center rounded-lg bg-slate-100">
                        <Icon
                          className="h-5 w-5 text-slate-700"
                          strokeWidth={1.75}
                        />
                      </div>
                      <div>
                        <h2 className="text-[18px] font-bold leading-none tracking-tight text-slate-900">
                          {theme.name}
                        </h2>
                        <p className="mt-1 text-[11px] text-slate-500">
                          {theme.tagline}
                        </p>
                      </div>
                    </div>
                    <ArrowUpRight
                      className="h-5 w-5 text-slate-300 transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5 group-hover:text-slate-700"
                      strokeWidth={1.75}
                    />
                  </div>

                  <p className="mt-5 text-[13px] leading-[1.65] text-slate-600">
                    {theme.description}
                  </p>

                  <p className="mt-4 rounded-lg bg-slate-50 p-3 text-[11px] leading-relaxed text-slate-500">
                    {theme.best}
                  </p>

                  {/* Type pair */}
                  <div className="mt-5 flex items-center gap-2">
                    <span className="text-[9px] font-bold uppercase tracking-[0.12em] text-slate-400">
                      Type
                    </span>
                    <span className="text-[11px] text-slate-600">
                      {theme.font}
                    </span>
                  </div>

                  {/* Palette */}
                  <div className="mt-4 flex items-center gap-2">
                    <span className="text-[9px] font-bold uppercase tracking-[0.12em] text-slate-400">
                      Palette
                    </span>
                    <div className="flex items-center gap-1">
                      {theme.palette.map((c) => (
                        <div
                          key={c.name}
                          title={`${c.name} · ${c.hex}`}
                          className="h-5 w-5 rounded-sm border border-slate-200"
                          style={{ backgroundColor: c.hex }}
                        />
                      ))}
                    </div>
                  </div>

                  <div className="mt-auto pt-6">
                    <span className="inline-flex items-center gap-1.5 text-[13px] font-semibold text-slate-900 group-hover:text-blue-600">
                      View full preview
                      <ArrowUpRight className="h-3.5 w-3.5" strokeWidth={2.25} />
                    </span>
                  </div>
                </div>
              </Link>
            );
          })}
        </div>

        <div className="mt-16 max-w-2xl text-[12px] leading-relaxed text-slate-400">
          <p>
            Each preview page shows a full home page — header, hero, services
            grid, an inline signing demo, CTA, and footer — so you can judge
            the whole feel in context, not just a color swatch.
          </p>
        </div>
      </div>
    </div>
  );
}
