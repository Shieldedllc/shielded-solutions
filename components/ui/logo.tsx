import Link from "next/link";
import { ShieldCheck } from "lucide-react";

export function Logo({ className = "" }: { className?: string }) {
  return (
    <Link href="/" className={`flex items-center gap-2.5 ${className}`}>
      <span className="grid h-8 w-8 place-items-center rounded-lg border border-[rgba(127,178,168,0.4)] text-patina">
        <ShieldCheck className="h-[18px] w-[18px]" strokeWidth={1.75} />
      </span>
      <span className="text-[15px] font-semibold uppercase tracking-[0.16em] text-ink">
        Shielded <span className="text-patina">Solutions</span>
      </span>
    </Link>
  );
}
