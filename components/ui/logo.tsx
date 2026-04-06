import Link from "next/link";
import { Shield } from "lucide-react";

export function Logo({ className = "" }: { className?: string }) {
  return (
    <Link href="/" className={`flex items-center gap-2 ${className}`}>
      <Shield className="h-8 w-8 text-brand-500" strokeWidth={2.5} />
      <span className="text-lg font-bold tracking-tight text-charcoal">
        SHIELDED <span className="text-brand-500">SOLUTIONS</span>
      </span>
    </Link>
  );
}
