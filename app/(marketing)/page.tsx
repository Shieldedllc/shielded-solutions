import type { Metadata } from "next";
import Link from "next/link";
import {
  Flame,
  ShieldAlert,
  Lock,
  Camera,
  Wifi,
  Radio,
  ArrowRight,
  Shield,
} from "lucide-react";
import { Section } from "@/components/ui/section";
import { ServiceCard } from "@/components/ui/service-card";
import { TestimonialCard } from "@/components/ui/testimonial-card";
import { TrustBar } from "@/components/ui/trust-bar";

export const metadata: Metadata = {
  title: "Shielded Solutions | Licensed Security Systems in Oregon & Washington",
  description:
    "Professional fire alarm, intrusion detection, access control, surveillance, networking, and communication systems. Licensed technicians serving Western Oregon and Southern Washington homes and businesses.",
};

const services = [
  {
    icon: Flame,
    title: "Fire Alarm Systems",
    description:
      "Code-compliant fire detection and alarm systems that protect your people and property around the clock.",
    href: "/services#fire",
  },
  {
    icon: ShieldAlert,
    title: "Intrusion Detection",
    description:
      "Smart intrusion systems that detect unauthorized entry and alert you and authorities within seconds.",
    href: "/services#intrusion",
  },
  {
    icon: Lock,
    title: "Access Control",
    description:
      "Control who enters your building, when they enter, and keep a detailed log of every access event.",
    href: "/services#access",
  },
  {
    icon: Camera,
    title: "Video Surveillance",
    description:
      "High-definition camera systems with remote viewing, so you can see what is happening from anywhere.",
    href: "/services#surveillance",
  },
  {
    icon: Wifi,
    title: "Network Infrastructure",
    description:
      "Reliable, secure network foundations that keep your security systems and business operations running smoothly.",
    href: "/services#networking",
  },
  {
    icon: Radio,
    title: "Communication Systems",
    description:
      "Intercom, paging, and emergency communication solutions built for clarity when it matters most.",
    href: "/services#communication",
  },
];

const testimonials = [
  {
    name: "Laurie M.",
    quote:
      "Matthew is very knowledgeable and knows how to get the project done. He has worked with us to install security cameras, and computer networking. I would not hesitate to recommend him.",
    rating: 5 as const,
  },
  {
    name: "Dean Storm",
    quote:
      "The level of service we received far exceeded the cost, making it a true value investment for our company. We absolutely recommend Shielded LLC and Matthew's service due to his technical expertise, customer-first attitude, and reliability.",
    rating: 5 as const,
  },
  {
    name: "Sandy Compton",
    quote:
      "All handled quickly. I am very pleased with the service I have gotten. I highly recommend them and have to my family and friends.",
    rating: 5 as const,
  },
];

const jsonLd = {
  "@context": "https://schema.org",
  "@type": "LocalBusiness",
  name: "Shielded Solutions",
  description:
    "Licensed security professionals providing fire alarm, intrusion detection, access control, surveillance, networking, and communication systems for homes and businesses in Oregon & Washington.",
  url: "https://www.shieldedsolutions.com",
  telephone: "+17327377680",
  email: "customerservice@shielded.solutions",
  areaServed: {
    "@type": "State",
    name: "Western Oregon & Southern Washington",
  },
  founder: [
    {
      "@type": "Person",
      name: "David Wachter",
      jobTitle: "Licensed Limited Energy Technician",
    },
    {
      "@type": "Person",
      name: "Matthew Fisher",
      jobTitle: "Networking & Communications Specialist",
    },
  ],
  sameAs: [],
  openingHoursSpecification: [
    {
      "@type": "OpeningHoursSpecification",
      dayOfWeek: ["Monday", "Tuesday", "Wednesday", "Thursday", "Friday"],
      opens: "08:00",
      closes: "18:00",
    },
    {
      "@type": "OpeningHoursSpecification",
      dayOfWeek: "Saturday",
      opens: "09:00",
      closes: "14:00",
    },
  ],
};

export default function HomePage() {
  return (
    <>
      {/* JSON-LD */}
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
      />

      {/* Hero */}
      <section className="bg-gradient-to-b from-charcoal to-brand-800 px-4 py-24 text-white sm:px-6 md:py-32 lg:px-8">
        <div className="mx-auto max-w-4xl text-center">
          <span className="mb-6 inline-flex items-center gap-2 rounded-full border border-brand-400/30 bg-brand-500/10 px-4 py-1.5 text-sm font-medium text-brand-300">
            <Shield className="h-4 w-4" />
            Licensed &amp; Insured Security Professionals
          </span>
          <h1 className="mt-6 text-4xl font-extrabold leading-tight tracking-tight sm:text-5xl md:text-6xl">
            Be Secure in All Things
          </h1>
          <p className="mx-auto mt-6 max-w-2xl text-lg leading-relaxed text-gray-300">
            Complete security solutions for Western Oregon and Southern Washington homes and businesses.
            From fire detection to network infrastructure, our licensed
            technicians design, install, and maintain systems you can trust.
          </p>
          <div className="mt-10 flex flex-col items-center justify-center gap-4 sm:flex-row">
            <Link
              href="/book"
              className="btn-primary gap-2 px-8 py-3 text-base"
            >
              Schedule Free Assessment
              <ArrowRight className="h-4 w-4" />
            </Link>
            <Link
              href="#services"
              className="btn-white gap-2 px-8 py-3 text-base"
            >
              View Services
            </Link>
          </div>
        </div>
      </section>

      {/* Trust Bar */}
      <TrustBar />

      {/* Services */}
      <Section id="services">
        <div className="text-center">
          <p className="section-label">Our Services</p>
          <h2 className="section-title mt-2">Complete Security Solutions</h2>
          <p className="mx-auto mt-4 max-w-2xl text-gray-600">
            Six disciplines, one team. We handle every layer of your security
            so nothing falls through the cracks.
          </p>
        </div>
        <div className="mt-12 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {services.map((service) => (
            <ServiceCard key={service.title} {...service} />
          ))}
        </div>
      </Section>

      {/* Testimonials */}
      <Section className="!bg-surface">
        <div className="text-center">
          <p className="section-label">What Our Clients Say</p>
          <h2 className="section-title mt-2">
            Trusted by Homeowners and Businesses Alike
          </h2>
        </div>
        <div className="mt-12 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {testimonials.map((t) => (
            <TestimonialCard key={t.name} {...t} />
          ))}
        </div>
      </Section>

      {/* CTA */}
      <Section gradient>
        <div className="text-center">
          <h2 className="text-3xl font-bold md:text-4xl">
            Ready to Secure Your Property?
          </h2>
          <p className="mx-auto mt-4 max-w-xl text-lg text-gray-300">
            Book a free, no-obligation assessment. We will walk your property,
            identify vulnerabilities, and recommend a solution that fits your
            budget.
          </p>
          <Link
            href="/book"
            className="btn-white mt-8 gap-2 px-8 py-3 text-base"
          >
            Book Free Assessment
            <ArrowRight className="h-4 w-4" />
          </Link>
        </div>
      </Section>
    </>
  );
}
