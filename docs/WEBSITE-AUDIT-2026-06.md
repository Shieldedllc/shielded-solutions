# Shielded Solutions — Website Deep Dive & Competitive Audit
_June 2026. Goal: make the site best-in-class for a PNW security/low-voltage integrator._

## Verdict
Strong design-system and copy foundation, but the site currently reads as a polished **template**, not a credible local business. Two problem classes: (1) credibility-killing **defects still in the code** (mostly small fixes), and (2) **strategic gaps** vs. top-tier competitors. The good news: the **local bar is low** — profiled regional competitors mostly fail to display license numbers and have thin review presence — so a handful of moves put Shielded ahead of every regional rival.

---

## P0 — Critical defects to fix now (small effort, high trust cost)
1. **"PA Licensed" badge still on the About page** (`about/page.tsx:174`) — residual from the original build. Replace with real OR CCB / WA L&I (EL06) / Limited Energy creds + actual license numbers.
2. **Domain chaos.** Real domain is `shielded.solutions`, but JSON-LD `url` uses `www.shieldedsolutions.com` (`page.tsx:96`) and all transactional email "from"/admin addresses use `@shieldedsolutions.com` (`api/contact`, `api/invoices/send`, `api/documents/send`). Standardize everything to `shielded.solutions` (and verify that domain in Resend so email actually sends).
3. **Footer links to `/privacy` and `/terms` 404 on every page** — those pages don't exist. Create them.
4. **Three conflicting business-hours sets** (homepage JSON-LD vs contact page vs service-area page). Reconcile to his real hours (phone Sun–Sat 8a–10p; scheduling M–F 8a–5p).
5. **Phone (732) is a New Jersey area code** on an OR/WA business. Sean chose it deliberately, but out-of-state numbers hurt local trust and map-pack ranking — recommend a local 503/971/360 number (or Google Voice) forwarding to it.
6. **`force-dynamic` on the marketing layout** (`(marketing)/layout.tsx:4`) forces every public page to render dynamically — worse TTFB/CWV. Isolate the Supabase auth check out of the shared header so pages can be static.

## P1 — High-impact quick wins (proven to convert, low effort)
- **Tappable phone in the header + sticky mobile "Call / Get Quote" bar.** Currently no phone in the header at all — this is the single highest-leverage local-conversion element.
- **Display the full credential stack:** license numbers, "Licensed, Bonded & Insured," Honeywell/Alarm.com **Authorized Dealer** logo badges, UL-listed monitoring, NICET. Most regional competitors show at most one CCB number — this alone out-signals them.
- **Real photography** (founders, trucks, installs) — every visual is currently a line icon.
- **Verifiable Google reviews** on-site + link to a real Google Business Profile; fix the "Shielded LLC" name mismatch in testimonials; add `AggregateRating`/`Review` schema.
- **Outcome-worded CTAs**, one primary per page ("Get My Free Security Assessment," not "Submit").
- **Speed-to-lead automation** (instant auto-text/call on form+call submission) — per CRO research the single highest-ROI operational change; ~78% of buyers pick the first responder.
- **Risk-reversal in the hero:** "No long-term contracts," satisfaction guarantee, workmanship warranty.

## P2 — Strategic builds to reach top-tier
- **Local-SEO architecture:** service × city landing pages (Portland, Beaverton, Hillsboro, Gresham, Vancouver WA, Salem) — copy regional leader **Point Monitor**, who wins local search on exactly this. Complete `LocalBusiness` + `Service` + `FAQPage` schema with address/geo/sameAs.
- **Set up & optimize Google Business Profile** as a service-area business — the #1 local asset. Target 4.8★ and 5–10 fresh reviews/month (velocity > total).
- **Residential vs Commercial split paths**; break each of the 6 services into its own indexable page.
- **Pricing anchors** ("starting at $X/mo monitoring") + packages + financing (Affirm); a dedicated **24/7 monitoring** page (recurring-revenue story).
- **Multi-step quote form** (qualify: home/business → service → ZIP) + instant scheduling (Cal already wired) + after-hours callback/AI chat.
- **Proof of work:** project gallery (photos/before-after), 2–3 quantified **commercial** case studies (higher margin), short team/how-it-works video.
- **Commercial credibility hook:** verticals served, "we handle permits & AHJ inspections," NICET; lean into the **networking/IT differentiator** (most alarm shops lack it).
- **Measurement:** GA4 + call tracking (DNI), track GBP calls separately, import call conversions to Ads.

---

## Competitive positioning (key takeaways)
- **Realistic path to "ahead of every regional competitor":** full **OR (CCB + Limited Energy/LEA-A) + WA (EL06 + contractor reg + bond)** license stack + NICET + reviews + the full-stack-integrator angle (6 disciplines + IT/networking). No profiled regional competitor shows the full bi-state stack.
- **Regional leader to emulate:** Point Monitor (service×city pages, deep reviews, vertical case studies). Direct overlap competitor: Smart Security (Hillsboro) — shows CCB# but has no reviews/partners/tenure (beatable).
- **National players** (ADT, Vivint, Brinks) gate system pricing but anchor "starting at $/mo," financing, guarantees, and lead with **24/7 human monitoring**. DIY players (SimpliSafe, Cove, Ring) win on transparent tiered pricing and a **60-second qualifying quiz** → price.
- **Modern B2B** (Verkada, Rhombus) win on **outcome-based case studies** ("$250K saved," "80% fewer outages"), compliance badges, and self-serve demos — the model for Shielded's commercial page.

## Sources
National benchmark: adt.com, vivint.com, simplisafe.com, brinkshome.com, covesmart.com, frontpointsecurity.com, ring.com, verkada.com, rhombus.com, alarm.com partner program.
Regional: pointmonitor.com, innovanw.com, smartsecuritypdx.com, integratedsolutionsnw.com, lowvoltagenw.com.
Local SEO / reviews: Local Falcon, BrightLocal, Google Search Central (LocalBusiness schema). Licensing: OR BCD (ORS 479.915), WA L&I (WAC 296-46B-920), NICET. CRO: HBR/MIT lead-response, Kixie, Cube Creative, BeKindLocal.
