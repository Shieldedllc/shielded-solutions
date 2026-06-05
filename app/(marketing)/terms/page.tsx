import type { Metadata } from "next";
import { Section } from "@/components/ui/section";

export const metadata: Metadata = {
  title: "Terms of Service",
  description:
    "The terms that govern your use of the Shielded Solutions website and services.",
};

const updated = "June 2026";

export default function TermsPage() {
  return (
    <>
      <Section gradient>
        <div className="text-center">
          <p className="eyebrow mx-auto w-fit">Terms</p>
          <h1 className="mt-2 text-4xl font-semibold tracking-[-0.02em] sm:text-5xl">
            Terms of Service
          </h1>
          <p className="mx-auto mt-6 max-w-2xl text-lg text-ink-muted">
            The basics of working with us. Last updated {updated}.
          </p>
        </div>
      </Section>

      <Section>
        <div className="legal mx-auto max-w-3xl space-y-8 text-ink-muted">
          <div>
            <h2 className="text-xl font-bold text-ink">Using this website</h2>
            <p className="mt-2 leading-relaxed">
              This website is provided for general information about Shielded
              Solutions and our services. Content may change without notice and
              is not a guarantee of any particular outcome. By using the site
              you agree to these terms.
            </p>
          </div>
          <div>
            <h2 className="text-xl font-bold text-ink">Quotes and estimates</h2>
            <p className="mt-2 leading-relaxed">
              Pricing shown or discussed before an on-site assessment is an
              estimate. Final pricing is confirmed in a written proposal after
              we evaluate your property and requirements. Promotions are subject
              to availability and stated conditions.
            </p>
          </div>
          <div>
            <h2 className="text-xl font-bold text-ink">Services and agreements</h2>
            <p className="mt-2 leading-relaxed">
              Installation, service, and monitoring are governed by the specific
              written agreement you sign for that work. Where those agreements
              differ from this page, the signed agreement controls. Monitoring
              services may depend on third-party networks and central stations
              outside our direct control.
            </p>
          </div>
          <div>
            <h2 className="text-xl font-bold text-ink">Limitation of liability</h2>
            <p className="mt-2 leading-relaxed">
              No security system can prevent all losses. To the fullest extent
              permitted by law, Shielded Solutions is not liable for indirect or
              consequential damages, and our liability is limited as set out in
              your signed service agreement.
            </p>
          </div>
          <div>
            <h2 className="text-xl font-bold text-ink">Governing law</h2>
            <p className="mt-2 leading-relaxed">
              These terms are governed by the laws of the State of Oregon,
              without regard to conflict-of-law principles.
            </p>
          </div>
          <div>
            <h2 className="text-xl font-bold text-ink">Contact</h2>
            <p className="mt-2 leading-relaxed">
              Questions about these terms? Email{" "}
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
