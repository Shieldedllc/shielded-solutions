import Link from "next/link";
import Image from "next/image";

export function Logo({ className = "" }: { className?: string }) {
  return (
    <Link href="/" className={`flex items-center gap-2.5 ${className}`}>
      <Image
        src="/shielded-logo.png"
        alt="Shielded Solutions"
        width={31}
        height={38}
        priority
        className="h-9 w-auto"
      />
      <span className="text-[15px] font-semibold uppercase tracking-[0.16em] text-ink">
        Shielded <span className="text-patina">Solutions</span>
      </span>
    </Link>
  );
}
