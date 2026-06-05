"use client";

import { Section } from "@/components/ui/section";
import { CheckCircle } from "lucide-react";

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
      <section className="bg-gradient-to-b from-charcoal to-brand-800 px-4 py-16 text-white sm:px-6 md:py-24 lg:px-8">
        <div className="mx-auto max-w-3xl text-center">
          <p className="text-sm font-semibold uppercase tracking-wider text-brand-300">
            Free Assessment
          </p>
          <h1 className="mt-2 text-4xl font-extrabold tracking-tight sm:text-5xl">
            Book Your Free Security Assessment
          </h1>
          <p className="mx-auto mt-6 max-w-2xl text-lg text-gray-300">
            A licensed technician will visit your property, evaluate your
            security needs, and deliver a written recommendation with clear
            pricing. The entire visit takes about 45 minutes and there is
            absolutely no obligation.
          </p>
        </div>
      </section>

      {/* What's Included */}
      <Section>
        <div className="mx-auto max-w-2xl">
          <h2 className="section-title text-center">
            What the Assessment Includes
          </h2>
          <ul className="mt-8 space-y-4">
            {benefits.map((benefit) => (
              <li
                key={benefit}
                className="flex items-start gap-3 text-gray-700"
              >
                <CheckCircle className="mt-0.5 h-5 w-5 shrink-0 text-brand-500" />
                <span className="leading-relaxed">{benefit}</span>
              </li>
            ))}
          </ul>
        </div>
      </Section>

      {/* Cal.com Embed */}
      <Section className="!bg-surface">
        <div className="mx-auto max-w-4xl">
          <h2 className="section-title mb-8 text-center">
            Pick a Time That Works for You
          </h2>
          <div className="overflow-hidden rounded-xl border border-gray-200 bg-white shadow-sm">
            <iframe
              src={calcomLink}
              title="Book a security assessment"
              className="h-[700px] w-full border-0"
              loading="lazy"
            />
          </div>
        </div>
      </Section>
    </>
  );
}
