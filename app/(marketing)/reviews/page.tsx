import type { Metadata } from "next";
import Link from "next/link";
import { ArrowRight, Star } from "lucide-react";
import { Section } from "@/components/ui/section";
import { TestimonialCard } from "@/components/ui/testimonial-card";

export const metadata: Metadata = {
  title: "Reviews",
  description:
    "See what homeowners and businesses across Pennsylvania say about Shielded Solutions. Read verified reviews of our security system installations.",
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
          <p className="section-label !text-brand-300">Reviews</p>
          <h1 className="mt-2 text-4xl font-extrabold tracking-tight sm:text-5xl">
            What Our Clients Say
          </h1>
          <p className="mx-auto mt-6 max-w-2xl text-lg text-gray-300">
            We let our work speak for itself. Here is what homeowners and
            business operators across Pennsylvania have to say about working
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
                className="h-8 w-8 fill-yellow-400 text-yellow-400"
              />
            ))}
          </div>
          <p className="mt-3 text-3xl font-bold text-charcoal">
            {overallRating} out of 5
          </p>
          <p className="mt-1 text-gray-600">
            Based on {reviews.length} customer reviews
          </p>
        </div>

        <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-2">
          {reviews.map((review) => (
            <TestimonialCard key={review.name} {...review} />
          ))}
        </div>
      </Section>

      {/* CTA */}
      <Section className="!bg-surface">
        <div className="text-center">
          <h2 className="section-title">
            Ready to Join Our Satisfied Clients?
          </h2>
          <p className="mx-auto mt-4 max-w-xl text-gray-600">
            Start with a free property assessment. No obligation, no pressure.
            Just a conversation about what your property needs.
          </p>
          <div className="mt-8 flex flex-col items-center justify-center gap-4 sm:flex-row">
            <Link
              href="/book"
              className="btn-primary gap-2 text-sm"
            >
              Book Free Assessment
              <ArrowRight className="h-4 w-4" />
            </Link>
            <Link
              href="/contact"
              className="btn-secondary gap-2 text-sm"
            >
              Contact Us
            </Link>
          </div>
        </div>
      </Section>
    </>
  );
}
