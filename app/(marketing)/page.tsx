import type { Metadata } from "next";
import Link from "next/link";
import Image from "next/image";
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
  title:
    "Shielded Solutions | Licensed Security Systems in Oregon & Washington",
  description:
    "Professional fire alarm, intrusion detection, access control, surveillance, networking, and communication systems. Licensed technicians serving Western Oregon and Southern Washington homes and businesses.",
};

const PHONE = "(732) 737-7680";
const TEL = "tel:+17327377680";
const BOOK = "/book";

const services = [
  { n: "01", icon: Flame, title: "Fire Detection", blurb: "Code-compliant alarm design, installation, and inspection — supervised by a licensed technician on every job.", href: "/services#fire" },
  { n: "02", icon: ShieldCheck, title: "Intrusion Alarms", blurb: "Layered detection with Alarm.com smart control and 24/7 professional monitoring behind it.", href: "/services#intrusion" },
  { n: "03", icon: KeyRound, title: "Access Control", blurb: "Cloud-managed credentials, auditable entry logs, and instant revocation — no rekeying locks.", href: "/services#access" },
  { n: "04", icon: Cctv, title: "Surveillance", blurb: "Camera systems engineered for evidentiary clarity, long retention, and quiet day-to-day reliability.", href: "/services#surveillance" },
  { n: "05", icon: Network, title: "Networking", blurb: "Commercial-grade cabling, PoE switching, VLANs, managed Wi-Fi — the backbone every system rides on.", href: "/services#networking" },
  { n: "06", icon: Radio, title: "Communication", blurb: "VoIP, paging, and intercom integrated cleanly into modern premises and historic buildings alike.", href: "/services#communication" },
];

const reviews = [
  { name: "Dean Storm", org: "Your Home LLC", quote: "From start to finish, Matthew demonstrated outstanding professionalism and expertise. His pricing was fair and transparent, with no hidden surprises. We absolutely recommend Shielded." },
  { name: "Laurie M.", org: "Homeowner", quote: "Matthew is very knowledgeable and knows how to get the project done. He installed our security cameras and computer networking. I would not hesitate to recommend him." },
  { name: "Carolyn Franklin", org: "Homeowner", quote: "Matthew responds very quickly to troubleshooting that arises. His rates are very reasonable. Friendly, listens well, and a pleasure to work with." },
];

const jsonLd = {
  "@context": "https://schema.org",
  "@type": "SecuritySystemInstaller",
  name: "Shielded Solutions",
  description:
    "Licensed security professionals providing fire alarm, intrusion detection, access control, surveillance, networking, and communication systems for homes and businesses across Western Oregon and Southern Washington.",
  url: "https://shielded.solutions",
  telephone: "+17327377680",
  email: "customerservice@shielded.solutions",
  priceRange: "$$",
  address: {
    "@type": "PostalAddress",
    addressRegion: "OR",
    addressCountry: "US",
  },
  areaServed: [
    { "@type": "City", name: "Portland, OR" },
    { "@type": "City", name: "Beaverton, OR" },
    { "@type": "City", name: "Hillsboro, OR" },
    { "@type": "City", name: "Gresham, OR" },
    { "@type": "City", name: "Salem, OR" },
    { "@type": "City", name: "Vancouver, WA" },
  ],
  founder: [
    { "@type": "Person", name: "David Wachter", jobTitle: "Licensed Limited Energy Technician" },
    { "@type": "Person", name: "Matthew Fisher", jobTitle: "Networking & Communications Specialist" },
  ],
  aggregateRating: {
    "@type": "AggregateRating",
    ratingValue: "5.0",
    reviewCount: "4",
  },
  openingHoursSpecification: [
    {
      "@type": "OpeningHoursSpecification",
      dayOfWeek: ["Monday", "Tuesday", "Wednesday", "Thursday", "Friday"],
      opens: "08:00",
      closes: "17:00",
    },
  ],
};

export default function HomePage() {
  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
      />

      {/* ── Hero ── */}
      <section className="relative px-4 pb-0 pt-24 sm:px-6 lg:px-8 md:pt-28">
        <div
          aria-hidden
          className="pointer-events-none absolute inset-0"
          style={{
            background:
              "radial-gradient(1000px 560px at 80% -6%, rgba(37,99,235,0.10), transparent 58%), radial-gradient(760px 520px at 2% 100%, rgba(37,99,235,0.05), transparent 55%), linear-gradient(180deg, rgba(255,255,255,0.45), transparent 72%)",
          }}
        />
        <div className="relative mx-auto grid max-w-7xl items-center gap-14 pb-24 lg:grid-cols-[1.15fr_0.85fr]">
          <div className="bcn-reveal">
            <span className="eyebrow-chip mb-7">
              <span className="h-1.5 w-1.5 rounded-full bg-patina shadow-[0_0_10px_var(--color-patina)]" />
              Licensed · Bonded · Oregon &amp; Washington
            </span>
            <h1 className="text-[clamp(42px,6vw,76px)] font-semibold leading-[1.03] tracking-[-0.03em]">
              Whole-property security,
              <br />
              <span className="text-patina">engineered by one team.</span>
            </h1>
            <p className="mt-7 max-w-[46ch] text-lg leading-relaxed text-ink-muted">
              Fire, intrusion, access control, surveillance, networking, and
              communication — designed, installed, and monitored by the same
              licensed crew across the greater Portland metro.
            </p>
            <div className="mt-9 flex flex-wrap gap-3.5">
              <Link href={BOOK} className="btn-patina text-[15px]">
                Book a Free Assessment <ArrowUpRight className="h-[17px] w-[17px]" />
              </Link>
              <a href={TEL} className="btn-ghost text-[15px]">
                <Phone className="h-4 w-4" /> {PHONE}
              </a>
            </div>
          </div>
          {/* Hero photo */}
          <div className="bcn-reveal bcn-d2 relative aspect-[4/5] overflow-hidden rounded-2xl border border-[rgba(15,27,45,0.12)] bg-[linear-gradient(160deg,var(--color-surface2),var(--color-base))]">
            <Image
              src="/photos/founder-pose.jpg"
              alt="Shielded Solutions technician on site at a customer property"
              fill
              priority
              sizes="(max-width: 1024px) 100vw, 50vw"
              className="object-cover"
            />
            <div className="pointer-events-none absolute inset-x-0 bottom-0 h-24 bg-gradient-to-t from-black/55 to-transparent" />
            <div className="pointer-events-none absolute inset-x-5 bottom-5 flex justify-between font-mono text-[11px] text-white/95">
              <span>EST. 2013</span>
              <span className="text-[#7ed4ff]">● ARMED</span>
            </div>
          </div>
        </div>
        {/* Trust strip */}
        <div className="border-y border-[rgba(15,27,45,0.12)]">
          <div className="mx-auto flex max-w-7xl flex-wrap items-center gap-x-10 gap-y-3 py-5 font-mono text-[13px] text-ink-muted">
            <span className="text-[11px] uppercase tracking-[0.14em] text-ink-faint">
              Trusted partners
            </span>
            <span>Honeywell</span>
            <span>Alarm.com</span>
            <span className="ml-auto flex items-center gap-1.5">
              <Star className="h-3.5 w-3.5 fill-patina text-patina" /> 5.0 from real client reviews
            </span>
          </div>
        </div>
      </section>

      {/* ── Services ── */}
      <section id="services" className="mx-auto max-w-7xl scroll-mt-20 px-4 py-24 sm:px-6 lg:px-8">
        <div className="mb-13 flex flex-wrap items-end justify-between gap-4">
          <div>
            <div className="eyebrow">What we do</div>
            <h2 className="mt-3 text-[clamp(30px,4vw,46px)] font-semibold tracking-[-0.02em]">
              Six disciplines, one team.
            </h2>
          </div>
          <p className="max-w-[38ch] text-[15.5px] leading-relaxed text-ink-muted">
            Most shops do one slice. We design the whole stack so the pieces
            actually talk to each other.
          </p>
        </div>
        <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {services.map((s) => (
            <Link
              key={s.n}
              href={s.href}
              className="bcn-card group relative overflow-hidden p-7"
            >
              <div className="pointer-events-none absolute -right-10 -top-10 h-32 w-32 rounded-full bg-patina/10 opacity-0 blur-2xl transition-opacity duration-500 group-hover:opacity-100" />
              <div className="relative flex items-start justify-between">
                <div className="icon-chip h-12 w-12 transition-transform duration-300 group-hover:scale-105">
                  <s.icon className="h-6 w-6 text-patina" strokeWidth={1.5} />
                </div>
                <span className="font-mono text-[13px] text-ink-faint">{s.n}</span>
              </div>
              <h3 className="relative mt-6 flex items-center gap-1.5 text-xl font-semibold">
                {s.title}
                <ArrowUpRight className="h-4 w-4 -translate-x-1 text-patina opacity-0 transition-all duration-300 group-hover:translate-x-0 group-hover:opacity-100" />
              </h3>
              <p className="relative mt-2.5 text-[14.5px] leading-relaxed text-ink-muted">
                {s.blurb}
              </p>
              <div className="relative mt-6 h-px w-10 bg-patina/40 transition-all duration-300 group-hover:w-20" />
            </Link>
          ))}
        </div>
      </section>

      {/* ── Differentiator ── */}
      <section className="border-y border-[rgba(15,27,45,0.12)] bg-[var(--color-surface1)]">
        <div className="mx-auto grid max-w-7xl items-center gap-14 px-4 py-22 sm:px-6 lg:grid-cols-2 lg:px-8">
          <div>
            <div className="eyebrow">Why Shielded</div>
            <h2 className="mt-3 text-[clamp(28px,3.5vw,42px)] font-semibold leading-[1.1] tracking-[-0.02em]">
              Your security is only as strong as the network it runs on.
            </h2>
            <p className="mt-5 text-base leading-relaxed text-ink-muted">
              Founders <span className="text-ink">David Wachter</span> (licensed
              limited energy technician, 13+ years) and{" "}
              <span className="text-ink">Matthew Fisher</span> (networking &amp;
              communications) bring the rare combination of life-safety
              credentials and real IT. Cameras, access, and alarms all live on
              the network we build — so nothing is bolted on as an afterthought.
            </p>
          </div>
          <div className="grid gap-3.5">
            {[
              ["Licensed, bonded & insured", "Work supervised by a licensed limited energy technician on every job."],
              ["24/7 professional monitoring", "Alarm.com-powered, with smart control from your phone."],
              ["One accountable team", "The people who design it install it and service it. No subcontractor roulette."],
            ].map(([t, d]) => (
              <div key={t} className="flex gap-3.5 rounded-xl border border-[rgba(15,27,45,0.12)] bg-[var(--color-surface1)] p-5">
                <div className="grid h-9 w-9 shrink-0 place-items-center rounded-lg bg-[rgba(37,99,235,0.12)]">
                  <Check className="h-[17px] w-[17px] text-patina" />
                </div>
                <div>
                  <div className="text-[15.5px] font-semibold">{t}</div>
                  <div className="mt-0.5 text-sm leading-snug text-ink-muted">{d}</div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ── Reviews ── */}
      <section className="mx-auto max-w-7xl px-4 py-24 sm:px-6 lg:px-8">
        <div className="eyebrow">Reviews</div>
        <h2 className="mb-11 mt-3 text-[clamp(28px,3.5vw,42px)] font-semibold tracking-[-0.02em]">
          What clients actually say.
        </h2>
        <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {reviews.map((r) => (
            <figure key={r.name} className="bcn-card m-0 p-7">
              <div className="mb-4 flex gap-0.5">
                {[...Array(5)].map((_, i) => (
                  <Star key={i} className="h-[15px] w-[15px] fill-patina text-patina" />
                ))}
              </div>
              <blockquote className="text-[15px] leading-relaxed text-ink">
                “{r.quote}”
              </blockquote>
              <figcaption className="mt-5 text-[13.5px] text-ink-muted">
                <span className="font-semibold text-ink">{r.name}</span> · {r.org}
              </figcaption>
            </figure>
          ))}
        </div>
      </section>

      {/* ── Coverage + CTA ── */}
      <section className="border-t border-[rgba(15,27,45,0.12)] bg-[var(--color-surface2)]">
        <div className="mx-auto grid max-w-7xl gap-14 px-4 py-20 sm:px-6 lg:grid-cols-2 lg:px-8">
          <div>
            <div className="eyebrow">
              <MapPin className="h-3.5 w-3.5" /> Coverage
            </div>
            <h2 className="mt-3 text-[clamp(26px,3vw,38px)] font-semibold leading-[1.1] tracking-[-0.02em]">
              Western Oregon &amp; Southern Washington.
            </h2>
            <p className="mt-4 text-[15.5px] leading-relaxed text-ink-muted">
              Serving the greater Portland metro on both sides of the river.
              Phone every day 8am–10pm · scheduling Mon–Fri 8am–5pm · emergency
              availability on request.
            </p>
          </div>
          <div className="flex flex-col justify-center gap-4 rounded-2xl border border-[rgba(37,99,235,0.22)] bg-[linear-gradient(150deg,rgba(37,99,235,0.08),var(--color-base))] p-8">
            <h3 className="text-2xl font-semibold">Ready when you are.</h3>
            <p className="text-[15px] text-ink-muted">
              Free, no-pressure on-site assessment. We walk the property and
              give you a straight recommendation.
            </p>
            <div className="flex flex-wrap gap-3">
              <Link href={BOOK} className="btn-patina">
                Book Assessment <ArrowUpRight className="h-4 w-4" />
              </Link>
              <a href={TEL} className="btn-ghost">
                <Phone className="h-[15px] w-[15px]" /> {PHONE}
              </a>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
