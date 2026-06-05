import { clsx } from "clsx";

interface SectionProps {
  children: React.ReactNode;
  className?: string;
  /** Hero treatment: adds an oxidized-copper radial glow over the base. */
  gradient?: boolean;
  /** Raised surface tone (for alternating bands). */
  surface?: boolean;
  /** @deprecated kept for API compatibility — all sections are dark now. */
  dark?: boolean;
  id?: string;
}

export function Section({
  children,
  className,
  gradient,
  surface,
  id,
}: SectionProps) {
  return (
    <section
      id={id}
      className={clsx(
        "relative scroll-mt-20 px-4 py-20 sm:px-6 md:py-28 lg:px-8",
        surface && "bg-[var(--color-surface1)]",
        className,
      )}
    >
      {gradient && (
        <div
          aria-hidden
          className="pointer-events-none absolute inset-0"
          style={{
            background:
              "radial-gradient(900px 520px at 78% 6%, rgba(127,178,168,0.10), transparent 60%), radial-gradient(700px 480px at 6% 92%, rgba(127,178,168,0.05), transparent 55%)",
          }}
        />
      )}
      <div className="relative mx-auto max-w-7xl">{children}</div>
    </section>
  );
}
