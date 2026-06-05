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
          <p className="section-label !text-brand-300">Contact</p>
          <h1 className="mt-2 text-4xl font-extrabold tracking-tight sm:text-5xl">
            Get in Touch
          </h1>
          <p className="mx-auto mt-6 max-w-2xl text-lg text-gray-300">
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
            <h2 className="mb-6 text-2xl font-bold text-charcoal">
              Send Us a Message
            </h2>
            <ContactForm />
          </div>

          {/* Right: contact info */}
          <div>
            <h2 className="mb-6 text-2xl font-bold text-charcoal">
              Direct Contact
            </h2>
            <div className="space-y-6">
              <div className="flex items-start gap-4">
                <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-lg bg-brand-50">
                  <Phone className="h-5 w-5 text-brand-500" />
                </div>
                <div>
                  <p className="font-semibold text-charcoal">Phone</p>
                  <a
                    href="tel:+17327377680"
                    className="text-gray-600 hover:text-brand-500"
                  >
                    (732) 737-7680
                  </a>
                </div>
              </div>

              <div className="flex items-start gap-4">
                <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-lg bg-brand-50">
                  <Mail className="h-5 w-5 text-brand-500" />
                </div>
                <div>
                  <p className="font-semibold text-charcoal">Email</p>
                  <a
                    href="mailto:customerservice@shielded.solutions"
                    className="text-gray-600 hover:text-brand-500"
                  >
                    customerservice@shielded.solutions
                  </a>
                </div>
              </div>

              <div className="flex items-start gap-4">
                <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-lg bg-brand-50">
                  <Clock className="h-5 w-5 text-brand-500" />
                </div>
                <div>
                  <p className="font-semibold text-charcoal">Hours</p>
                  <p className="text-gray-600">Phone: Every day, 8am to 10pm</p>
                  <p className="text-gray-600">Scheduling: Monday&ndash;Friday, 8am to 5pm</p>
                  <p className="text-gray-600">Emergency availability on request</p>
                </div>
              </div>

              <div className="flex items-start gap-4">
                <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-lg bg-brand-50">
                  <MapPin className="h-5 w-5 text-brand-500" />
                </div>
                <div>
                  <p className="font-semibold text-charcoal">Service Area</p>
                  <p className="text-gray-600">
                    Western Oregon & Southern Washington
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </Section>

      {/* What to Expect */}
      <Section className="!bg-surface">
        <div className="mx-auto max-w-2xl text-center">
          <h2 className="section-title">What to Expect</h2>
          <div className="mt-6 space-y-4 text-gray-700 leading-relaxed">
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
