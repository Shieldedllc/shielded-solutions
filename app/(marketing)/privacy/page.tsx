import type { Metadata } from "next";
import { Section } from "@/components/ui/section";

export const metadata: Metadata = {
  title: "Privacy Policy",
  description:
    "How Shielded Solutions collects, uses, and protects your information.",
};

const updated = "June 2026";

export default function PrivacyPage() {
  return (
    <>
      <Section gradient>
        <div className="text-center">
          <p className="eyebrow mx-auto w-fit">Privacy</p>
          <h1 className="mt-2 text-4xl font-semibold tracking-[-0.02em] sm:text-5xl">
            Privacy Policy
          </h1>
          <p className="mx-auto mt-6 max-w-2xl text-lg text-ink-muted">
            Your security is our business, and that includes your information.
            Last updated {updated}.
          </p>
        </div>
      </Section>

      <Section>
        <div className="legal mx-auto max-w-3xl space-y-8 text-ink-muted">
          <div>
            <h2 className="text-xl font-bold text-ink">Information we collect</h2>
            <p className="mt-2 leading-relaxed">
              When you request a quote, book an assessment, or contact us, we
              collect the details you provide such as your name, phone number,
              email address, property address, and a description of the work you
              need. If you become a customer, we also keep records related to
              the systems we install, service, and monitor for you.
            </p>
          </div>
          <div>
            <h2 className="text-xl font-bold text-ink">How we use it</h2>
            <p className="mt-2 leading-relaxed">
              We use your information to respond to inquiries, schedule and
              perform work, provide monitoring and support, send service and
              billing communications, and improve our services. We do not sell
              your personal information.
            </p>
          </div>
          <div>
            <h2 className="text-xl font-bold text-ink">Sharing</h2>
            <p className="mt-2 leading-relaxed">
              We share information only as needed to deliver our services, for
              example with our monitoring partners, manufacturers whose
              equipment we install (such as Honeywell and Alarm.com), and
              service providers that help us run our business. We may disclose
              information when required by law or to protect safety.
            </p>
          </div>
          <div>
            <h2 className="text-xl font-bold text-ink">Data security</h2>
            <p className="mt-2 leading-relaxed">
              We take reasonable administrative, technical, and physical
              measures to protect your information. No method of transmission or
              storage is completely secure, so we cannot guarantee absolute
              security.
            </p>
          </div>
          <div>
            <h2 className="text-xl font-bold text-ink">Your choices</h2>
            <p className="mt-2 leading-relaxed">
              You may request access to, correction of, or deletion of your
              personal information, and you may opt out of marketing
              communications at any time. To make a request, contact us using
              the details below.
            </p>
          </div>
          <div>
            <h2 className="text-xl font-bold text-ink">Contact</h2>
            <p className="mt-2 leading-relaxed">
              Questions about this policy? Email{" "}
              <a className="text-patina underline hover:text-patina-hot" href="mailto:customerservice@shielded.solutions">
                customerservice@shielded.solutions
              </a>{" "}
              or call{" "}
              <a className="text-patina underline hover:text-patina-hot" href="tel:+17327377680">
                (732) 737-7680
              </a>
              .
            </p>
          </div>
        </div>
      </Section>
    </>
  );
}
