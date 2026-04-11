"use client";

import { useState } from "react";
import Link from "next/link";
import { Menu, X } from "lucide-react";
import { Logo } from "./logo";

const navLinks = [
  { label: "Services", href: "/#services" },
  { label: "About", href: "/about" },
  { label: "Service Area", href: "/service-area" },
  { label: "Reviews", href: "/reviews" },
  { label: "Contact", href: "/contact" },
];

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
    <header className="sticky top-0 z-50 border-b border-gray-200/60 bg-white/80 backdrop-blur-md">
      <div className="mx-auto flex max-w-7xl items-center justify-between px-4 py-3 sm:px-6 lg:px-8">
        <Logo />

        {/* Desktop nav */}
        <nav className="hidden items-center gap-6 md:flex">
          {navLinks.map((link) => (
            <Link
              key={link.href}
              href={link.href}
              className="text-sm font-medium text-gray-600 transition-colors hover:text-brand-500"
            >
              {link.label}
            </Link>
          ))}
        </nav>

        {/* Desktop actions */}
        <div className="hidden items-center gap-3 md:flex">
          <Link
            href={accountLink.href}
            className="rounded-lg border border-gray-200 px-4 py-2 text-sm font-semibold text-charcoal transition-colors hover:bg-gray-50"
          >
            {accountLink.label}
          </Link>
          <Link href="/book" className="btn-primary text-sm">
            Book Now
          </Link>
        </div>

        {/* Mobile hamburger */}
        <button
          type="button"
          className="md:hidden"
          onClick={() => setMobileOpen(!mobileOpen)}
          aria-label={mobileOpen ? "Close menu" : "Open menu"}
        >
          {mobileOpen ? (
            <X className="h-6 w-6 text-charcoal" />
          ) : (
            <Menu className="h-6 w-6 text-charcoal" />
          )}
        </button>
      </div>

      {/* Mobile menu */}
      {mobileOpen && (
        <nav className="border-t border-gray-100 bg-white px-4 pb-6 pt-4 md:hidden">
          <div className="flex flex-col gap-4">
            {navLinks.map((link) => (
              <Link
                key={link.href}
                href={link.href}
                onClick={() => setMobileOpen(false)}
                className="text-sm font-medium text-gray-700 hover:text-brand-500"
              >
                {link.label}
              </Link>
            ))}
            <hr className="border-gray-100" />
            <Link
              href={accountLink.href}
              onClick={() => setMobileOpen(false)}
              className="rounded-lg border border-gray-200 px-4 py-2 text-center text-sm font-semibold text-charcoal"
            >
              {accountLink.label}
            </Link>
            <Link
              href="/book"
              onClick={() => setMobileOpen(false)}
              className="btn-primary text-center text-sm"
            >
              Book Now
            </Link>
          </div>
        </nav>
      )}
    </header>
  );
}
