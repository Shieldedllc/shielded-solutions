import Link from "next/link";
import { Phone, Mail, MapPin } from "lucide-react";
import { Logo } from "./logo";

const serviceLinks = [
  { label: "Fire Detection", href: "/services#fire" },
  { label: "Intrusion Alarms", href: "/services#intrusion" },
  { label: "Access Control", href: "/services#access" },
  { label: "Surveillance", href: "/services#surveillance" },
  { label: "Networking", href: "/services#networking" },
  { label: "Communication", href: "/services#communication" },
];

const companyLinks = [
  { label: "About", href: "/about" },
  { label: "Service Area", href: "/service-area" },
  { label: "Reviews", href: "/reviews" },
  { label: "Contact", href: "/contact" },
  { label: "Book Assessment", href: "/book" },
];

export function Footer() {
  return (
    <footer className="site-footer border-t border-[rgba(237,239,238,0.09)] bg-[var(--color-base)] text-ink-muted">
      <div className="mx-auto max-w-7xl px-4 py-16 sm:px-6 lg:px-8">
        <div className="grid gap-10 sm:grid-cols-2 lg:grid-cols-4">
          {/* Column 1: Logo + description */}
          <div>
            <Logo />
            <p className="mt-5 text-sm leading-relaxed text-ink-muted">
              Whole-property security for homes and businesses across Western
              Oregon and Southern Washington. Fire, intrusion, access control,
              surveillance, networking, and communication — designed, installed,
              and monitored by one licensed team.
            </p>
          </div>

          {/* Column 2: Services */}
          <div>
            <h3 className="mb-4 font-mono text-[11px] font-semibold uppercase tracking-[0.2em] text-patina">
              Services
            </h3>
            <ul className="space-y-2.5">
              {serviceLinks.map((link) => (
                <li key={link.href}>
                  <Link
                    href={link.href}
                    className="text-sm text-ink-muted transition-colors hover:text-ink"
                  >
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Column 3: Company */}
          <div>
            <h3 className="mb-4 font-mono text-[11px] font-semibold uppercase tracking-[0.2em] text-patina">
              Company
            </h3>
            <ul className="space-y-2.5">
              {companyLinks.map((link) => (
                <li key={link.href}>
                  <Link
                    href={link.href}
                    className="text-sm text-ink-muted transition-colors hover:text-ink"
                  >
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Column 4: Contact */}
          <div>
            <h3 className="mb-4 font-mono text-[11px] font-semibold uppercase tracking-[0.2em] text-patina">
              Contact
            </h3>
            <ul className="space-y-3 font-mono text-[13px]">
              <li className="flex items-center gap-2.5 text-ink-muted">
                <Phone className="h-4 w-4 shrink-0 text-patina" />
                <a href="tel:+18778775692" className="hover:text-ink">
                  (877) 877-5692
                </a>
              </li>
              <li className="flex items-center gap-2.5 text-ink-muted">
                <Mail className="h-4 w-4 shrink-0 text-patina" />
                <a
                  href="mailto:customerservice@shielded.solutions"
                  className="hover:text-ink"
                >
                  customerservice@shielded.solutions
                </a>
              </li>
              <li className="flex items-start gap-2.5 text-ink-muted">
                <MapPin className="mt-0.5 h-4 w-4 shrink-0 text-patina" />
                Western Oregon &amp; Southern Washington
              </li>
            </ul>
          </div>
        </div>

        {/* Bottom bar */}
        <div className="mt-14 flex flex-col items-center justify-between gap-4 border-t border-[rgba(237,239,238,0.09)] pt-8 sm:flex-row">
          <p className="text-xs text-ink-faint">
            &copy; {new Date().getFullYear()} Shielded Solutions LLC. All rights
            reserved.
          </p>
          <div className="flex gap-6">
            <Link href="/privacy" className="text-xs text-ink-faint hover:text-ink">
              Privacy Policy
            </Link>
            <Link href="/terms" className="text-xs text-ink-faint hover:text-ink">
              Terms of Service
            </Link>
          </div>
        </div>
      </div>
    </footer>
  );
}
