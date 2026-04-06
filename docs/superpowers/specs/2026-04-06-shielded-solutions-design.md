# Shielded Solutions Website Design Spec

## Overview

A complete web presence for Shielded Solutions, a physical security company specializing in fire alarm systems, intrusion detection, access control, video surveillance, network infrastructure, and communication systems. Founded by David Wachter (Licensed Limited Energy Technician, 13 years) and Matthew Fisher (Networking and Communications).

The build includes a marketing website for lead conversion, a customer portal for invoice and document management, an admin dashboard for business operations, and an inline document signing system with email notifications.

## Goals

- Convert website visitors into booked consultations
- Allow customers to view invoices, pay bills, and sign documents without creating an account
- Give the admin (David/Matthew) a simple dashboard to manage customers, send invoices, and generate agreements
- Keep monthly operating costs at $0 fixed (transaction fees only)
- Build as a portfolio piece under sean-iam GitHub, fully separable for client handoff

## Tech Stack

| Layer | Technology | Cost |
|-------|-----------|------|
| Framework | Next.js 15 (App Router) | Free |
| Database + Auth + Storage | Supabase (free tier) | $0/mo |
| Hosting | Vercel (free tier) | $0/mo |
| Payments + Invoicing | Stripe | 2.9% + $0.30/txn |
| Scheduling | Cal.com (free tier, embedded) | $0/mo |
| Email | Resend (3,000/mo free) | $0/mo |
| Styling | Tailwind CSS | Free |
| **Total fixed monthly** | | **$0/mo** |

## Architecture

Single Next.js 15 application with three route groups:

```
app/
  (marketing)/     # Public website, no auth required
    page.tsx       # Homepage
    services/
    about/
    service-area/
    reviews/
    contact/
    book/          # Cal.com embed
  (portal)/        # Customer portal, optional auth
    portal/
      page.tsx     # Dashboard
      invoices/
      documents/
      settings/
  (admin)/         # Admin dashboard, auth required (admin role)
    admin/
      page.tsx     # Overview
      customers/
      invoices/
      documents/
      templates/
  api/             # API routes
    webhooks/
      stripe/
    documents/
    invoices/
    email/
    auth/
```

Middleware handles auth gating per route group. Marketing routes pass through freely. Portal routes check for optional auth (token-based access works without login). Admin routes require authenticated admin role.

## Theme: Modern Shield

- **White base** with **electric blue** accents
- Primary: #2563eb (Electric Blue)
- Primary dark: #1d4ed8 (Deep Blue)
- Background: #ffffff (White)
- Surface: #f0f7ff (Ice Blue)
- Text: #0f172a (Charcoal)
- Text secondary: #64748b (Slate)
- Dark sections: linear-gradient(135deg, #0f172a, #1e3a5f)
- Card-based layouts with light shadows
- Clean, professional, trust-forward
- Logo: Repurposed from existing site (recreated if low quality)
- No "--" dashes in copy. Natural, human sentence structures.

## Database Schema

### customers
| Column | Type | Notes |
|--------|------|-------|
| id | uuid PK | |
| email | text unique | |
| name | text | |
| company | text nullable | |
| phone | text nullable | |
| address | text nullable | |
| stripe_customer_id | text nullable | Created when first invoice sent |
| auth_user_id | uuid nullable FK → auth.users | NULL until account created |
| created_at | timestamptz | |

### invoices
| Column | Type | Notes |
|--------|------|-------|
| id | uuid PK | |
| customer_id | uuid FK → customers | |
| stripe_invoice_id | text | |
| amount | integer | Cents |
| status | enum: draft, sent, paid, void | |
| description | text | |
| line_items | jsonb | |
| due_date | date | |
| paid_at | timestamptz nullable | |
| created_at | timestamptz | |

Synced from Stripe via webhooks. Admin creates invoices through the dashboard, which calls Stripe Invoicing API. Stripe sends the payment email and handles collection. Webhook updates local status.

### documents
| Column | Type | Notes |
|--------|------|-------|
| id | uuid PK | |
| customer_id | uuid FK → customers | |
| type | enum: msa, installation, monitoring | |
| title | text | |
| source | enum: template, upload | |
| content_html | text nullable | For template-generated docs |
| file_path | text nullable | Supabase Storage path for uploads |
| status | enum: draft, sent, viewed, signed | |
| access_token | text unique | Powers magic link access |
| sent_at | timestamptz nullable | |
| viewed_at | timestamptz nullable | |
| signed_at | timestamptz nullable | |
| created_at | timestamptz | |

### signatures
| Column | Type | Notes |
|--------|------|-------|
| id | uuid PK | |
| document_id | uuid FK → documents | |
| signer_name | text | |
| signer_email | text | |
| signature_data | text | Base64 canvas image |
| ip_address | text | Forensic proof |
| user_agent | text | Forensic proof |
| signed_at | timestamptz | |

### document_templates
| Column | Type | Notes |
|--------|------|-------|
| id | uuid PK | |
| type | enum: msa, installation, monitoring | |
| name | text | |
| content_html | text | With {{placeholders}} |
| version | integer | |
| created_at | timestamptz | |
| updated_at | timestamptz | |

Placeholders: {{customer_name}}, {{customer_email}}, {{customer_address}}, {{customer_company}}, {{customer_phone}}, {{system_type}}, {{monthly_rate}}, {{installation_date}}, {{equipment_list}}, {{warranty_period}}

## Feature: Marketing Website

### Pages

**Homepage:**
- Dark gradient hero with value proposition and dual CTA (Book Assessment / View Services)
- Trust bar: Honeywell, Alarm.com, 13+ years, Licensed & Insured
- 6 service category cards with icons and descriptions
- Social proof / testimonials snippet
- Bottom CTA with gradient background

**Services (/services):**
- Individual sections for each service: Fire, Intrusion, Access Control, Surveillance, Networking, Communication
- Each with description, key features, and CTA
- Written as benefit-focused copy, not technical specs

**About (/about):**
- Company story
- David Wachter bio (Licensed Limited Energy Technician, 13 years, Intrusion/Fire/Access specialization)
- Matthew Fisher bio (Networking and Communications)
- Partners section: Honeywell, Alarm.com, contractor pool
- Credentials and licensing

**Service Area (/service-area):**
- Coverage area description
- List of cities/regions served

**Reviews (/reviews):**
- Customer testimonials with ratings
- Structured for future Google reviews integration

**Contact (/contact):**
- Contact form (sends via Resend to admin email)
- Phone and email direct links
- Business hours

**Book (/book):**
- Cal.com embed for scheduling free assessments
- Brief context text above the embed

### SEO
- Semantic HTML with proper heading hierarchy
- Meta descriptions per page
- Open Graph tags
- Structured data (LocalBusiness schema)

## Feature: Customer Portal

### Access Model
Two access paths:

1. **Token-based (no account):** Customer receives email with unique link containing access_token. Link goes to `/portal/documents/[token]` or `/portal/invoices/[token]`. No login required. Each token maps to a specific document or invoice.

2. **Authenticated (optional):** After using a token link, customer sees a banner offering account creation. Clicking sends a magic link to their email. Once authenticated, `auth_user_id` is set on their customer record and they get full portal access at `/portal`.

### Portal Pages (authenticated)
- **Dashboard:** Overview of recent invoices and pending documents
- **Invoices:** List of all invoices with status, amounts, due dates. Pay button links to Stripe hosted invoice page.
- **Documents:** List of all documents with status. View and sign pending documents.
- **Settings:** Update name, email, phone

## Feature: Admin Dashboard

Protected by Supabase Auth with admin role check in middleware.

### Pages
- **Overview:** Revenue summary, recent activity, pending signatures, outstanding invoices
- **Customers:** CRUD customer records. View customer history (invoices, documents).
- **Invoices:** Create new invoice (line items, amount, due date). Sends via Stripe Invoicing API. Track payment status. Void invoices.
- **Documents:** Generate from template or upload PDF. Select customer, fill/review, send for signing. Track signing status. View signed documents with signature proof.
- **Templates:** Edit the three document templates (MSA, Installation, Monitoring). Preview with sample data.

## Feature: Document Signing

### Template-Generated Flow
1. Admin selects template type and customer
2. System auto-fills {{placeholders}} from customer record
3. Admin reviews, edits if needed, clicks Send
4. System creates document record with unique access_token
5. Resend delivers email with signing link
6. Customer opens link, reads document, draws signature on canvas
7. System captures signature_data (base64), ip_address, user_agent, timestamp
8. Document status updates to "signed"
9. Admin receives notification email
10. Signed document with signature is available in both admin and portal views

### Uploaded PDF Flow
1. Admin uploads PDF and assigns to customer
2. PDF stored in Supabase Storage
3. Same email/signing flow as above
4. Customer views PDF in browser (embedded viewer), signs below it
5. Same signature capture and audit trail

### Signature Component
- HTML5 Canvas-based signature pad
- Draw with mouse or touch
- Clear and redo functionality
- Captures as base64 PNG
- Consent checkbox: "I agree that this electronic signature is legally binding"
- IP address captured server-side from request headers
- User agent captured client-side

## Feature: Invoicing

### Flow
1. Admin creates invoice in dashboard: selects customer, adds line items, sets due date
2. API route calls Stripe Invoicing API to create invoice
3. Stripe sends payment email to customer with hosted payment page
4. Local invoice record created with stripe_invoice_id
5. Customer pays via Stripe hosted page (no custom payment UI needed)
6. Stripe webhook fires on payment, updates local invoice status to "paid"
7. Admin also sends a notification via Resend with a direct link to the portal invoice view

### Stripe Integration
- Create Stripe customer on first invoice
- Use Stripe Invoicing API (not custom checkout)
- Webhook endpoint at /api/webhooks/stripe for invoice.paid, invoice.sent, invoice.voided events
- Store stripe_customer_id and stripe_invoice_id for sync

## Feature: Email (Resend)

### Templates
- **Invoice sent:** "You have a new invoice from Shielded Solutions" with amount, due date, and pay link
- **Document signing request:** "Please review and sign your [document type]" with signing link
- **Document signed confirmation:** Sent to admin when customer signs
- **Contact form submission:** Forwards form data to admin email
- **Account welcome:** Sent when customer creates portal account

### Configuration
- From address: noreply@shielded.solutions (requires DNS verification)
- Reply-to: admin's actual email address
- Branded HTML templates matching the Modern Shield theme

## Feature: Scheduling

Cal.com free tier embedded on /book page via iframe. One event type: "Free Security Assessment" (30 min). Connected to David's calendar via iCal sync.

No custom scheduling code. Cal.com handles availability, booking, confirmations, and reminders.

## Deliverables

1. **Complete Next.js application** with all features described above
2. **Supabase migrations** ready to run on a fresh project
3. **GitHub repository** at sean-iam/shielded-solutions
4. **Client handoff document** covering:
   - How to create and configure Supabase project
   - How to connect Stripe account
   - How to set up Resend with their domain
   - How to deploy on Vercel
   - How to update Cal.com booking link
   - How to manage document templates
   - How to update website content
   - DNS configuration for shielded.solutions
   - Written in plain language for a non-technical person

## Out of Scope

- In-person POS integration (client uses Clover separately)
- Product catalog / e-commerce store
- Internal job scheduling / dispatch
- SMS notifications
- Multi-tenant / multi-business support
- Automated document generation triggers (all manual for now)
