"use client";

import { Section } from "@/components/ui/section";
import { CheckCircle, Phone } from "lucide-react";

const calcomLink =
  process.env.NEXT_PUBLIC_CALCOM_LINK ||
  "https://cal.com/shielded-solutions-c9lhtw/assessment";

const benefits = [
  "Full walkthrough of your property and entry points",
  "Identification of vulnerabilities and risk areas",
  "Review of any existing security equipment",
  "Custom recommendation with transparent pricing",
  "No obligation and no high-pressure sales tactics",
];

export default function BookPage() {
  return (
    <>
      {/* Hero */}
      <Section gradient>
        <div className="mx-auto max-w-3xl text-center">
          <p className="eyebrow justify-center">Free Assessment</p>
          <h1 className="mt-3 text-[clamp(42px,6vw,76px)] font-semibold leading-[1.03] tracking-[-0.03em] text-ink">
            Book Your Free Security Assessment
          </h1>
          <p className="mx-auto mt-6 max-w-2xl text-lg leading-relaxed text-ink-muted">
            A licensed technician will visit your property, evaluate your
            security needs, and deliver a written recommendation with clear
            pricing. The entire visit takes about 45 minutes and there is
            absolutely no obligation.
          </p>
        </div>
      </Section>

      {/* What's Included */}
      <Section>
        <div className="mx-auto max-w-2xl">
          <h2 className="text-center text-[clamp(28px,3.5vw,42px)] font-semibold tracking-[-0.02em] text-ink">
            What the Assessment Includes
          </h2>
          <ul className="mt-8 space-y-4">
            {benefits.map((benefit) => (
              <li
                key={benefit}
                className="flex items-start gap-3 text-ink-muted"
              >
                <CheckCircle className="mt-0.5 h-5 w-5 shrink-0 text-patina" />
                <span className="leading-relaxed">{benefit}</span>
              </li>
            ))}
          </ul>
        </div>
      </Section>

      {/* Cal.com Embed */}
      <Section surface>
        <div className="mx-auto max-w-4xl">
          <h2 className="mb-8 text-center text-[clamp(28px,3.5vw,42px)] font-semibold tracking-[-0.02em] text-ink">
            Pick a Time That Works for You
          </h2>
          <div className="bcn-card overflow-hidden p-3 sm:p-4">
            <iframe
              src={calcomLink}
              title="Book a security assessment"
              className="h-[700px] w-full rounded-lg border-0"
              loading="lazy"
            />
          </div>
          <p className="mt-5 flex items-center justify-center gap-2 text-sm text-ink-muted">
            Booking not loading? Call us directly at
            <a
              href="tel:+17327377680"
              className="inline-flex items-center gap-1.5 font-mono text-ink transition-colors hover:text-patina-hot"
            >
              <Phone className="h-4 w-4 text-patina" />
              (732) 737-7680
            </a>
          </p>
        </div>
      </Section>
    </>
  );
}
