"use client";

import { useState } from "react";
import Link from "next/link";
import { Menu, X, Phone, ArrowUpRight } from "lucide-react";
import { Logo } from "./logo";

const navLinks = [
  { label: "Services", href: "/services" },
  { label: "About", href: "/about" },
  { label: "Service Area", href: "/service-area" },
  { label: "Reviews", href: "/reviews" },
  { label: "Contact", href: "/contact" },
];

const PHONE = "(732) 737-7680";
const TEL = "tel:+17327377680";

type HeaderClientProps = {
  isSignedIn: boolean;
  isAdmin: boolean;
};

export function HeaderClient({ isSignedIn, isAdmin }: HeaderClientProps) {
  const [mobileOpen, setMobileOpen] = useState(false);

  const accountLink = isSignedIn
    ? isAdmin
      ? { href: "/admin", label: "Admin Dashboard" }
      : { href: "/portal", label: "My Portal" }
    : { href: "/login", label: "Sign In" };

  return (
    <header className="sticky top-0 z-50 border-b border-[rgba(237,239,238,0.09)] bg-[rgba(10,12,13,0.72)] backdrop-blur-xl">
      <div className="mx-auto flex max-w-7xl items-center justify-between px-4 py-3.5 sm:px-6 lg:px-8">
        <Logo />

        {/* Desktop nav */}
        <nav className="hidden items-center gap-8 md:flex">
          {navLinks.map((link) => (
            <Link
              key={link.href}
              href={link.href}
              className="text-[13.5px] text-ink-muted transition-colors hover:text-ink"
            >
              {link.label}
            </Link>
          ))}
        </nav>

        {/* Desktop actions */}
        <div className="hidden items-center gap-5 md:flex">
          <a
            href={TEL}
            className="flex items-center gap-2 font-mono text-[13.5px] text-ink transition-colors hover:text-patina-hot"
          >
            <Phone className="h-3.5 w-3.5 text-patina" /> {PHONE}
          </a>
          <Link
            href={accountLink.href}
            className="text-[13.5px] text-ink-muted transition-colors hover:text-ink"
          >
            {accountLink.label}
          </Link>
          <Link href="/book" className="btn-patina text-[13.5px]">
            Book Assessment <ArrowUpRight className="h-4 w-4" />
          </Link>
        </div>

        {/* Mobile hamburger */}
        <button
          type="button"
          className="text-ink md:hidden"
          onClick={() => setMobileOpen(!mobileOpen)}
          aria-label={mobileOpen ? "Close menu" : "Open menu"}
        >
          {mobileOpen ? <X className="h-6 w-6" /> : <Menu className="h-6 w-6" />}
        </button>
      </div>

      {/* Mobile menu */}
      {mobileOpen && (
        <nav className="border-t border-[rgba(237,239,238,0.09)] bg-[var(--color-base)] px-4 pb-6 pt-4 md:hidden">
          <div className="flex flex-col gap-4">
            {navLinks.map((link) => (
              <Link
                key={link.href}
                href={link.href}
                onClick={() => setMobileOpen(false)}
                className="text-sm text-ink-muted hover:text-ink"
              >
                {link.label}
              </Link>
            ))}
            <hr className="border-[rgba(237,239,238,0.09)]" />
            <a
              href={TEL}
              className="flex items-center gap-2 font-mono text-sm text-ink"
            >
              <Phone className="h-4 w-4 text-patina" /> {PHONE}
            </a>
            <Link
              href="/book"
              onClick={() => setMobileOpen(false)}
              className="btn-patina text-center text-sm"
            >
              Book Assessment
            </Link>
            <Link
              href={accountLink.href}
              onClick={() => setMobileOpen(false)}
              className="text-center text-xs text-ink-faint"
            >
              {accountLink.label}
            </Link>
          </div>
        </nav>
      )}
    </header>
  );
}
