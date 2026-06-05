import { clsx } from "clsx";

interface SectionProps {
  children: React.ReactNode;
  className?: string;
  dark?: boolean;
  gradient?: boolean;
  id?: string;
}

export function Section({
  children,
  className,
  dark,
  gradient,
  id,
}: SectionProps) {
  return (
    <section
      id={id}
      className={clsx(
        "scroll-mt-20 px-4 py-16 sm:px-6 md:py-24 lg:px-8",
        dark && "bg-charcoal text-white",
        gradient && "bg-gradient-to-b from-charcoal to-brand-700 text-white",
        !dark && !gradient && "bg-white",
        className,
      )}
    >
      <div className="mx-auto max-w-7xl">{children}</div>
    </section>
  );
}
