import type { Metadata } from "next";
import Link from "next/link";
import { ArrowRight, MapPin, Clock, Phone, Siren } from "lucide-react";
import { Section } from "@/components/ui/section";

export const metadata: Metadata = {
  title: "Service Area",
  description:
    "Shielded Solutions provides security, surveillance, and networking services across Western Oregon and Southern Washington, including the greater Portland metro area.",
};

const hours = [
  {
    icon: Phone,
    name: "Phone Hours",
    detail: "Sunday – Saturday, 8:00am – 10:00pm",
  },
  {
    icon: Clock,
    name: "Scheduling Hours",
    detail: "Monday – Friday, 8:00am – 5:00pm",
  },
  {
    icon: Siren,
    name: "Emergency Scheduling",
    detail: "Contact us for emergency appointment availability.",
  },
];

export default function ServiceAreaPage() {
  return (
    <>
      {/* Hero */}
      <Section gradient>
        <div className="text-center">
          <p className="section-label !text-brand-300">Service Area</p>
          <h1 className="mt-2 text-4xl font-extrabold tracking-tight sm:text-5xl">
            Serving Western Oregon &amp; Southern Washington
          </h1>
          <p className="mx-auto mt-6 max-w-2xl text-lg text-gray-300">
            Our team operates across a wide service radius throughout Western
            Oregon and Southern Washington, including the greater Portland metro
            area. If you are not sure whether you fall within our service area,
            reach out anyway. We may still be able to help.
          </p>
        </div>
      </Section>

      {/* Coverage */}
      <Section>
        <div className="mx-auto max-w-3xl rounded-xl border border-gray-100 bg-white p-8 text-center">
          <div className="mb-4 flex items-center justify-center gap-2">
            <MapPin className="h-5 w-5 text-brand-500" />
            <h2 className="text-lg font-bold text-charcoal">
              Where We Work
            </h2>
          </div>
          <p className="text-gray-600 leading-relaxed">
            We proudly serve homes and businesses across{" "}
            <span className="font-semibold text-charcoal">
              Western Oregon and Southern Washington
            </span>
            , with a focus on the greater Portland metro area on both sides of
            the river. Design, installation, and ongoing service are all handled
            by our own licensed team.
          </p>
        </div>
      </Section>

      {/* Hours */}
      <Section className="!bg-surface">
        <div className="text-center">
          <p className="section-label">Service Area &amp; Hours</p>
          <h2 className="section-title mt-2">When You Can Reach Us</h2>
        </div>
        <div className="mx-auto mt-10 grid max-w-4xl gap-8 sm:grid-cols-3">
          {hours.map((h) => (
            <div
              key={h.name}
              className="rounded-xl border border-gray-100 bg-white p-6 text-center"
            >
              <div className="mx-auto mb-4 flex h-11 w-11 items-center justify-center rounded-lg bg-brand-50">
                <h.icon className="h-5 w-5 text-brand-500" />
              </div>
              <h3 className="text-base font-bold text-charcoal">{h.name}</h3>
              <p className="mt-2 text-sm text-gray-600">{h.detail}</p>
            </div>
          ))}
        </div>
      </Section>

      {/* CTA */}
      <Section>
        <div className="mx-auto max-w-2xl text-center">
          <h2 className="section-title">Not Sure If We Cover Your Area?</h2>
          <p className="mt-4 text-gray-600 leading-relaxed">
            We regularly take on projects depending on scope and scheduling.
            Give us a call or send a message, and we will let you know what is
            possible.
          </p>
          <div className="mt-8 flex flex-col items-center justify-center gap-4 sm:flex-row">
            <Link href="/contact" className="btn-primary gap-2 text-sm">
              Contact Us
              <ArrowRight className="h-4 w-4" />
            </Link>
            <Link href="/book" className="btn-secondary gap-2 text-sm">
              Book Free Assessment
            </Link>
          </div>
        </div>
      </Section>
    </>
  );
}
