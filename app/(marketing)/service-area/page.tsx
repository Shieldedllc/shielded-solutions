import type { Metadata } from "next";
import Link from "next/link";
import { ArrowRight, MapPin } from "lucide-react";
import { Section } from "@/components/ui/section";

export const metadata: Metadata = {
  title: "Service Area",
  description:
    "Shielded Solutions serves homes and businesses across Pennsylvania, including Philadelphia, the Lehigh Valley, Reading, Lancaster, and surrounding communities.",
};

const regions = [
  {
    name: "Southeastern Pennsylvania",
    cities: [
      "Philadelphia",
      "West Chester",
      "Media",
      "Norristown",
      "Doylestown",
      "King of Prussia",
      "Conshohocken",
      "Lansdale",
    ],
  },
  {
    name: "Lehigh Valley",
    cities: [
      "Allentown",
      "Bethlehem",
      "Easton",
      "Emmaus",
      "Nazareth",
      "Hellertown",
    ],
  },
  {
    name: "Berks & Lancaster Counties",
    cities: [
      "Reading",
      "Lancaster",
      "Ephrata",
      "Wyomissing",
      "Lititz",
      "Kutztown",
    ],
  },
  {
    name: "Greater Harrisburg",
    cities: [
      "Harrisburg",
      "Carlisle",
      "Mechanicsburg",
      "Hershey",
      "Camp Hill",
    ],
  },
  {
    name: "Poconos & Northeast PA",
    cities: [
      "Scranton",
      "Wilkes-Barre",
      "Stroudsburg",
      "Hazleton",
      "Jim Thorpe",
    ],
  },
];

export default function ServiceAreaPage() {
  return (
    <>
      {/* Hero */}
      <Section gradient>
        <div className="text-center">
          <p className="section-label !text-brand-300">Service Area</p>
          <h1 className="mt-2 text-4xl font-extrabold tracking-tight sm:text-5xl">
            Serving Pennsylvania Homes and Businesses
          </h1>
          <p className="mx-auto mt-6 max-w-2xl text-lg text-gray-300">
            Our team operates across a wide service radius throughout
            Pennsylvania. If you can find your city below, we can be there.
            If you do not see your area listed, reach out anyway. We may still
            be able to help.
          </p>
        </div>
      </Section>

      {/* Regions */}
      <Section>
        <div className="grid gap-8 sm:grid-cols-2 lg:grid-cols-3">
          {regions.map((region) => (
            <div
              key={region.name}
              className="rounded-xl border border-gray-100 bg-white p-6"
            >
              <div className="mb-4 flex items-center gap-2">
                <MapPin className="h-5 w-5 text-brand-500" />
                <h2 className="text-lg font-bold text-charcoal">
                  {region.name}
                </h2>
              </div>
              <ul className="space-y-1.5">
                {region.cities.map((city) => (
                  <li key={city} className="text-sm text-gray-600">
                    {city}
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>
      </Section>

      {/* Note */}
      <Section className="!bg-surface">
        <div className="mx-auto max-w-2xl text-center">
          <h2 className="section-title">Not Sure If We Cover Your Area?</h2>
          <p className="mt-4 text-gray-600 leading-relaxed">
            The list above covers our primary service regions, but we regularly
            take on projects outside these areas depending on scope and
            scheduling. Give us a call or send a message, and we will let you
            know what is possible.
          </p>
          <div className="mt-8 flex flex-col items-center justify-center gap-4 sm:flex-row">
            <Link
              href="/contact"
              className="btn-primary gap-2 text-sm"
            >
              Contact Us
              <ArrowRight className="h-4 w-4" />
            </Link>
            <Link
              href="/book"
              className="btn-secondary gap-2 text-sm"
            >
              Book Free Assessment
            </Link>
          </div>
        </div>
      </Section>
    </>
  );
}
