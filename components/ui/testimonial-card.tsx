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
    <div className="rounded-xl border border-gray-100 bg-white p-6">
      <div className="mb-3 flex gap-0.5">
        {Array.from({ length: 5 }).map((_, i) => (
          <Star
            key={i}
            className={`h-5 w-5 ${
              i < rating
                ? "fill-yellow-400 text-yellow-400"
                : "fill-gray-200 text-gray-200"
            }`}
          />
        ))}
      </div>
      <p className="mb-4 text-gray-700 leading-relaxed">
        &ldquo;{quote}&rdquo;
      </p>
      <div>
        <p className="font-semibold text-charcoal">{name}</p>
        {company && <p className="text-sm text-gray-500">{company}</p>}
      </div>
    </div>
  );
}
