import Link from "next/link";
import { Logo } from "@/components/ui/logo";
import { createClient } from "@/lib/supabase/server";
import { LayoutDashboard, FileText, ScrollText, Settings } from "lucide-react";
import { PortalSignOut } from "./sign-out-button";

const navLinks = [
  { label: "Dashboard", href: "/portal", icon: LayoutDashboard },
  { label: "Invoices", href: "/portal/invoices", icon: FileText },
  { label: "Documents", href: "/portal/documents", icon: ScrollText },
  { label: "Settings", href: "/portal/settings", icon: Settings },
];

export const dynamic = "force-dynamic";

export const metadata = {
  title: "Customer Portal",
};

export default async function PortalLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  const supabase = await createClient();
  const {
    data: { user },
  } = await supabase.auth.getUser();

  const name = user?.user_metadata?.name || user?.email || "Customer";

  return (
    <div className="bcn min-h-screen bg-[var(--color-base)]">
      <header className="sticky top-0 z-40 border-b border-[var(--color-surface2)] bg-[var(--color-base)]">
        <div className="mx-auto flex max-w-7xl items-center justify-between px-4 py-3 sm:px-6 lg:px-8">
          <div className="flex items-center gap-8">
            <Logo />
            <nav className="hidden items-center gap-1 md:flex">
              {navLinks.map((link) => (
                <Link
                  key={link.href}
                  href={link.href}
                  className="inline-flex items-center gap-1.5 rounded-md px-3 py-2 text-sm font-medium text-ink-muted transition-colors hover:bg-[var(--color-surface2)] hover:text-patina"
                >
                  <link.icon className="h-4 w-4" />
                  {link.label}
                </Link>
              ))}
            </nav>
          </div>

          <div className="flex items-center gap-4">
            <span className="hidden text-sm text-ink-muted sm:block">
              {name}
            </span>
            <PortalSignOut />
          </div>
        </div>
      </header>

      <main className="mx-auto max-w-7xl px-4 py-8 sm:px-6 lg:px-8">
        {children}
      </main>
    </div>
  );
}
