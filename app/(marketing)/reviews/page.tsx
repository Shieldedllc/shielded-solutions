import type { Metadata } from "next";
import Link from "next/link";
import { ArrowUpRight, Star } from "lucide-react";
import { Section } from "@/components/ui/section";
import { TestimonialCard } from "@/components/ui/testimonial-card";

export const metadata: Metadata = {
  title: "Reviews",
  description:
    "See what homeowners and businesses across Western Oregon and Southern Washington say about Shielded Solutions. Read verified reviews of our security system installations.",
};

const reviews = [
  {
    name: "Laurie M.",
    quote:
      "Matthew is very knowledgeable and knows how to get the project done. He has worked with us to install security cameras, and computer networking. I would not hesitate to recommend him.",
    rating: 5 as const,
  },
  {
    name: "Sandy Compton",
    quote:
      "Project got done. Numerous calls for assistance with security issues. All handled quickly. Also I was helped with replacing old computer with a new laptop and printer. I am very pleased with the service I have gotten. They will be handling security issues here in a few months. I highly recommend them and have to my family and friends.",
    rating: 5 as const,
  },
  {
    name: "Dean Storm",
    quote:
      "The level of service we received far exceeded the cost, making it a true value investment for our company. We absolutely recommend Shielded LLC and Matthew's service due to his technical expertise, customer-first attitude, and reliability.",
    rating: 5 as const,
  },
  {
    name: "Carolyn Franklin",
    quote:
      "Matthew is friendly, listens well and helps us be kind to ourselves over our operator errors. We pay him even when not given a bill (our choice) because of all these personal and professional reasons.",
    rating: 5 as const,
  },
];

const overallRating = (
  reviews.reduce((sum, r) => sum + r.rating, 0) / reviews.length
).toFixed(1);

export default function ReviewsPage() {
  return (
    <>
      {/* Hero */}
      <Section gradient>
        <div className="text-center">
          <p className="eyebrow justify-center">Reviews</p>
          <h1 className="mt-3 text-[clamp(42px,6vw,76px)] font-semibold leading-[1.03] tracking-[-0.03em] text-ink">
            What Our Clients Say
          </h1>
          <p className="mx-auto mt-6 max-w-2xl text-lg leading-relaxed text-ink-muted">
            We let our work speak for itself. Here is what homeowners and
            business operators across Western Oregon and Southern Washington have to say about working
            with us.
          </p>
        </div>
      </Section>

      {/* Rating Summary */}
      <Section>
        <div className="mb-12 flex flex-col items-center text-center">
          <div className="flex gap-1">
            {Array.from({ length: 5 }).map((_, i) => (
              <Star
                key={i}
                className="h-8 w-8 fill-patina text-patina"
              />
            ))}
          </div>
          <p className="mt-4 font-mono text-3xl font-semibold tracking-[-0.01em] text-ink">
            {overallRating}{" "}
            <span className="text-ink-faint">out of 5</span>
          </p>
        </div>

        <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-2">
          {reviews.map((review) => (
            <TestimonialCard key={review.name} {...review} />
          ))}
        </div>
      </Section>

      {/* CTA */}
      <Section surface>
        <div className="text-center">
          <h2 className="text-[clamp(28px,3.5vw,42px)] font-semibold tracking-[-0.02em] text-ink">
            Ready to Join Our Satisfied Clients?
          </h2>
          <p className="mx-auto mt-4 max-w-xl text-ink-muted">
            Start with a free property assessment. No obligation, no pressure.
            Just a conversation about what your property needs.
          </p>
          <div className="mt-8 flex flex-col items-center justify-center gap-4 sm:flex-row">
            <Link href="/book" className="btn-patina text-[15px]">
              Book Free Assessment
              <ArrowUpRight className="h-[17px] w-[17px]" />
            </Link>
            <Link href="/contact" className="btn-ghost text-[15px]">
              Contact Us
            </Link>
          </div>
        </div>
      </Section>
    </>
  );
}
