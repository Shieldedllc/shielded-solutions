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
    name: "Karen Mitchell",
    company: "Mitchell & Associates Law Firm",
    quote:
      "After our old system failed during a break-in attempt, we called Shielded Solutions. They had a new intrusion and access control system installed within the week. We finally feel secure in our own building again.",
    rating: 5 as const,
  },
  {
    name: "Jim Reeder",
    company: "Homeowner, Allentown",
    quote:
      "We had been putting off a security system for years because the quotes from big-name companies always felt overpriced. David walked our property, gave us an honest assessment, and the system he recommended was half the cost we expected. Outstanding work.",
    rating: 5 as const,
  },
  {
    name: "Maria Santos",
    company: "Santos Family Restaurant",
    quote:
      "The camera system they installed gives us crystal clear footage and I can check every angle from my phone. We caught a dine-and-dash on video the first week. Already paid for itself.",
    rating: 5 as const,
  },
  {
    name: "Brian Kessler",
    company: "Kessler Warehousing & Logistics",
    quote:
      "We needed cameras, access control, and fire detection across a 60,000 square foot warehouse. Matt and David handled the entire project from network cabling to final programming. Zero downtime, zero surprises on the invoice.",
    rating: 5 as const,
  },
  {
    name: "Patricia Young",
    company: "Young Professional Plaza",
    quote:
      "Managing access for five different tenants used to be a nightmare of lost keys and copied fobs. Shielded Solutions set up a cloud-based system where I can manage every door from one dashboard. Tenants love it, and I save hours every month.",
    rating: 5 as const,
  },
  {
    name: "Derek Hoffman",
    company: "Hoffman Retail Group",
    quote:
      "We have had security vendors before who install and vanish. These guys actually pick up the phone. When we needed to add two cameras to cover a new stockroom, they were out the next day. That kind of responsiveness is rare.",
    rating: 4 as const,
  },
  {
    name: "Dr. Angela Rivera",
    company: "Lehigh Valley Family Medicine",
    quote:
      "HIPAA compliance means we take physical security as seriously as digital security. Shielded Solutions installed access-controlled doors to our records room and server closet. The audit trail alone gives us peace of mind during compliance reviews.",
    rating: 5 as const,
  },
  {
    name: "Marcus Webb",
    company: "Cedarbrook Apartment Complex",
    quote:
      "We upgraded 24 entry points across four buildings with key card access. Residents get mobile credentials on their phones, and we can revoke access for move-outs instantly. The install was well-organized and the residents barely noticed the work happening.",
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
