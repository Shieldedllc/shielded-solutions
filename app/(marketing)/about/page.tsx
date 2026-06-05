import type { Metadata } from "next";
import Link from "next/link";
import { ArrowRight, Shield, Award, Users, Handshake } from "lucide-react";
import { Section } from "@/components/ui/section";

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
          <p className="section-label !text-brand-300">About Us</p>
          <h1 className="mt-2 text-4xl font-extrabold tracking-tight sm:text-5xl">
            Security Is Personal for Us
          </h1>
          <p className="mx-auto mt-6 max-w-2xl text-lg text-gray-300">
            We started Shielded Solutions because we believe every home and
            business deserves protection that actually works, installed by
            people who actually care about getting it right.
          </p>
        </div>
      </Section>

      {/* Our Story */}
      <Section>
        <div className="mx-auto max-w-3xl">
          <h2 className="section-title">How We Got Here</h2>
          <div className="mt-6 space-y-4 text-gray-700 leading-relaxed">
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
      <Section className="!bg-surface">
        <div className="text-center">
          <p className="section-label">Our Team</p>
          <h2 className="section-title mt-2">Meet the Founders</h2>
        </div>
        <div className="mt-12 grid gap-10 md:grid-cols-2">
          {/* David */}
          <div className="rounded-xl border border-gray-100 bg-white p-8">
            <div className="mb-4 flex h-16 w-16 items-center justify-center rounded-full bg-brand-50">
              <Shield className="h-8 w-8 text-brand-500" />
            </div>
            <h3 className="text-xl font-bold text-charcoal">David Wachter</h3>
            <p className="mt-1 text-sm font-medium text-brand-500">
              Licensed Limited Energy Technician
            </p>
            <div className="mt-4 space-y-3 text-gray-700 leading-relaxed">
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
          <div className="rounded-xl border border-gray-100 bg-white p-8">
            <div className="mb-4 flex h-16 w-16 items-center justify-center rounded-full bg-brand-50">
              <Users className="h-8 w-8 text-brand-500" />
            </div>
            <h3 className="text-xl font-bold text-charcoal">Matthew Fisher</h3>
            <p className="mt-1 text-sm font-medium text-brand-500">
              Networking &amp; Communications Specialist
            </p>
            <div className="mt-4 space-y-3 text-gray-700 leading-relaxed">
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

      {/* Partners */}
      <Section>
        <div className="text-center">
          <p className="section-label">Our Partners</p>
          <h2 className="section-title mt-2">
            Backed by Industry Leaders
          </h2>
          <p className="mx-auto mt-4 max-w-2xl text-gray-600">
            We choose our technology partners carefully. Every product we
            install has earned its place through proven reliability and
            long-term support.
          </p>
        </div>
        <div className="mt-12 grid gap-8 sm:grid-cols-3">
          <div className="rounded-xl border border-gray-100 bg-white p-6 text-center">
            <Handshake className="mx-auto mb-4 h-10 w-10 text-brand-500" />
            <h3 className="text-lg font-bold text-charcoal">Honeywell</h3>
            <p className="mt-2 text-sm text-gray-600 leading-relaxed">
              A global leader in building automation and fire safety. Their
              panels, sensors, and detection equipment form the backbone of our
              fire and intrusion systems.
            </p>
          </div>
          <div className="rounded-xl border border-gray-100 bg-white p-6 text-center">
            <Handshake className="mx-auto mb-4 h-10 w-10 text-brand-500" />
            <h3 className="text-lg font-bold text-charcoal">Alarm.com</h3>
            <p className="mt-2 text-sm text-gray-600 leading-relaxed">
              The pioneer in smart security solutions. Alarm.com powers our
              mobile alerts, video verification, and remote system management
              for both residential and commercial clients.
            </p>
          </div>
          <div className="rounded-xl border border-gray-100 bg-white p-6 text-center">
            <Users className="mx-auto mb-4 h-10 w-10 text-brand-500" />
            <h3 className="text-lg font-bold text-charcoal">
              Contractor Network
            </h3>
            <p className="mt-2 text-sm text-gray-600 leading-relaxed">
              For larger projects, we work with a vetted pool of skilled
              contractors who meet our quality standards. This allows us to
              scale without cutting corners on workmanship.
            </p>
          </div>
        </div>
      </Section>

      {/* Credentials */}
      <Section className="!bg-surface">
        <div className="text-center">
          <p className="section-label">Credentials</p>
          <h2 className="section-title mt-2">Licensed, Insured, Accountable</h2>
        </div>
        <div className="mx-auto mt-10 grid max-w-4xl gap-6 sm:grid-cols-3">
          <div className="flex flex-col items-center text-center">
            <Award className="mb-3 h-10 w-10 text-brand-500" />
            <h3 className="font-semibold text-charcoal">Licensed Technician</h3>
            <p className="mt-1 text-sm text-gray-600">
              Led by a Licensed Limited Energy Technician with 13+ years of
              field experience across Oregon &amp; Washington.
            </p>
          </div>
          <div className="flex flex-col items-center text-center">
            <Shield className="mb-3 h-10 w-10 text-brand-500" />
            <h3 className="font-semibold text-charcoal">Fully Insured</h3>
            <p className="mt-1 text-sm text-gray-600">
              General liability and workers&apos; compensation coverage on
              every job we perform.
            </p>
          </div>
          <div className="flex flex-col items-center text-center">
            <Handshake className="mb-3 h-10 w-10 text-brand-500" />
            <h3 className="font-semibold text-charcoal">13+ Years</h3>
            <p className="mt-1 text-sm text-gray-600">
              Over a decade of real-world experience across residential and
              commercial security.
            </p>
          </div>
        </div>
      </Section>

      {/* CTA */}
      <Section gradient>
        <div className="text-center">
          <h2 className="text-3xl font-bold md:text-4xl">
            Let Us Show You What We Can Do
          </h2>
          <p className="mx-auto mt-4 max-w-xl text-lg text-gray-300">
            Book a free property assessment. No sales pitch, no obligation.
            Just honest advice from licensed professionals who know security
            inside and out.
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
