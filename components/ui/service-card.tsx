import Link from "next/link";
import type { LucideIcon } from "lucide-react";

interface ServiceCardProps {
  icon: LucideIcon;
  title: string;
  description: string;
  href: string;
}

export function ServiceCard({
  icon: Icon,
  title,
  description,
  href,
}: ServiceCardProps) {
  return (
    <Link
      href={href}
      className="group block rounded-xl border border-gray-100 bg-white p-6 transition-shadow hover:shadow-lg"
    >
      <div className="mb-4 flex h-12 w-12 items-center justify-center rounded-full bg-brand-50">
        <Icon className="h-6 w-6 text-brand-500" />
      </div>
      <h3 className="mb-2 text-lg font-semibold text-charcoal">{title}</h3>
      <p className="text-sm leading-relaxed text-gray-600">{description}</p>
    </Link>
  );
}
