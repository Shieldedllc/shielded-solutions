"use client";

import { useRouter } from "next/navigation";
import { LogOut } from "lucide-react";
import { createClient } from "@/lib/supabase/client";

export function PortalSignOut() {
  const router = useRouter();
  const supabase = createClient();

  async function handleSignOut() {
    await supabase.auth.signOut();
    router.push("/login");
  }

  return (
    <button
      onClick={handleSignOut}
      className="inline-flex items-center gap-1.5 rounded-md border border-[var(--color-surface2)] px-3 py-1.5 text-sm font-medium text-ink-muted transition-colors hover:bg-[var(--color-surface2)] hover:text-patina"
    >
      <LogOut className="h-3.5 w-3.5" />
      Sign Out
    </button>
  );
}
