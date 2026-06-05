import type { Metadata } from "next";
import Link from "next/link";
import {
  Flame,
  ShieldAlert,
  Lock,
  Camera,
  Wifi,
  Radio,
  ArrowRight,
  Check,
  ChevronDown,
} from "lucide-react";
import { Section } from "@/components/ui/section";

export const metadata: Metadata = {
  title: "Services",
  description:
    "Fire alarm systems, intrusion detection, access control, video surveillance, networking, and communication systems. Designed, installed, and maintained by licensed professionals.",
};

const serviceDetails = [
  {
    id: "fire",
    icon: Flame,
    title: "Fire Alarm Systems",
    paragraphs: [
      "A fire alarm system is not just a code requirement. It is the difference between a minor incident and a catastrophic loss. Our fire detection systems are engineered to catch problems at the earliest possible stage, giving your people time to evacuate and your property a fighting chance.",
      "We work with Honeywell fire panels and components trusted by thousands of commercial buildings nationwide. Every system we install meets NFPA and local fire code standards, and we handle the permitting and inspection coordination so you do not have to.",
      "David Wachter brings over thirteen years of hands-on fire system experience to every project, from single-zone residential installs to multi-panel commercial facilities. Whether you need a new build or a retrofit of an aging system, we design around your building, not a one-size-fits-all template.",
    ],
    features: [
      "Addressable and conventional panel options",
      "Smoke, heat, and multi-criteria detection",
      "Automatic fire department notification",
      "Code compliance and inspection coordination",
      "24/7 central station monitoring available",
      "Scheduled testing and maintenance plans",
    ],
  },
  {
    id: "intrusion",
    icon: ShieldAlert,
    title: "Intrusion Detection",
    paragraphs: [
      "Break-ins do not happen on a schedule, and neither should your protection. Our intrusion detection systems monitor every entry point, every vulnerable zone, and every potential blind spot in your property, day and night.",
      "We partner with Alarm.com to deliver smart intrusion solutions that go far beyond a basic siren. You get real-time mobile alerts, video verification, and the ability to arm or disarm your system from anywhere. When a sensor trips, you will know about it before the intruder makes it through the door.",
      "Every installation starts with a thorough site assessment where we map out risk areas specific to your property. We do not sell you sensors you do not need, and we do not leave gaps that could cost you later.",
    ],
    features: [
      "Door, window, and motion sensors",
      "Glass-break and vibration detection",
      "Mobile app control via Alarm.com",
      "Video verification for faster police response",
      "Battery backup for power outage protection",
      "Silent and audible alarm options",
    ],
  },
  {
    id: "access",
    icon: Lock,
    title: "Access Control",
    paragraphs: [
      "Knowing who enters your building and when is not a luxury reserved for large corporations. Modern access control is affordable, scalable, and gives you a level of visibility that keys and deadbolts simply cannot match.",
      "Our systems let you grant and revoke access instantly, set schedules for different user groups, and maintain a detailed audit trail of every door event. Lost a key card? Deactivate it in seconds from your phone. Need to let a contractor in after hours? Send them a temporary credential without leaving your couch.",
      "We design access control systems that grow with you. Start with a single entry point and expand to dozens of doors across multiple locations, all managed from one platform. No rip-and-replace required.",
    ],
    features: [
      "Key card, fob, and mobile credential options",
      "Cloud-based management dashboard",
      "Scheduled access by user group",
      "Real-time door status and audit logs",
      "Integration with camera and alarm systems",
      "Multi-site management from a single platform",
    ],
  },
  {
    id: "surveillance",
    icon: Camera,
    title: "Video Surveillance",
    paragraphs: [
      "The best security camera system is one you can actually use. Too many businesses invest in cameras only to discover the footage is too grainy, the angles are wrong, or nobody can figure out how to pull a clip when it matters. We solve all three problems.",
      "We install high-definition IP camera systems with remote viewing built in. Check your cameras from your phone over lunch, review overnight footage from your laptop, or let your security team monitor a live feed from the office. Every system includes enough storage to keep weeks of recordings on hand.",
      "Camera placement is half the battle. Our technicians study sight lines, lighting conditions, and traffic patterns before mounting a single bracket. The result is fewer cameras doing more work, which saves you money and eliminates blind spots.",
    ],
    features: [
      "4K and HD resolution options",
      "Night vision and low-light performance",
      "Remote viewing via mobile and desktop",
      "Motion-triggered recording and alerts",
      "Weeks of on-site storage with cloud backup",
      "Weatherproof and vandal-resistant housings",
    ],
  },
  {
    id: "networking",
    icon: Wifi,
    title: "Network Infrastructure",
    paragraphs: [
      "Your security systems are only as reliable as the network they run on. IP cameras, cloud-based access control, and smart alarms all depend on a fast, stable, and secure network backbone. If your network drops, your protection drops with it.",
      "Matthew Fisher leads our networking practice with deep expertise in both wired and wireless infrastructure. We design networks that prioritize security traffic, isolate IoT devices from your business systems, and provide the bandwidth headroom you need today and five years from now.",
      "Whether you are building out a new facility or dealing with dead zones and slow connections in an existing one, we will audit your current infrastructure, identify the bottlenecks, and deliver a network that keeps everything connected and protected.",
    ],
    features: [
      "Structured cabling (Cat6/Cat6A) and fiber optic",
      "Managed switches with VLAN segmentation",
      "Enterprise-grade wireless access points",
      "Network security hardening and firewall setup",
      "Dedicated security device network isolation",
      "Bandwidth planning for current and future needs",
    ],
  },
  {
    id: "communication",
    icon: Radio,
    title: "Communication Systems",
    paragraphs: [
      "When an emergency happens, clear communication can save lives. Our communication systems make sure the right message reaches the right people instantly, whether that is a fire evacuation announcement, a lockdown alert, or a routine page to the warehouse floor.",
      "We install and configure intercom systems, overhead paging, emergency mass notification, and two-way radio infrastructure for facilities of all sizes. Every system is designed for clarity in noisy environments and reliability under stress.",
      "Communication systems also play a daily operational role. Hands-free intercoms at entry points, zone-based paging for retail and manufacturing, and integrated desk-to-door communication keep your team productive and your visitors informed.",
    ],
    features: [
      "IP and analog intercom systems",
      "Overhead paging with zone control",
      "Emergency mass notification integration",
      "Two-way radio infrastructure",
      "Door station and entry intercoms",
      "Integration with access control events",
    ],
  },
];

const faqs = [
  {
    question: "How long does a typical security system installation take?",
    answer:
      "Most residential installations are completed in one to two days. Commercial projects vary based on the size of the facility and the number of systems involved, but a typical small business install takes three to five days. We will give you a specific timeline during your free assessment.",
  },
  {
    question: "Do you offer 24/7 monitoring?",
    answer:
      "Yes. We partner with UL-listed central monitoring stations that watch your fire and intrusion systems around the clock. When an alarm triggers, the monitoring center verifies the event and dispatches the appropriate emergency services. You also receive instant mobile notifications through the Alarm.com app.",
  },
  {
    question: "Can I keep my existing equipment?",
    answer:
      "In many cases, yes. During your assessment, we will evaluate your current equipment and let you know what can be reused and what should be replaced. We never recommend replacing hardware that still has useful life in it.",
  },
  {
    question: "What areas do you serve?",
    answer:
      "We serve Western Oregon and Southern Washington, including the greater Portland metro area. If you are not sure whether you fall within our service area, give us a call and we will let you know.",
  },
  {
    question: "Are your technicians licensed?",
    answer:
      "Absolutely. Our lead technician David Wachter holds a Limited Energy Technician license with over thirteen years of field experience. All of our installers are trained, insured, and held to the highest professional standards.",
  },
  {
    question: "What does the free assessment include?",
    answer:
      "We walk your property, evaluate entry points and vulnerable areas, review any existing security equipment, discuss your concerns and goals, and deliver a written recommendation with transparent pricing. There is no obligation and no high-pressure sales pitch. Just straightforward advice from people who know security.",
  },
];

export default function ServicesPage() {
  return (
    <>
      {/* Hero */}
      <Section gradient>
        <div className="text-center">
          <div className="eyebrow justify-center">What We Do</div>
          <h1 className="mt-3 text-[clamp(38px,5.5vw,64px)] font-semibold leading-[1.05] tracking-[-0.03em] text-ink">
            Security Services Built Around Your Property
          </h1>
          <p className="mx-auto mt-6 max-w-2xl text-lg leading-relaxed text-ink-muted">
            Six specialized disciplines, backed by over a decade of field
            experience and partnerships with the industry&apos;s most trusted
            manufacturers. Every system we install is designed for your
            building, not pulled from a catalog.
          </p>
        </div>
      </Section>

      {/* Service detail sections */}
      {serviceDetails.map((service, i) => {
        const Icon = service.icon;
        const isAlt = i % 2 === 1;
        const photoNum = String(i + 1).padStart(2, "0");
        return (
          <Section key={service.id} id={service.id} surface={isAlt}>
            <div className="flex items-center gap-4">
              <div className="grid h-14 w-14 shrink-0 place-items-center rounded-xl bg-[rgba(127,178,168,0.12)]">
                <Icon className="h-7 w-7 text-patina" strokeWidth={1.5} />
              </div>
              <h2 className="text-[clamp(28px,3.5vw,42px)] font-semibold tracking-[-0.02em] text-ink">
                {service.title}
              </h2>
            </div>

            <div className="mt-10 grid gap-10 lg:grid-cols-5">
              <div className="space-y-4 lg:col-span-3">
                {service.paragraphs.map((p, j) => (
                  <p key={j} className="leading-relaxed text-ink-muted">
                    {p}
                  </p>
                ))}

                {/* Photo slot */}
                <div className="relative mt-4 aspect-[16/9] overflow-hidden rounded-2xl border border-[rgba(237,239,238,0.09)] bg-[linear-gradient(160deg,var(--color-surface2),var(--color-base))]">
                  <div className="absolute inset-0 grid place-items-center text-center text-ink-faint">
                    <div>
                      <Icon
                        className="mx-auto h-9 w-9 text-patina opacity-70"
                        strokeWidth={1.5}
                      />
                      <div className="mt-3 font-mono text-[11px] tracking-[0.1em]">
                        PHOTO: {service.title.toUpperCase()}
                      </div>
                    </div>
                  </div>
                  <div className="absolute inset-x-5 bottom-4 flex justify-between font-mono text-[11px] text-ink-muted">
                    <span>FIG. {photoNum}</span>
                    <span className="text-patina">● LIVE</span>
                  </div>
                </div>
              </div>

              <div className="lg:col-span-2">
                <div className="bcn-card p-7">
                  <h3 className="eyebrow">What&apos;s Included</h3>
                  <ul className="mt-5 space-y-3">
                    {service.features.map((feature) => (
                      <li
                        key={feature}
                        className="flex items-start gap-2.5 text-[14.5px] leading-snug text-ink"
                      >
                        <Check className="mt-0.5 h-[18px] w-[18px] shrink-0 text-patina" />
                        {feature}
                      </li>
                    ))}
                  </ul>
                  <Link href="/book" className="btn-patina mt-7 text-sm">
                    Get a Free Quote
                    <ArrowRight className="h-4 w-4" />
                  </Link>
                </div>
              </div>
            </div>
          </Section>
        );
      })}

      {/* FAQ */}
      <Section gradient>
        <div className="text-center">
          <div className="eyebrow justify-center">FAQ</div>
          <h2 className="mt-3 text-[clamp(28px,3.5vw,42px)] font-semibold tracking-[-0.02em] text-ink">
            Common Questions
          </h2>
        </div>
        <div className="mx-auto mt-12 max-w-3xl divide-y divide-[rgba(237,239,238,0.09)] border-y border-[rgba(237,239,238,0.09)]">
          {faqs.map((faq) => (
            <details key={faq.question} className="group py-6">
              <summary className="flex cursor-pointer list-none items-center justify-between gap-4 text-lg font-semibold text-ink transition-colors group-hover:text-patina-hot">
                {faq.question}
                <ChevronDown className="h-5 w-5 shrink-0 text-patina transition-transform group-open:rotate-180" />
              </summary>
              <p className="mt-4 leading-relaxed text-ink-muted">
                {faq.answer}
              </p>
            </details>
          ))}
        </div>
      </Section>

      {/* CTA */}
      <Section surface>
        <div className="text-center">
          <h2 className="text-[clamp(28px,3.5vw,42px)] font-semibold tracking-[-0.02em] text-ink">
            Not Sure Which Services You Need?
          </h2>
          <p className="mx-auto mt-4 max-w-xl leading-relaxed text-ink-muted">
            That is exactly what our free assessment is for. We will evaluate
            your property and recommend only the systems that make sense for
            your situation.
          </p>
          <Link href="/book" className="btn-patina mt-8 text-base">
            Schedule Your Free Assessment
            <ArrowRight className="h-4 w-4" />
          </Link>
        </div>
      </Section>
    </>
  );
}
