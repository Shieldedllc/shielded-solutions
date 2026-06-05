import { Star } from "lucide-react";

interface TestimonialCardProps {
  rating: 1 | 2 | 3 | 4 | 5;
  quote: string;
  name: string;
  company?: string;
}

export function TestimonialCard({
  rating,
  quote,
  name,
  company,
}: TestimonialCardProps) {
  return (
    <figure className="bcn-card m-0 p-7">
      <div
        className="mb-4 flex gap-0.5"
        aria-label={`${rating} out of 5 stars`}
      >
        {Array.from({ length: 5 }).map((_, i) => (
          <Star
            key={i}
            aria-hidden
            className={`h-[15px] w-[15px] ${
              i < rating
                ? "fill-patina text-patina"
                : "fill-[rgba(237,239,238,0.12)] text-[rgba(237,239,238,0.12)]"
            }`}
          />
        ))}
      </div>
      <blockquote className="text-[15px] leading-relaxed text-ink">
        &ldquo;{quote}&rdquo;
      </blockquote>
      <figcaption className="mt-5 text-[13.5px] text-ink-muted">
        <span className="font-semibold text-ink">{name}</span>
        {company && <> · {company}</>}
      </figcaption>
    </figure>
  );
}
