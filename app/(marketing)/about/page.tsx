import type { Metadata } from "next";
import Link from "next/link";
import Image from "next/image";
import { ArrowRight, Shield, Award, Users, Handshake } from "lucide-react";
import { Section } from "@/components/ui/section";

const jobPhotos = [
  {
    src: "/photos/install-entry.jpg",
    alt: "Shielded Solutions technician installing signage at a property entrance",
    caption: "Site work — entry walkway install.",
  },
  {
    src: "/photos/install-sign.jpg",
    alt: "Shielded Solutions technician installing signage at St. Barnabas Episcopal Church",
    caption: "On site at St. Barnabas Episcopal Church.",
  },
  {
    src: "/photos/install-drill.jpg",
    alt: "Shielded Solutions technician on a residential install",
    caption: "Residential install in Western Oregon.",
  },
  {
    src: "/photos/install-post.jpg",
    alt: "Shielded Solutions technician mounting hardware to a wooden post",
    caption: "Rural property — mounting hardware on site.",
  },
];

export const metadata: Metadata = {
  title: "About",
  description:
    "Meet the licensed security professionals behind Shielded Solutions. Over 13 years of experience in fire, intrusion, access control, surveillance, and networking.",
};

export default function AboutPage() {
  return (
    <>
      {/* Hero */}
      <Section gradient>
        <div className="text-center">
          <p className="eyebrow justify-center">About Us</p>
          <h1 className="mt-2 text-4xl font-semibold tracking-[-0.02em] text-ink sm:text-5xl">
            Security Is Personal for Us
          </h1>
          <p className="mx-auto mt-6 max-w-2xl text-lg text-ink-muted">
            We started Shielded Solutions because we believe every home and
            business deserves protection that actually works, installed by
            people who actually care about getting it right.
          </p>
        </div>
      </Section>

      {/* Our Story */}
      <Section>
        <div className="mx-auto max-w-3xl">
          <h2 className="text-[clamp(28px,3.5vw,42px)] font-semibold tracking-[-0.02em] text-ink">
            How We Got Here
          </h2>
          <div className="mt-6 space-y-4 leading-relaxed text-ink-muted">
            <p>
              Shielded Solutions was founded by two technicians who spent years
              working inside the security industry and saw the same problems
              over and over: cookie-cutter system designs, rushed installations,
              and companies that disappeared the moment the contract was signed.
            </p>
            <p>
              We built this company on a simple idea. Treat every property like
              it is our own. That means taking the time to understand what you
              are actually protecting, designing a system around your building
              instead of a sales quota, and being there when you need us after
              the install is done.
            </p>
            <p>
              Today, we serve homes and businesses across Western Oregon and Southern Washington with a
              full suite of security services. We have partnerships with
              industry leaders like Honeywell and Alarm.com, a growing team of
              skilled contractors, and a reputation built on doing the work
              right the first time.
            </p>
          </div>
        </div>
      </Section>

      {/* Founders */}
      <Section surface>
        <div className="text-center">
          <p className="eyebrow justify-center">Our Team</p>
          <h2 className="mt-2 text-[clamp(28px,3.5vw,42px)] font-semibold tracking-[-0.02em] text-ink">
            Meet the Founders
          </h2>
        </div>
        <div className="mt-12 grid gap-10 md:grid-cols-2">
          {/* David */}
          <div className="bcn-card p-8">
            <div className="mb-4 grid h-16 w-16 place-items-center rounded-full border border-[rgba(15,27,45,0.12)] bg-[var(--color-surface2)]">
              <Shield className="h-8 w-8 text-patina" strokeWidth={1.5} />
            </div>
            <div className="mb-4 font-mono text-[11px] tracking-[0.1em] text-ink-faint">
              PHOTO
            </div>
            <h3 className="text-xl font-semibold text-ink">David Wachter</h3>
            <p className="mt-1 font-mono text-sm font-medium text-patina">
              Licensed Limited Energy Technician
            </p>
            <div className="mt-4 space-y-3 leading-relaxed text-ink-muted">
              <p>
                David brings over thirteen years of hands-on experience in
                intrusion detection, fire alarm systems, and access control. He
                holds a Limited Energy Technician license and has
                designed and installed security systems for everything from
                single-family homes to large commercial facilities.
              </p>
              <p>
                His approach is methodical and detail-oriented. He maps out
                every risk area before recommending a single piece of equipment,
                and he does not sign off on a job until he is confident the
                system performs exactly as designed.
              </p>
            </div>
          </div>

          {/* Matt */}
          <div className="bcn-card p-8">
            <div className="mb-4 grid h-16 w-16 place-items-center rounded-full border border-[rgba(15,27,45,0.12)] bg-[var(--color-surface2)]">
              <Users className="h-8 w-8 text-patina" strokeWidth={1.5} />
            </div>
            <div className="mb-4 font-mono text-[11px] tracking-[0.1em] text-ink-faint">
              PHOTO
            </div>
            <h3 className="text-xl font-semibold text-ink">Matthew Fisher</h3>
            <p className="mt-1 font-mono text-sm font-medium text-patina">
              Networking &amp; Communications Specialist
            </p>
            <div className="mt-4 space-y-3 leading-relaxed text-ink-muted">
              <p>
                Matt leads our networking and communication systems practice.
                His expertise ensures that every IP camera, cloud-connected
                alarm panel, and access control reader has the reliable, secure
                network backbone it needs to function without interruption.
              </p>
              <p>
                From structured cabling and wireless infrastructure to intercom
                and paging systems, Matt designs communication solutions that
                keep your operations running and your people connected,
                especially when it matters most.
              </p>
            </div>
          </div>
        </div>
      </Section>

      {/* On the Job */}
      <Section>
        <div className="text-center">
          <p className="eyebrow justify-center">In the Field</p>
          <h2 className="mt-2 text-[clamp(28px,3.5vw,42px)] font-semibold tracking-[-0.02em] text-ink">
            On the Job
          </h2>
          <p className="mx-auto mt-4 max-w-2xl text-ink-muted">
            Real installs at real customer properties across Western Oregon
            and Southern Washington. Same people, same standards, every site.
          </p>
        </div>
        <div className="mt-12 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
          {jobPhotos.map((photo) => (
            <figure
              key={photo.src}
              className="group relative aspect-[3/4] overflow-hidden rounded-2xl border border-[rgba(15,27,45,0.12)] bg-[var(--color-surface2)]"
            >
              <Image
                src={photo.src}
                alt={photo.alt}
                fill
                sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 25vw"
                className="object-cover transition-transform duration-500 group-hover:scale-[1.03]"
              />
              <div className="pointer-events-none absolute inset-x-0 bottom-0 h-24 bg-gradient-to-t from-black/65 to-transparent" />
              <figcaption className="pointer-events-none absolute inset-x-4 bottom-4 font-mono text-[11px] leading-snug text-white/95">
                {photo.caption}
              </figcaption>
            </figure>
          ))}
        </div>
      </Section>

      {/* Partners */}
      <Section surface>
        <div className="text-center">
          <p className="eyebrow justify-center">Our Partners</p>
          <h2 className="mt-2 text-[clamp(28px,3.5vw,42px)] font-semibold tracking-[-0.02em] text-ink">
            Backed by Industry Leaders
          </h2>
          <p className="mx-auto mt-4 max-w-2xl text-ink-muted">
            We choose our technology partners carefully. Every product we
            install has earned its place through proven reliability and
            long-term support.
          </p>
        </div>
        <div className="mt-12 grid gap-8 sm:grid-cols-3">
          <div className="bcn-card p-6 text-center">
            <Handshake className="mx-auto mb-4 h-10 w-10 text-patina" strokeWidth={1.5} />
            <h3 className="text-lg font-semibold text-ink">Honeywell</h3>
            <p className="mt-2 text-sm leading-relaxed text-ink-muted">
              A global leader in building automation and fire safety. Their
              panels, sensors, and detection equipment form the backbone of our
              fire and intrusion systems.
            </p>
          </div>
          <div className="bcn-card p-6 text-center">
            <Handshake className="mx-auto mb-4 h-10 w-10 text-patina" strokeWidth={1.5} />
            <h3 className="text-lg font-semibold text-ink">Alarm.com</h3>
            <p className="mt-2 text-sm leading-relaxed text-ink-muted">
              The pioneer in smart security solutions. Alarm.com powers our
              mobile alerts, video verification, and remote system management
              for both residential and commercial clients.
            </p>
          </div>
          <div className="bcn-card p-6 text-center">
            <Users className="mx-auto mb-4 h-10 w-10 text-patina" strokeWidth={1.5} />
            <h3 className="text-lg font-semibold text-ink">
              Contractor Network
            </h3>
            <p className="mt-2 text-sm leading-relaxed text-ink-muted">
              For larger projects, we work with a vetted pool of skilled
              contractors who meet our quality standards. This allows us to
              scale without cutting corners on workmanship.
            </p>
          </div>
        </div>
      </Section>

      {/* Credentials */}
      <Section>
        <div className="text-center">
          <p className="eyebrow justify-center">Credentials</p>
          <h2 className="mt-2 text-[clamp(28px,3.5vw,42px)] font-semibold tracking-[-0.02em] text-ink">
            Licensed, Insured, Accountable
          </h2>
        </div>
        <div className="mx-auto mt-10 grid max-w-4xl gap-6 sm:grid-cols-3">
          <div className="flex flex-col items-center text-center">
            <Award className="mb-3 h-10 w-10 text-patina" strokeWidth={1.5} />
            <h3 className="font-semibold text-ink">Licensed Technician</h3>
            <p className="mt-1 text-sm text-ink-muted">
              Led by a Licensed Limited Energy Technician with 13+ years of
              field experience across Oregon &amp; Washington.
            </p>
          </div>
          <div className="flex flex-col items-center text-center">
            <Shield className="mb-3 h-10 w-10 text-patina" strokeWidth={1.5} />
            <h3 className="font-semibold text-ink">Fully Insured</h3>
            <p className="mt-1 text-sm text-ink-muted">
              General liability and workers&apos; compensation coverage on
              every job we perform.
            </p>
          </div>
          <div className="flex flex-col items-center text-center">
            <Handshake className="mb-3 h-10 w-10 text-patina" strokeWidth={1.5} />
            <h3 className="font-semibold text-ink">13+ Years</h3>
            <p className="mt-1 text-sm text-ink-muted">
              Over a decade of real-world experience across residential and
              commercial security.
            </p>
          </div>
        </div>
      </Section>

      {/* CTA */}
      <Section gradient>
        <div className="text-center">
          <h2 className="text-[clamp(28px,3.5vw,42px)] font-semibold tracking-[-0.02em] text-ink">
            Let Us Show You What We Can Do
          </h2>
          <p className="mx-auto mt-4 max-w-xl text-lg text-ink-muted">
            Book a free property assessment. No sales pitch, no obligation.
            Just honest advice from licensed professionals who know security
            inside and out.
          </p>
          <Link href="/book" className="btn-patina mt-8 text-base">
            Book Free Assessment
            <ArrowRight className="h-4 w-4" />
          </Link>
        </div>
      </Section>
    </>
  );
}
