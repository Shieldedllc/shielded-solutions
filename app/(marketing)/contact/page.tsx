import type { Metadata } from "next";
import { Phone, Mail, MapPin, Clock } from "lucide-react";
import { Section } from "@/components/ui/section";
import { ContactForm } from "@/components/ui/contact-form";

export const metadata: Metadata = {
  title: "Contact",
  description:
    "Get in touch with Shielded Solutions for a free security assessment. Call, email, or fill out our contact form and we will respond within one business day.",
};

export default function ContactPage() {
  return (
    <>
      {/* Hero */}
      <Section gradient>
        <div className="text-center">
          <p className="eyebrow justify-center">Contact</p>
          <h1 className="mt-2 text-[clamp(42px,6vw,76px)] font-semibold leading-[1.03] tracking-[-0.03em] text-ink">
            Get in Touch
          </h1>
          <p className="mx-auto mt-6 max-w-2xl text-lg leading-relaxed text-ink-muted">
            Have a question or ready to discuss your security needs? Reach out
            using the form below or contact us directly. We respond to every
            inquiry within one business day.
          </p>
        </div>
      </Section>

      {/* Two-column: form + info */}
      <Section>
        <div className="grid gap-12 lg:grid-cols-2">
          {/* Left: form */}
          <div>
            <h2 className="mb-6 text-2xl font-semibold tracking-[-0.02em] text-ink">
              Send Us a Message
            </h2>
            <ContactForm />
          </div>

          {/* Right: contact info */}
          <div>
            <h2 className="mb-6 text-2xl font-semibold tracking-[-0.02em] text-ink">
              Direct Contact
            </h2>
            <div className="space-y-6">
              <div className="flex items-start gap-4">
                <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-lg bg-[rgba(127,178,168,0.12)]">
                  <Phone className="h-5 w-5 text-patina" />
                </div>
                <div>
                  <p className="font-semibold text-ink">Phone</p>
                  <a
                    href="tel:+17327377680"
                    className="font-mono text-ink transition-colors hover:text-patina-hot"
                  >
                    (732) 737-7680
                  </a>
                </div>
              </div>

              <div className="flex items-start gap-4">
                <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-lg bg-[rgba(127,178,168,0.12)]">
                  <Mail className="h-5 w-5 text-patina" />
                </div>
                <div>
                  <p className="font-semibold text-ink">Email</p>
                  <a
                    href="mailto:customerservice@shielded.solutions"
                    className="font-mono text-ink transition-colors hover:text-patina-hot"
                  >
                    customerservice@shielded.solutions
                  </a>
                </div>
              </div>

              <div className="flex items-start gap-4">
                <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-lg bg-[rgba(127,178,168,0.12)]">
                  <Clock className="h-5 w-5 text-patina" />
                </div>
                <div>
                  <p className="font-semibold text-ink">Hours</p>
                  <p className="text-ink-muted">Phone: Every day, 8am to 10pm</p>
                  <p className="text-ink-muted">Scheduling: Monday&ndash;Friday, 8am to 5pm</p>
                  <p className="text-ink-muted">Emergency availability on request</p>
                </div>
              </div>

              <div className="flex items-start gap-4">
                <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-lg bg-[rgba(127,178,168,0.12)]">
                  <MapPin className="h-5 w-5 text-patina" />
                </div>
                <div>
                  <p className="font-semibold text-ink">Service Area</p>
                  <p className="text-ink-muted">
                    Western Oregon & Southern Washington
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </Section>

      {/* What to Expect */}
      <Section surface>
        <div className="mx-auto max-w-2xl text-center">
          <h2 className="text-[clamp(28px,3.5vw,42px)] font-semibold tracking-[-0.02em] text-ink">
            What to Expect
          </h2>
          <div className="mt-6 space-y-4 leading-relaxed text-ink-muted">
            <p>
              After you submit your message, a member of our team will review
              it and respond within one business day. If your request is
              urgent, give us a call directly and we will do our best to help
              you right away.
            </p>
            <p>
              For new security projects, we typically schedule a free on-site
              assessment as a first step. This lets us see your property in
              person, understand your concerns, and put together a
              recommendation tailored to your situation.
            </p>
          </div>
        </div>
      </Section>
    </>
  );
}
