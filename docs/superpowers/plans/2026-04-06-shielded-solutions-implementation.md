# Shielded Solutions Implementation Plan

> **For agentic workers:** REQUIRED SUB-SKILL: Use superpowers:subagent-driven-development (recommended) or superpowers:executing-plans to implement this plan task-by-task. Steps use checkbox (`- [ ]`) syntax for tracking.

**Goal:** Build a complete web presence for Shielded Solutions with marketing site, customer portal, admin dashboard, document signing, Stripe invoicing, and email notifications.

**Architecture:** Single Next.js 15 app with three route groups: (marketing) for public pages, (portal) for customer access, (admin) for business operations. Supabase for auth/database/storage, Stripe for invoicing/payments, Resend for email, Cal.com for scheduling.

**Tech Stack:** Next.js 15 (App Router), TypeScript, Tailwind CSS, Supabase (Auth + Postgres + Storage), Stripe Invoicing API, Resend, Cal.com (embedded)

---

## Task 1: Project Scaffolding

**Files:**
- Create: `package.json`, `tsconfig.json`, `tailwind.config.ts`, `postcss.config.js`, `next.config.ts`
- Create: `.env.local.example`
- Create: `.gitignore`
- Create: `app/layout.tsx`
- Create: `app/globals.css`
- Create: `lib/supabase/client.ts`
- Create: `lib/supabase/server.ts`
- Create: `lib/stripe.ts`
- Create: `lib/resend.ts`
- Create: `lib/utils.ts`
- Create: `types/database.ts`

- [ ] **Step 1: Initialize Next.js project**

```bash
cd /Users/seanbrandom/shielded-solutions
npx create-next-app@latest . --typescript --tailwind --eslint --app --src-dir=false --import-alias="@/*" --use-npm --yes
```

- [ ] **Step 2: Install dependencies**

```bash
npm install @supabase/supabase-js @supabase/ssr stripe resend @stripe/stripe-js lucide-react clsx
npm install -D supabase @types/node
```

- [ ] **Step 3: Create .env.local.example**

```env
# Supabase
NEXT_PUBLIC_SUPABASE_URL=your-supabase-url
NEXT_PUBLIC_SUPABASE_ANON_KEY=your-anon-key
SUPABASE_SERVICE_ROLE_KEY=your-service-role-key

# Stripe
STRIPE_SECRET_KEY=sk_test_xxx
NEXT_PUBLIC_STRIPE_PUBLISHABLE_KEY=pk_test_xxx
STRIPE_WEBHOOK_SECRET=whsec_xxx

# Resend
RESEND_API_KEY=re_xxx
RESEND_FROM_EMAIL=noreply@shielded.solutions

# Admin
ADMIN_EMAIL=admin@shielded.solutions

# Cal.com
NEXT_PUBLIC_CALCOM_LINK=https://cal.com/shielded-solutions/assessment
```

- [ ] **Step 4: Create Tailwind config with Modern Shield theme**

File: `tailwind.config.ts`

```typescript
import type { Config } from "tailwindcss";

const config: Config = {
  content: [
    "./app/**/*.{js,ts,jsx,tsx,mdx}",
    "./components/**/*.{js,ts,jsx,tsx,mdx}",
    "./lib/**/*.{js,ts,jsx,tsx,mdx}",
  ],
  theme: {
    extend: {
      colors: {
        brand: {
          50: "#f0f7ff",
          100: "#e0efff",
          200: "#b9dcff",
          300: "#7cc2ff",
          400: "#36a5ff",
          500: "#2563eb",
          600: "#1d4ed8",
          700: "#1e3a8a",
          800: "#1e3a5f",
          900: "#0f172a",
        },
        surface: "#f0f7ff",
        charcoal: "#0f172a",
      },
      fontFamily: {
        sans: ["Inter", "system-ui", "sans-serif"],
      },
    },
  },
  plugins: [],
};
export default config;
```

- [ ] **Step 5: Create globals.css**

File: `app/globals.css`

```css
@tailwind base;
@tailwind components;
@tailwind utilities;

@import url('https://fonts.googleapis.com/css2?family=Inter:wght@400;500;600;700;800&display=swap');

@layer base {
  body {
    @apply antialiased text-charcoal;
  }
}

@layer components {
  .btn-primary {
    @apply inline-flex items-center justify-center px-6 py-3 bg-brand-500 text-white font-semibold rounded-lg hover:bg-brand-600 transition-colors duration-200;
  }
  .btn-secondary {
    @apply inline-flex items-center justify-center px-6 py-3 border border-gray-200 text-charcoal font-semibold rounded-lg hover:bg-gray-50 transition-colors duration-200;
  }
  .btn-white {
    @apply inline-flex items-center justify-center px-6 py-3 bg-white text-brand-800 font-semibold rounded-lg hover:bg-gray-100 transition-colors duration-200;
  }
  .card {
    @apply bg-white rounded-xl border border-gray-100 shadow-sm hover:shadow-md transition-shadow duration-200;
  }
  .section-label {
    @apply text-sm font-semibold text-brand-500 uppercase tracking-wider;
  }
  .section-title {
    @apply text-3xl md:text-4xl font-bold text-charcoal;
  }
}
```

- [ ] **Step 6: Create root layout**

File: `app/layout.tsx`

```tsx
import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: {
    default: "Shielded Solutions | Security Systems & Installation",
    template: "%s | Shielded Solutions",
  },
  description:
    "Licensed security professionals providing fire alarm, intrusion detection, access control, surveillance, networking, and communication systems for homes and businesses.",
  openGraph: {
    type: "website",
    locale: "en_US",
    siteName: "Shielded Solutions",
  },
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en">
      <body className="min-h-screen bg-white">{children}</body>
    </html>
  );
}
```

- [ ] **Step 7: Create Supabase client helpers**

File: `lib/supabase/client.ts`

```typescript
import { createBrowserClient } from "@supabase/ssr";

export function createClient() {
  return createBrowserClient(
    process.env.NEXT_PUBLIC_SUPABASE_URL!,
    process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY!
  );
}
```

File: `lib/supabase/server.ts`

```typescript
import { createServerClient } from "@supabase/ssr";
import { cookies } from "next/headers";

export async function createClient() {
  const cookieStore = await cookies();

  return createServerClient(
    process.env.NEXT_PUBLIC_SUPABASE_URL!,
    process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY!,
    {
      cookies: {
        getAll() {
          return cookieStore.getAll();
        },
        setAll(cookiesToSet) {
          try {
            cookiesToSet.forEach(({ name, value, options }) =>
              cookieStore.set(name, value, options)
            );
          } catch {
            // Server component, can't set cookies
          }
        },
      },
    }
  );
}

export async function createServiceClient() {
  const { createClient } = await import("@supabase/supabase-js");
  return createClient(
    process.env.NEXT_PUBLIC_SUPABASE_URL!,
    process.env.SUPABASE_SERVICE_ROLE_KEY!
  );
}
```

- [ ] **Step 8: Create Stripe and Resend helpers**

File: `lib/stripe.ts`

```typescript
import Stripe from "stripe";

export const stripe = new Stripe(process.env.STRIPE_SECRET_KEY!, {
  apiVersion: "2024-12-18.acacia",
  typescript: true,
});
```

File: `lib/resend.ts`

```typescript
import { Resend } from "resend";

export const resend = new Resend(process.env.RESEND_API_KEY);
```

File: `lib/utils.ts`

```typescript
import { clsx, type ClassValue } from "clsx";

export function cn(...inputs: ClassValue[]) {
  return clsx(inputs);
}

export function formatCurrency(cents: number): string {
  return new Intl.NumberFormat("en-US", {
    style: "currency",
    currency: "USD",
  }).format(cents / 100);
}

export function formatDate(date: string | Date): string {
  return new Intl.DateTimeFormat("en-US", {
    month: "short",
    day: "numeric",
    year: "numeric",
  }).format(new Date(date));
}

export function generateToken(): string {
  return crypto.randomUUID().replace(/-/g, "") + crypto.randomUUID().replace(/-/g, "");
}
```

- [ ] **Step 9: Create database types**

File: `types/database.ts`

```typescript
export type CustomerRow = {
  id: string;
  email: string;
  name: string;
  company: string | null;
  phone: string | null;
  address: string | null;
  stripe_customer_id: string | null;
  auth_user_id: string | null;
  created_at: string;
};

export type InvoiceStatus = "draft" | "sent" | "paid" | "void";

export type InvoiceRow = {
  id: string;
  customer_id: string;
  stripe_invoice_id: string;
  amount: number;
  status: InvoiceStatus;
  description: string;
  line_items: LineItem[];
  due_date: string;
  paid_at: string | null;
  created_at: string;
};

export type LineItem = {
  description: string;
  quantity: number;
  unit_amount: number;
};

export type DocumentType = "msa" | "installation" | "monitoring";
export type DocumentSource = "template" | "upload";
export type DocumentStatus = "draft" | "sent" | "viewed" | "signed";

export type DocumentRow = {
  id: string;
  customer_id: string;
  type: DocumentType;
  title: string;
  source: DocumentSource;
  content_html: string | null;
  file_path: string | null;
  status: DocumentStatus;
  access_token: string;
  sent_at: string | null;
  viewed_at: string | null;
  signed_at: string | null;
  created_at: string;
};

export type SignatureRow = {
  id: string;
  document_id: string;
  signer_name: string;
  signer_email: string;
  signature_data: string;
  ip_address: string;
  user_agent: string;
  signed_at: string;
};

export type DocumentTemplateRow = {
  id: string;
  type: DocumentType;
  name: string;
  content_html: string;
  version: number;
  created_at: string;
  updated_at: string;
};
```

- [ ] **Step 10: Commit scaffolding**

```bash
git add -A
git commit -m "feat: project scaffolding with Next.js 15, Tailwind, Supabase, Stripe, Resend"
```

---

## Task 2: Database Migrations

**Files:**
- Create: `supabase/migrations/001_schema.sql`
- Create: `supabase/seed.sql`

- [ ] **Step 1: Create schema migration**

File: `supabase/migrations/001_schema.sql`

```sql
-- Customers table
create table public.customers (
  id uuid primary key default gen_random_uuid(),
  email text unique not null,
  name text not null,
  company text,
  phone text,
  address text,
  stripe_customer_id text,
  auth_user_id uuid references auth.users(id),
  created_at timestamptz default now() not null
);

-- Enable RLS
alter table public.customers enable row level security;

-- Admin can do everything
create policy "admin_all_customers" on public.customers
  for all using (
    exists (
      select 1 from auth.users
      where auth.users.id = auth.uid()
      and auth.users.raw_user_meta_data->>'role' = 'admin'
    )
  );

-- Customers can read their own record
create policy "customer_read_own" on public.customers
  for select using (auth_user_id = auth.uid());

-- Invoices table
create table public.invoices (
  id uuid primary key default gen_random_uuid(),
  customer_id uuid references public.customers(id) not null,
  stripe_invoice_id text,
  amount integer not null,
  status text not null default 'draft' check (status in ('draft', 'sent', 'paid', 'void')),
  description text not null,
  line_items jsonb not null default '[]',
  due_date date not null,
  paid_at timestamptz,
  created_at timestamptz default now() not null
);

alter table public.invoices enable row level security;

create policy "admin_all_invoices" on public.invoices
  for all using (
    exists (
      select 1 from auth.users
      where auth.users.id = auth.uid()
      and auth.users.raw_user_meta_data->>'role' = 'admin'
    )
  );

create policy "customer_read_own_invoices" on public.invoices
  for select using (
    customer_id in (
      select id from public.customers where auth_user_id = auth.uid()
    )
  );

-- Document templates
create table public.document_templates (
  id uuid primary key default gen_random_uuid(),
  type text not null check (type in ('msa', 'installation', 'monitoring')),
  name text not null,
  content_html text not null,
  version integer not null default 1,
  created_at timestamptz default now() not null,
  updated_at timestamptz default now() not null
);

alter table public.document_templates enable row level security;

create policy "admin_all_templates" on public.document_templates
  for all using (
    exists (
      select 1 from auth.users
      where auth.users.id = auth.uid()
      and auth.users.raw_user_meta_data->>'role' = 'admin'
    )
  );

create policy "public_read_templates" on public.document_templates
  for select using (true);

-- Documents
create table public.documents (
  id uuid primary key default gen_random_uuid(),
  customer_id uuid references public.customers(id) not null,
  type text not null check (type in ('msa', 'installation', 'monitoring')),
  title text not null,
  source text not null check (source in ('template', 'upload')),
  content_html text,
  file_path text,
  status text not null default 'draft' check (status in ('draft', 'sent', 'viewed', 'signed')),
  access_token text unique not null,
  sent_at timestamptz,
  viewed_at timestamptz,
  signed_at timestamptz,
  created_at timestamptz default now() not null
);

alter table public.documents enable row level security;

create policy "admin_all_documents" on public.documents
  for all using (
    exists (
      select 1 from auth.users
      where auth.users.id = auth.uid()
      and auth.users.raw_user_meta_data->>'role' = 'admin'
    )
  );

create policy "customer_read_own_documents" on public.documents
  for select using (
    customer_id in (
      select id from public.customers where auth_user_id = auth.uid()
    )
  );

-- Signatures
create table public.signatures (
  id uuid primary key default gen_random_uuid(),
  document_id uuid references public.documents(id) not null,
  signer_name text not null,
  signer_email text not null,
  signature_data text not null,
  ip_address text not null,
  user_agent text not null,
  signed_at timestamptz default now() not null
);

alter table public.signatures enable row level security;

create policy "admin_all_signatures" on public.signatures
  for all using (
    exists (
      select 1 from auth.users
      where auth.users.id = auth.uid()
      and auth.users.raw_user_meta_data->>'role' = 'admin'
    )
  );

create policy "customer_read_own_signatures" on public.signatures
  for select using (
    document_id in (
      select id from public.documents where customer_id in (
        select id from public.customers where auth_user_id = auth.uid()
      )
    )
  );

-- Create storage bucket for document uploads
insert into storage.buckets (id, name, public)
values ('documents', 'documents', false);

create policy "admin_upload_documents" on storage.objects
  for insert with check (
    bucket_id = 'documents'
    and exists (
      select 1 from auth.users
      where auth.users.id = auth.uid()
      and auth.users.raw_user_meta_data->>'role' = 'admin'
    )
  );

create policy "admin_read_documents" on storage.objects
  for select using (
    bucket_id = 'documents'
    and exists (
      select 1 from auth.users
      where auth.users.id = auth.uid()
      and auth.users.raw_user_meta_data->>'role' = 'admin'
    )
  );

-- Indexes
create index idx_invoices_customer on public.invoices(customer_id);
create index idx_invoices_status on public.invoices(status);
create index idx_documents_customer on public.documents(customer_id);
create index idx_documents_token on public.documents(access_token);
create index idx_documents_status on public.documents(status);
create index idx_signatures_document on public.signatures(document_id);
create index idx_customers_auth_user on public.customers(auth_user_id);
create index idx_customers_email on public.customers(email);
```

- [ ] **Step 2: Create seed data with document templates**

File: `supabase/seed.sql`

```sql
-- Master Service Agreement template
insert into public.document_templates (type, name, content_html) values
('msa', 'Master Service Agreement', '
<h1>Master Service Agreement</h1>
<p><strong>Effective Date:</strong> {{effective_date}}</p>
<p>This Master Service Agreement ("Agreement") is entered into between <strong>Shielded Solutions</strong> ("Provider") and <strong>{{customer_name}}</strong> ("Client").</p>

<h2>1. Services</h2>
<p>Provider agrees to furnish security system services including installation, maintenance, and monitoring as outlined in individual work orders or service agreements executed under this Agreement.</p>

<h2>2. Term</h2>
<p>This Agreement shall commence on the Effective Date and continue for a period of one (1) year, automatically renewing for successive one-year terms unless either party provides written notice of termination at least thirty (30) days prior to the end of the current term.</p>

<h2>3. Payment Terms</h2>
<p>Client agrees to pay all invoices within thirty (30) days of receipt. Late payments shall accrue interest at a rate of 1.5% per month.</p>

<h2>4. Warranties</h2>
<p>Provider warrants that all work shall be performed in a professional manner consistent with industry standards. All equipment installed shall carry the manufacturer warranty.</p>

<h2>5. Limitation of Liability</h2>
<p>Provider''s liability under this Agreement shall not exceed the total fees paid by Client during the twelve (12) months preceding the claim. Provider shall not be liable for indirect, incidental, or consequential damages.</p>

<h2>6. Insurance</h2>
<p>Provider maintains general liability insurance and workers'' compensation insurance as required by law.</p>

<h2>7. Governing Law</h2>
<p>This Agreement shall be governed by and construed in accordance with the laws of the Commonwealth of Pennsylvania.</p>

<h2>8. Entire Agreement</h2>
<p>This Agreement constitutes the entire agreement between the parties and supersedes all prior discussions, negotiations, and agreements.</p>

<div style="margin-top: 2rem; padding-top: 1rem; border-top: 1px solid #e5e7eb;">
<p><strong>Provider:</strong> Shielded Solutions</p>
<p><strong>Client:</strong> {{customer_name}}</p>
<p><strong>Address:</strong> {{customer_address}}</p>
<p><strong>Email:</strong> {{customer_email}}</p>
</div>
');

-- Installation Agreement template
insert into public.document_templates (type, name, content_html) values
('installation', 'Installation Agreement', '
<h1>Installation Agreement</h1>
<p><strong>Date:</strong> {{effective_date}}</p>

<h2>Parties</h2>
<p><strong>Installer:</strong> Shielded Solutions</p>
<p><strong>Client:</strong> {{customer_name}}</p>
<p><strong>Installation Address:</strong> {{customer_address}}</p>

<h2>Scope of Work</h2>
<p><strong>System Type:</strong> {{system_type}}</p>
<p><strong>Scheduled Installation Date:</strong> {{installation_date}}</p>

<h3>Equipment</h3>
<p>{{equipment_list}}</p>

<h2>Pricing</h2>
<p><strong>Installation Fee:</strong> As quoted in the attached estimate.</p>
<p><strong>Warranty Period:</strong> {{warranty_period}}</p>

<h2>Liability and Disclaimer</h2>
<p>While Shielded Solutions makes every effort to install systems that function reliably, no security system can guarantee prevention of unauthorized entry, fire damage, or other loss. The system is designed to reduce risk, not eliminate it.</p>

<p>Client acknowledges that:</p>
<ul>
<li>No alarm system is fail-proof. Equipment may malfunction due to power outages, environmental factors, or component failure.</li>
<li>Shielded Solutions is not an insurer. The fees charged reflect the cost of installation and equipment, not the value of property protected.</li>
<li>Client is responsible for testing the system regularly and reporting any issues promptly.</li>
<li>Shielded Solutions'' liability shall be limited to the cost of the installation as stated in this agreement.</li>
</ul>

<h2>Client Responsibilities</h2>
<ul>
<li>Provide safe and reasonable access to the installation site.</li>
<li>Ensure electrical service is available and operational.</li>
<li>Notify Provider of any known hazards at the installation location.</li>
</ul>

<h2>Acceptance</h2>
<p>By signing below, Client agrees to the terms of this Installation Agreement and authorizes Shielded Solutions to proceed with the installation described above.</p>

<div style="margin-top: 2rem; padding-top: 1rem; border-top: 1px solid #e5e7eb;">
<p><strong>Client:</strong> {{customer_name}}</p>
<p><strong>Email:</strong> {{customer_email}}</p>
<p><strong>Phone:</strong> {{customer_phone}}</p>
</div>
');

-- Monitoring Agreement template
insert into public.document_templates (type, name, content_html) values
('monitoring', 'Monitoring Service Agreement', '
<h1>Monitoring Service Agreement</h1>
<p><strong>Effective Date:</strong> {{effective_date}}</p>

<h2>Parties</h2>
<p><strong>Provider:</strong> Shielded Solutions</p>
<p><strong>Client:</strong> {{customer_name}}</p>
<p><strong>Monitored Address:</strong> {{customer_address}}</p>

<h2>Monitoring Services</h2>
<p><strong>System Type:</strong> {{system_type}}</p>
<p><strong>Monthly Rate:</strong> {{monthly_rate}}</p>

<p>Provider will arrange for 24/7 monitoring of the Client''s security system through our authorized monitoring partner. Monitoring services include:</p>
<ul>
<li>Intrusion alarm signal processing and dispatch</li>
<li>Fire alarm signal processing and dispatch</li>
<li>System trouble signal monitoring</li>
<li>Low battery and communication failure alerts</li>
</ul>

<h2>Term and Billing</h2>
<p>This monitoring agreement begins on the Effective Date and continues on a month-to-month basis. Either party may cancel with thirty (30) days written notice.</p>
<p>Monthly monitoring fees will be invoiced at the beginning of each billing cycle and are due within fifteen (15) days of receipt.</p>

<h2>Limitations</h2>
<p>Monitoring services depend on functioning communication pathways between the Client''s system and the monitoring center. Provider is not responsible for failures caused by:</p>
<ul>
<li>Telephone or internet service interruptions</li>
<li>Power outages beyond battery backup capacity</li>
<li>Client tampering with or modification of equipment</li>
<li>Failure of Client to maintain the system in working condition</li>
</ul>

<h2>Emergency Contacts</h2>
<p>Client is responsible for providing and maintaining a current list of emergency contacts and call-list procedures.</p>

<div style="margin-top: 2rem; padding-top: 1rem; border-top: 1px solid #e5e7eb;">
<p><strong>Client:</strong> {{customer_name}}</p>
<p><strong>Address:</strong> {{customer_address}}</p>
<p><strong>Email:</strong> {{customer_email}}</p>
<p><strong>Phone:</strong> {{customer_phone}}</p>
</div>
');
```

- [ ] **Step 3: Commit migrations**

```bash
git add supabase/
git commit -m "feat: database schema and document template seed data"
```

---

## Task 3: Shared Components

**Files:**
- Create: `components/ui/header.tsx`
- Create: `components/ui/footer.tsx`
- Create: `components/ui/logo.tsx`
- Create: `components/ui/service-card.tsx`
- Create: `components/ui/testimonial-card.tsx`
- Create: `components/ui/contact-form.tsx`
- Create: `components/ui/section.tsx`
- Create: `components/ui/trust-bar.tsx`

- [ ] **Step 1: Create Logo component**

File: `components/ui/logo.tsx`

```tsx
import Link from "next/link";
import { Shield } from "lucide-react";

export function Logo({ className = "" }: { className?: string }) {
  return (
    <Link href="/" className={`flex items-center gap-2 ${className}`}>
      <Shield className="h-8 w-8 text-brand-500" strokeWidth={2.5} />
      <span className="text-xl font-bold tracking-tight text-charcoal">
        SHIELDED <span className="text-brand-500">SOLUTIONS</span>
      </span>
    </Link>
  );
}

export function LogoMark({ className = "" }: { className?: string }) {
  return <Shield className={`text-brand-500 ${className}`} strokeWidth={2.5} />;
}
```

- [ ] **Step 2: Create Header component**

File: `components/ui/header.tsx`

```tsx
"use client";

import { useState } from "react";
import Link from "next/link";
import { Menu, X } from "lucide-react";
import { Logo } from "./logo";

const navLinks = [
  { href: "/services", label: "Services" },
  { href: "/about", label: "About" },
  { href: "/service-area", label: "Service Area" },
  { href: "/reviews", label: "Reviews" },
  { href: "/contact", label: "Contact" },
];

export function Header() {
  const [mobileOpen, setMobileOpen] = useState(false);

  return (
    <header className="sticky top-0 z-50 bg-white/95 backdrop-blur-sm border-b border-gray-100">
      <nav className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-16">
          <Logo />

          {/* Desktop nav */}
          <div className="hidden md:flex items-center gap-8">
            {navLinks.map((link) => (
              <Link
                key={link.href}
                href={link.href}
                className="text-sm font-medium text-gray-600 hover:text-charcoal transition-colors"
              >
                {link.label}
              </Link>
            ))}
            <Link href="/book" className="btn-primary text-sm">
              Book Now
            </Link>
            <Link
              href="/login"
              className="text-sm font-medium text-gray-600 hover:text-charcoal border border-gray-200 rounded-lg px-4 py-2 transition-colors"
            >
              Sign In
            </Link>
          </div>

          {/* Mobile menu button */}
          <button
            type="button"
            className="md:hidden p-2 text-gray-600"
            onClick={() => setMobileOpen(!mobileOpen)}
          >
            {mobileOpen ? <X className="h-6 w-6" /> : <Menu className="h-6 w-6" />}
          </button>
        </div>

        {/* Mobile nav */}
        {mobileOpen && (
          <div className="md:hidden pb-4 border-t border-gray-100 mt-2 pt-4">
            <div className="flex flex-col gap-3">
              {navLinks.map((link) => (
                <Link
                  key={link.href}
                  href={link.href}
                  className="text-sm font-medium text-gray-600 hover:text-charcoal px-2 py-1"
                  onClick={() => setMobileOpen(false)}
                >
                  {link.label}
                </Link>
              ))}
              <Link
                href="/book"
                className="btn-primary text-sm text-center mt-2"
                onClick={() => setMobileOpen(false)}
              >
                Book Now
              </Link>
              <Link
                href="/login"
                className="btn-secondary text-sm text-center"
                onClick={() => setMobileOpen(false)}
              >
                Sign In
              </Link>
            </div>
          </div>
        )}
      </nav>
    </header>
  );
}
```

- [ ] **Step 3: Create Footer component**

File: `components/ui/footer.tsx`

```tsx
import Link from "next/link";
import { Logo } from "./logo";
import { Phone, Mail, MapPin } from "lucide-react";

export function Footer() {
  return (
    <footer className="bg-charcoal text-gray-400">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
          {/* Brand */}
          <div className="md:col-span-1">
            <div className="flex items-center gap-2 mb-4">
              <Logo className="[&_span]:text-white [&_svg]:text-brand-400" />
            </div>
            <p className="text-sm text-gray-500">
              Licensed and insured security professionals serving homes and businesses
              with over 13 years of experience.
            </p>
          </div>

          {/* Services */}
          <div>
            <h3 className="text-white font-semibold text-sm mb-4">Services</h3>
            <ul className="space-y-2 text-sm">
              <li><Link href="/services#fire" className="hover:text-white transition-colors">Fire Alarm Systems</Link></li>
              <li><Link href="/services#intrusion" className="hover:text-white transition-colors">Intrusion Detection</Link></li>
              <li><Link href="/services#access" className="hover:text-white transition-colors">Access Control</Link></li>
              <li><Link href="/services#surveillance" className="hover:text-white transition-colors">Video Surveillance</Link></li>
              <li><Link href="/services#networking" className="hover:text-white transition-colors">Networking</Link></li>
              <li><Link href="/services#communication" className="hover:text-white transition-colors">Communication</Link></li>
            </ul>
          </div>

          {/* Company */}
          <div>
            <h3 className="text-white font-semibold text-sm mb-4">Company</h3>
            <ul className="space-y-2 text-sm">
              <li><Link href="/about" className="hover:text-white transition-colors">About Us</Link></li>
              <li><Link href="/service-area" className="hover:text-white transition-colors">Service Area</Link></li>
              <li><Link href="/reviews" className="hover:text-white transition-colors">Reviews</Link></li>
              <li><Link href="/contact" className="hover:text-white transition-colors">Contact</Link></li>
              <li><Link href="/book" className="hover:text-white transition-colors">Book Assessment</Link></li>
            </ul>
          </div>

          {/* Contact */}
          <div>
            <h3 className="text-white font-semibold text-sm mb-4">Get in Touch</h3>
            <ul className="space-y-3 text-sm">
              <li className="flex items-center gap-2">
                <Phone className="h-4 w-4 text-brand-400" />
                <a href="tel:+1234567890" className="hover:text-white transition-colors">(123) 456-7890</a>
              </li>
              <li className="flex items-center gap-2">
                <Mail className="h-4 w-4 text-brand-400" />
                <a href="mailto:info@shielded.solutions" className="hover:text-white transition-colors">info@shielded.solutions</a>
              </li>
              <li className="flex items-start gap-2">
                <MapPin className="h-4 w-4 text-brand-400 mt-0.5" />
                <span>Serving the Greater<br />Pennsylvania Area</span>
              </li>
            </ul>
          </div>
        </div>

        <div className="mt-12 pt-8 border-t border-gray-800 flex flex-col md:flex-row items-center justify-between gap-4 text-sm text-gray-500">
          <p>&copy; {new Date().getFullYear()} Shielded Solutions. All rights reserved.</p>
          <div className="flex gap-6">
            <Link href="/privacy" className="hover:text-white transition-colors">Privacy</Link>
            <Link href="/terms" className="hover:text-white transition-colors">Terms</Link>
          </div>
        </div>
      </div>
    </footer>
  );
}
```

- [ ] **Step 4: Create reusable Section, ServiceCard, TestimonialCard, TrustBar components**

File: `components/ui/section.tsx`

```tsx
import { cn } from "@/lib/utils";

type SectionProps = {
  children: React.ReactNode;
  className?: string;
  dark?: boolean;
  gradient?: boolean;
  id?: string;
};

export function Section({ children, className, dark, gradient, id }: SectionProps) {
  return (
    <section
      id={id}
      className={cn(
        "py-16 md:py-24 px-4 sm:px-6 lg:px-8",
        dark && "bg-charcoal text-white",
        gradient && "bg-gradient-to-br from-charcoal to-brand-800 text-white",
        !dark && !gradient && "bg-white",
        className
      )}
    >
      <div className="max-w-7xl mx-auto">{children}</div>
    </section>
  );
}
```

File: `components/ui/service-card.tsx`

```tsx
import Link from "next/link";
import { LucideIcon } from "lucide-react";

type ServiceCardProps = {
  icon: LucideIcon;
  title: string;
  description: string;
  href: string;
};

export function ServiceCard({ icon: Icon, title, description, href }: ServiceCardProps) {
  return (
    <Link href={href} className="card p-6 group">
      <div className="w-12 h-12 rounded-lg bg-brand-50 flex items-center justify-center mb-4 group-hover:bg-brand-100 transition-colors">
        <Icon className="h-6 w-6 text-brand-500" />
      </div>
      <h3 className="text-lg font-semibold text-charcoal mb-2">{title}</h3>
      <p className="text-sm text-gray-600 leading-relaxed">{description}</p>
    </Link>
  );
}
```

File: `components/ui/testimonial-card.tsx`

```tsx
import { Star } from "lucide-react";

type TestimonialCardProps = {
  name: string;
  company?: string;
  quote: string;
  rating: number;
};

export function TestimonialCard({ name, company, quote, rating }: TestimonialCardProps) {
  return (
    <div className="card p-6">
      <div className="flex gap-1 mb-3">
        {Array.from({ length: 5 }).map((_, i) => (
          <Star
            key={i}
            className={`h-4 w-4 ${i < rating ? "text-yellow-400 fill-yellow-400" : "text-gray-200"}`}
          />
        ))}
      </div>
      <p className="text-gray-600 text-sm leading-relaxed mb-4">&ldquo;{quote}&rdquo;</p>
      <div>
        <p className="font-semibold text-charcoal text-sm">{name}</p>
        {company && <p className="text-xs text-gray-500">{company}</p>}
      </div>
    </div>
  );
}
```

File: `components/ui/trust-bar.tsx`

```tsx
import { Shield, Award, Clock } from "lucide-react";

export function TrustBar() {
  return (
    <div className="bg-surface border-y border-gray-100">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-4">
        <div className="flex flex-wrap items-center justify-center gap-8 text-sm text-gray-500">
          <span className="font-semibold text-xs uppercase tracking-wider text-gray-400">
            Trusted Partners:
          </span>
          <span className="font-semibold text-gray-600">Honeywell</span>
          <span className="font-semibold text-gray-600">Alarm.com</span>
          <div className="flex items-center gap-1.5">
            <Clock className="h-4 w-4 text-brand-500" />
            <span>13+ Years Experience</span>
          </div>
          <div className="flex items-center gap-1.5">
            <Award className="h-4 w-4 text-brand-500" />
            <span>Licensed &amp; Insured</span>
          </div>
          <div className="flex items-center gap-1.5">
            <Shield className="h-4 w-4 text-brand-500" />
            <span>Free Assessments</span>
          </div>
        </div>
      </div>
    </div>
  );
}
```

File: `components/ui/contact-form.tsx`

```tsx
"use client";

import { useState } from "react";
import { Send } from "lucide-react";

export function ContactForm() {
  const [status, setStatus] = useState<"idle" | "sending" | "sent" | "error">("idle");

  async function handleSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    setStatus("sending");

    const form = e.currentTarget;
    const data = new FormData(form);

    try {
      const res = await fetch("/api/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          name: data.get("name"),
          email: data.get("email"),
          phone: data.get("phone"),
          message: data.get("message"),
        }),
      });

      if (!res.ok) throw new Error("Failed to send");
      setStatus("sent");
      form.reset();
    } catch {
      setStatus("error");
    }
  }

  if (status === "sent") {
    return (
      <div className="text-center py-8">
        <div className="w-16 h-16 rounded-full bg-green-50 flex items-center justify-center mx-auto mb-4">
          <Send className="h-8 w-8 text-green-500" />
        </div>
        <h3 className="text-xl font-semibold text-charcoal mb-2">Message Sent</h3>
        <p className="text-gray-600">We will get back to you within one business day.</p>
      </div>
    );
  }

  return (
    <form onSubmit={handleSubmit} className="space-y-4">
      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
        <div>
          <label htmlFor="name" className="block text-sm font-medium text-gray-700 mb-1">
            Name
          </label>
          <input
            type="text"
            id="name"
            name="name"
            required
            className="w-full px-4 py-2.5 border border-gray-200 rounded-lg focus:ring-2 focus:ring-brand-500 focus:border-transparent outline-none transition"
            placeholder="Your name"
          />
        </div>
        <div>
          <label htmlFor="email" className="block text-sm font-medium text-gray-700 mb-1">
            Email
          </label>
          <input
            type="email"
            id="email"
            name="email"
            required
            className="w-full px-4 py-2.5 border border-gray-200 rounded-lg focus:ring-2 focus:ring-brand-500 focus:border-transparent outline-none transition"
            placeholder="you@company.com"
          />
        </div>
      </div>
      <div>
        <label htmlFor="phone" className="block text-sm font-medium text-gray-700 mb-1">
          Phone (optional)
        </label>
        <input
          type="tel"
          id="phone"
          name="phone"
          className="w-full px-4 py-2.5 border border-gray-200 rounded-lg focus:ring-2 focus:ring-brand-500 focus:border-transparent outline-none transition"
          placeholder="(123) 456-7890"
        />
      </div>
      <div>
        <label htmlFor="message" className="block text-sm font-medium text-gray-700 mb-1">
          How can we help?
        </label>
        <textarea
          id="message"
          name="message"
          required
          rows={4}
          className="w-full px-4 py-2.5 border border-gray-200 rounded-lg focus:ring-2 focus:ring-brand-500 focus:border-transparent outline-none transition resize-none"
          placeholder="Tell us about your security needs..."
        />
      </div>
      <button
        type="submit"
        disabled={status === "sending"}
        className="btn-primary w-full disabled:opacity-50"
      >
        {status === "sending" ? "Sending..." : "Send Message"}
      </button>
      {status === "error" && (
        <p className="text-red-500 text-sm text-center">
          Something went wrong. Please try again or call us directly.
        </p>
      )}
    </form>
  );
}
```

- [ ] **Step 5: Commit shared components**

```bash
git add components/
git commit -m "feat: shared UI components - header, footer, logo, cards, contact form"
```

---

## Task 4: Marketing Pages

**Files:**
- Create: `app/(marketing)/layout.tsx`
- Create: `app/(marketing)/page.tsx` (homepage)
- Create: `app/(marketing)/services/page.tsx`
- Create: `app/(marketing)/about/page.tsx`
- Create: `app/(marketing)/service-area/page.tsx`
- Create: `app/(marketing)/reviews/page.tsx`
- Create: `app/(marketing)/contact/page.tsx`
- Create: `app/(marketing)/book/page.tsx`
- Create: `app/api/contact/route.ts`

This task builds all 7 marketing pages with full copy, SEO metadata, and the contact form API route. Each page uses the shared components and follows the Modern Shield theme.

The copy should be benefit-focused, written for small business owners and homeowners who want security without the jargon. Reference competitor research: transparent service descriptions, trust signals on every page, clear CTAs, FAQ sections for SEO.

- [ ] **Step 1: Create marketing layout**

File: `app/(marketing)/layout.tsx`

```tsx
import { Header } from "@/components/ui/header";
import { Footer } from "@/components/ui/footer";

export default function MarketingLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <>
      <Header />
      <main>{children}</main>
      <Footer />
    </>
  );
}
```

- [ ] **Step 2: Create homepage with hero, trust bar, services, testimonials, CTA**

File: `app/(marketing)/page.tsx` — Full homepage with all sections. Write compelling hero copy, 6 service cards using the ServiceCard component, 3 testimonials, and bottom CTA. Use the Section, TrustBar, ServiceCard, and TestimonialCard components. Import service icons from lucide-react (Flame, ShieldAlert, Lock, Camera, Wifi, Radio). Include structured data (LocalBusiness JSON-LD in a script tag).

- [ ] **Step 3: Create services page with detailed sections for all 6 services**

File: `app/(marketing)/services/page.tsx` — Each service gets its own section with id for anchor links. Include: title, description (2-3 paragraphs of benefit-focused copy), key features as a bulleted list, and a CTA linking to /book. Services: Fire Alarm Systems, Intrusion Detection, Access Control, Video Surveillance, Network Infrastructure, Communication Systems. Add FAQ section at the bottom with 5-6 common questions.

- [ ] **Step 4: Create about page with team bios and partners**

File: `app/(marketing)/about/page.tsx` — Company story section, David Wachter bio (Licensed Limited Energy Technician, 13 years experience, specializing in Intrusion, Fire, and Access Control), Matthew Fisher bio (Networking and Communications specialist), partners section (Honeywell, Alarm.com, contractor pool with descriptions from current site), credentials and licensing section.

- [ ] **Step 5: Create service area page**

File: `app/(marketing)/service-area/page.tsx` — Coverage area description, list of regions/cities served (pull from current site if available, otherwise write general Pennsylvania/tri-state area content). Include CTA to contact for coverage questions.

- [ ] **Step 6: Create reviews page with testimonials**

File: `app/(marketing)/reviews/page.tsx` — 6-8 testimonial cards with ratings. Write realistic testimonials from different customer types (homeowner, small business, restaurant, warehouse, office building). Include overall rating summary at top. CTA to leave a review / contact.

- [ ] **Step 7: Create contact page with form and direct info**

File: `app/(marketing)/contact/page.tsx` — Two-column layout: ContactForm component on left, direct contact info on right (phone, email, address, hours). Include map placeholder or simple address display.

- [ ] **Step 8: Create booking page with Cal.com embed**

File: `app/(marketing)/book/page.tsx` — Brief intro text explaining the free assessment, then Cal.com iframe embed using NEXT_PUBLIC_CALCOM_LINK env var. Style the container to match the theme.

- [ ] **Step 9: Create contact form API route**

File: `app/api/contact/route.ts`

```typescript
import { NextRequest, NextResponse } from "next/server";
import { resend } from "@/lib/resend";

export async function POST(request: NextRequest) {
  try {
    const { name, email, phone, message } = await request.json();

    if (!name || !email || !message) {
      return NextResponse.json(
        { error: "Name, email, and message are required" },
        { status: 400 }
      );
    }

    await resend.emails.send({
      from: process.env.RESEND_FROM_EMAIL!,
      to: process.env.ADMIN_EMAIL!,
      replyTo: email,
      subject: `New Contact Form Submission from ${name}`,
      html: `
        <h2>New Contact Form Submission</h2>
        <p><strong>Name:</strong> ${name}</p>
        <p><strong>Email:</strong> ${email}</p>
        <p><strong>Phone:</strong> ${phone || "Not provided"}</p>
        <p><strong>Message:</strong></p>
        <p>${message}</p>
      `,
    });

    return NextResponse.json({ success: true });
  } catch (error) {
    console.error("Contact form error:", error);
    return NextResponse.json(
      { error: "Failed to send message" },
      { status: 500 }
    );
  }
}
```

- [ ] **Step 10: Add SEO metadata exports to each page**

Each page file should export a `metadata` object with title, description, and openGraph properties specific to that page.

- [ ] **Step 11: Commit marketing pages**

```bash
git add app/(marketing)/ app/api/contact/
git commit -m "feat: complete marketing website with all pages, copy, and contact form"
```

---

## Task 5: Auth System and Middleware

**Files:**
- Create: `app/(marketing)/login/page.tsx`
- Create: `app/(marketing)/forgot-password/page.tsx`
- Create: `app/api/auth/callback/route.ts`
- Create: `middleware.ts`

- [ ] **Step 1: Create login page**

File: `app/(marketing)/login/page.tsx` — Clean login form with email/password fields and magic link option. Supabase auth signInWithPassword and signInWithOtp. Redirect to /portal on success, /admin if admin role. Include "Forgot password?" link. Style matching Modern Shield theme.

- [ ] **Step 2: Create forgot password page**

File: `app/(marketing)/forgot-password/page.tsx` — Simple email input form that calls supabase.auth.resetPasswordForEmail. Success message after submission.

- [ ] **Step 3: Create auth callback route**

File: `app/api/auth/callback/route.ts`

```typescript
import { NextRequest, NextResponse } from "next/server";
import { createClient } from "@/lib/supabase/server";

export async function GET(request: NextRequest) {
  const { searchParams, origin } = new URL(request.url);
  const code = searchParams.get("code");
  const next = searchParams.get("next") ?? "/portal";

  if (code) {
    const supabase = await createClient();
    const { error } = await supabase.auth.exchangeCodeForSession(code);
    if (!error) {
      return NextResponse.redirect(`${origin}${next}`);
    }
  }

  return NextResponse.redirect(`${origin}/login?error=auth`);
}
```

- [ ] **Step 4: Create middleware for route protection**

File: `middleware.ts`

```typescript
import { createServerClient } from "@supabase/ssr";
import { NextResponse, type NextRequest } from "next/server";

export async function middleware(request: NextRequest) {
  let response = NextResponse.next({
    request: { headers: request.headers },
  });

  const supabase = createServerClient(
    process.env.NEXT_PUBLIC_SUPABASE_URL!,
    process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY!,
    {
      cookies: {
        getAll() {
          return request.cookies.getAll();
        },
        setAll(cookiesToSet) {
          cookiesToSet.forEach(({ name, value, options }) => {
            request.cookies.set(name, value);
            response.cookies.set(name, value, options);
          });
        },
      },
    }
  );

  const { data: { user } } = await supabase.auth.getUser();
  const path = request.nextUrl.pathname;

  // Admin routes require admin role
  if (path.startsWith("/admin")) {
    if (!user) {
      return NextResponse.redirect(new URL("/login", request.url));
    }
    const isAdmin = user.user_metadata?.role === "admin";
    if (!isAdmin) {
      return NextResponse.redirect(new URL("/portal", request.url));
    }
  }

  // Portal routes require auth (but token-based routes are handled in-page)
  if (path.startsWith("/portal") && !path.includes("/documents/sign/") && !path.includes("/invoices/view/")) {
    if (!user) {
      return NextResponse.redirect(new URL("/login", request.url));
    }
  }

  return response;
}

export const config = {
  matcher: ["/admin/:path*", "/portal/:path*"],
};
```

- [ ] **Step 5: Commit auth system**

```bash
git add app/(marketing)/login/ app/(marketing)/forgot-password/ app/api/auth/ middleware.ts
git commit -m "feat: auth system with login, forgot password, callback, and middleware"
```

---

## Task 6: Admin Dashboard

**Files:**
- Create: `app/(admin)/admin/layout.tsx`
- Create: `app/(admin)/admin/page.tsx`
- Create: `app/(admin)/admin/customers/page.tsx`
- Create: `app/(admin)/admin/customers/[id]/page.tsx`
- Create: `app/(admin)/admin/customers/new/page.tsx`
- Create: `app/(admin)/admin/invoices/page.tsx`
- Create: `app/(admin)/admin/invoices/new/page.tsx`
- Create: `app/(admin)/admin/documents/page.tsx`
- Create: `app/(admin)/admin/documents/new/page.tsx`
- Create: `app/(admin)/admin/documents/upload/page.tsx`
- Create: `app/(admin)/admin/templates/page.tsx`
- Create: `app/(admin)/admin/templates/[id]/page.tsx`
- Create: `components/admin/sidebar.tsx`
- Create: `components/admin/stats-card.tsx`
- Create: `components/admin/data-table.tsx`

- [ ] **Step 1: Create admin layout with sidebar**

Admin sidebar with navigation: Overview, Customers, Invoices, Documents, Templates. Top bar with logo and sign out button. Content area with consistent padding.

- [ ] **Step 2: Create admin overview page**

Dashboard with 4 stats cards (total customers, outstanding invoices, pending signatures, revenue this month). Recent activity list showing latest invoices and document signings.

- [ ] **Step 3: Create customers list page**

Table of all customers with name, email, company, phone, and created date. Search/filter by name or email. "New Customer" button.

- [ ] **Step 4: Create new customer page**

Form with fields: name, email, company, phone, address. Creates customer record in Supabase. Redirects to customer detail page.

- [ ] **Step 5: Create customer detail page**

Shows customer info with edit capability. Tabs or sections for: Invoices (list with status), Documents (list with status), and action buttons for "Create Invoice" and "Send Document".

- [ ] **Step 6: Create invoices list page**

Table of all invoices with customer name, amount, status, due date, created date. Filter by status (draft, sent, paid, void). Color-coded status badges.

- [ ] **Step 7: Create new invoice page**

Form: select customer (dropdown), add line items (description, quantity, unit price with add/remove rows), due date, description. Preview total. Submit calls Stripe Invoicing API to create and optionally send the invoice.

- [ ] **Step 8: Create documents list page**

Table of all documents with customer name, type, title, status, sent date, signed date. Filter by status and type. Action links to view document and signature.

- [ ] **Step 9: Create new document (from template) page**

Select customer, select template type (MSA, Installation, Monitoring). System auto-fills placeholders from customer record. Admin can preview and edit the generated HTML. Send button triggers email via Resend.

- [ ] **Step 10: Create upload document page**

Select customer, select document type, upload PDF file (stored in Supabase Storage), add title. Send button triggers email.

- [ ] **Step 11: Create templates list and edit pages**

List all templates with name, type, version. Click to edit. Editor page shows the template HTML in a textarea with placeholder reference guide. Save updates version number.

- [ ] **Step 12: Commit admin dashboard**

```bash
git add app/(admin)/ components/admin/
git commit -m "feat: admin dashboard with customers, invoices, documents, and templates"
```

---

## Task 7: Stripe Integration (API Routes)

**Files:**
- Create: `app/api/invoices/create/route.ts`
- Create: `app/api/invoices/send/route.ts`
- Create: `app/api/invoices/void/route.ts`
- Create: `app/api/webhooks/stripe/route.ts`

- [ ] **Step 1: Create invoice creation API route**

File: `app/api/invoices/create/route.ts`

```typescript
import { NextRequest, NextResponse } from "next/server";
import { stripe } from "@/lib/stripe";
import { createServiceClient } from "@/lib/supabase/server";

export async function POST(request: NextRequest) {
  try {
    const supabase = await createServiceClient();
    const { customer_id, line_items, due_date, description } = await request.json();

    // Get customer
    const { data: customer, error: custError } = await supabase
      .from("customers")
      .select("*")
      .eq("id", customer_id)
      .single();

    if (custError || !customer) {
      return NextResponse.json({ error: "Customer not found" }, { status: 404 });
    }

    // Create or get Stripe customer
    let stripeCustomerId = customer.stripe_customer_id;
    if (!stripeCustomerId) {
      const stripeCustomer = await stripe.customers.create({
        email: customer.email,
        name: customer.name,
        phone: customer.phone || undefined,
        metadata: { supabase_id: customer.id },
      });
      stripeCustomerId = stripeCustomer.id;
      await supabase
        .from("customers")
        .update({ stripe_customer_id: stripeCustomerId })
        .eq("id", customer.id);
    }

    // Create Stripe invoice
    const invoice = await stripe.invoices.create({
      customer: stripeCustomerId,
      collection_method: "send_invoice",
      days_until_due: Math.max(1, Math.ceil((new Date(due_date).getTime() - Date.now()) / 86400000)),
      description,
    });

    // Add line items
    const totalCents = line_items.reduce(
      (sum: number, item: { quantity: number; unit_amount: number }) =>
        sum + item.quantity * item.unit_amount,
      0
    );

    for (const item of line_items) {
      await stripe.invoiceItems.create({
        customer: stripeCustomerId,
        invoice: invoice.id,
        description: item.description,
        quantity: item.quantity,
        unit_amount: item.unit_amount,
      });
    }

    // Save to Supabase
    const { data: dbInvoice, error: dbError } = await supabase
      .from("invoices")
      .insert({
        customer_id,
        stripe_invoice_id: invoice.id,
        amount: totalCents,
        status: "draft",
        description,
        line_items,
        due_date,
      })
      .select()
      .single();

    if (dbError) throw dbError;

    return NextResponse.json({ invoice: dbInvoice });
  } catch (error) {
    console.error("Invoice creation error:", error);
    return NextResponse.json({ error: "Failed to create invoice" }, { status: 500 });
  }
}
```

- [ ] **Step 2: Create invoice send API route**

File: `app/api/invoices/send/route.ts` — Takes invoice_id, looks up stripe_invoice_id, calls stripe.invoices.sendInvoice, updates local status to "sent", sends additional notification via Resend with portal link.

- [ ] **Step 3: Create invoice void API route**

File: `app/api/invoices/void/route.ts` — Takes invoice_id, calls stripe.invoices.voidInvoice, updates local status to "void".

- [ ] **Step 4: Create Stripe webhook handler**

File: `app/api/webhooks/stripe/route.ts`

```typescript
import { NextRequest, NextResponse } from "next/server";
import { stripe } from "@/lib/stripe";
import { createServiceClient } from "@/lib/supabase/server";
import Stripe from "stripe";

export async function POST(request: NextRequest) {
  const body = await request.text();
  const sig = request.headers.get("stripe-signature")!;

  let event: Stripe.Event;

  try {
    event = stripe.webhooks.constructEvent(
      body,
      sig,
      process.env.STRIPE_WEBHOOK_SECRET!
    );
  } catch {
    return NextResponse.json({ error: "Invalid signature" }, { status: 400 });
  }

  const supabase = await createServiceClient();

  switch (event.type) {
    case "invoice.paid": {
      const invoice = event.data.object as Stripe.Invoice;
      await supabase
        .from("invoices")
        .update({ status: "paid", paid_at: new Date().toISOString() })
        .eq("stripe_invoice_id", invoice.id);
      break;
    }
    case "invoice.sent": {
      const invoice = event.data.object as Stripe.Invoice;
      await supabase
        .from("invoices")
        .update({ status: "sent" })
        .eq("stripe_invoice_id", invoice.id);
      break;
    }
    case "invoice.voided": {
      const invoice = event.data.object as Stripe.Invoice;
      await supabase
        .from("invoices")
        .update({ status: "void" })
        .eq("stripe_invoice_id", invoice.id);
      break;
    }
  }

  return NextResponse.json({ received: true });
}
```

- [ ] **Step 5: Commit Stripe integration**

```bash
git add app/api/invoices/ app/api/webhooks/
git commit -m "feat: Stripe invoicing API routes and webhook handler"
```

---

## Task 8: Document Signing System

**Files:**
- Create: `app/api/documents/create/route.ts`
- Create: `app/api/documents/upload/route.ts`
- Create: `app/api/documents/send/route.ts`
- Create: `app/api/documents/sign/route.ts`
- Create: `app/(portal)/portal/documents/sign/[token]/page.tsx`
- Create: `components/signing/signature-pad.tsx`
- Create: `components/signing/document-viewer.tsx`

- [ ] **Step 1: Create SignaturePad component**

File: `components/signing/signature-pad.tsx`

```tsx
"use client";

import { useRef, useState, useEffect } from "react";
import { RotateCcw } from "lucide-react";

type SignaturePadProps = {
  onSign: (signatureData: string) => void;
  disabled?: boolean;
};

export function SignaturePad({ onSign, disabled }: SignaturePadProps) {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const [isDrawing, setIsDrawing] = useState(false);
  const [hasSignature, setHasSignature] = useState(false);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    // Set canvas size
    const rect = canvas.getBoundingClientRect();
    canvas.width = rect.width * 2;
    canvas.height = rect.height * 2;
    ctx.scale(2, 2);
    ctx.strokeStyle = "#0f172a";
    ctx.lineWidth = 2;
    ctx.lineCap = "round";
    ctx.lineJoin = "round";
  }, []);

  function getPosition(e: React.MouseEvent | React.TouchEvent) {
    const canvas = canvasRef.current!;
    const rect = canvas.getBoundingClientRect();
    if ("touches" in e) {
      return {
        x: e.touches[0].clientX - rect.left,
        y: e.touches[0].clientY - rect.top,
      };
    }
    return { x: e.clientX - rect.left, y: e.clientY - rect.top };
  }

  function startDrawing(e: React.MouseEvent | React.TouchEvent) {
    if (disabled) return;
    const ctx = canvasRef.current?.getContext("2d");
    if (!ctx) return;
    const pos = getPosition(e);
    ctx.beginPath();
    ctx.moveTo(pos.x, pos.y);
    setIsDrawing(true);
    setHasSignature(true);
  }

  function draw(e: React.MouseEvent | React.TouchEvent) {
    if (!isDrawing || disabled) return;
    e.preventDefault();
    const ctx = canvasRef.current?.getContext("2d");
    if (!ctx) return;
    const pos = getPosition(e);
    ctx.lineTo(pos.x, pos.y);
    ctx.stroke();
  }

  function stopDrawing() {
    setIsDrawing(false);
  }

  function clear() {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext("2d");
    if (!ctx) return;
    ctx.clearRect(0, 0, canvas.width, canvas.height);
    setHasSignature(false);
  }

  function submit() {
    const canvas = canvasRef.current;
    if (!canvas || !hasSignature) return;
    onSign(canvas.toDataURL("image/png"));
  }

  return (
    <div className="space-y-3">
      <div className="flex items-center justify-between">
        <label className="text-sm font-medium text-gray-700">
          Draw your signature below
        </label>
        <button
          type="button"
          onClick={clear}
          className="text-sm text-gray-500 hover:text-gray-700 flex items-center gap-1"
        >
          <RotateCcw className="h-3.5 w-3.5" />
          Clear
        </button>
      </div>
      <canvas
        ref={canvasRef}
        className="w-full h-32 border-2 border-dashed border-gray-300 rounded-lg cursor-crosshair bg-white touch-none"
        onMouseDown={startDrawing}
        onMouseMove={draw}
        onMouseUp={stopDrawing}
        onMouseLeave={stopDrawing}
        onTouchStart={startDrawing}
        onTouchMove={draw}
        onTouchEnd={stopDrawing}
      />
      <p className="text-xs text-gray-400 text-center">
        Use your mouse or finger to sign
      </p>
      {hasSignature && (
        <button
          type="button"
          onClick={submit}
          disabled={disabled}
          className="btn-primary w-full disabled:opacity-50"
        >
          {disabled ? "Submitting..." : "Apply Signature"}
        </button>
      )}
    </div>
  );
}
```

- [ ] **Step 2: Create DocumentViewer component**

File: `components/signing/document-viewer.tsx`

```tsx
type DocumentViewerProps = {
  contentHtml?: string | null;
  filePath?: string | null;
};

export function DocumentViewer({ contentHtml, filePath }: DocumentViewerProps) {
  if (contentHtml) {
    return (
      <div
        className="prose prose-sm max-w-none bg-white p-8 rounded-lg border border-gray-200 shadow-sm"
        dangerouslySetInnerHTML={{ __html: contentHtml }}
      />
    );
  }

  if (filePath) {
    return (
      <div className="bg-white rounded-lg border border-gray-200 shadow-sm overflow-hidden">
        <iframe
          src={filePath}
          className="w-full h-[600px]"
          title="Document"
        />
      </div>
    );
  }

  return (
    <div className="text-center py-12 text-gray-500">
      No document content available.
    </div>
  );
}
```

- [ ] **Step 3: Create document signing page (token-based, no auth)**

File: `app/(portal)/portal/documents/sign/[token]/page.tsx` — Server component that looks up document by access_token. Updates status to "viewed" if currently "sent". Renders DocumentViewer with the document content. Below it, renders the signing form with: signer name input, signer email input, consent checkbox ("I agree that this electronic signature is legally binding"), and SignaturePad component. On submit, calls /api/documents/sign endpoint. Shows success state after signing. Includes banner offering account creation.

- [ ] **Step 4: Create document API routes**

File: `app/api/documents/create/route.ts` — Takes customer_id, template_id, and optional field overrides. Fetches template, replaces placeholders with customer data, creates document record with generated access_token.

File: `app/api/documents/upload/route.ts` — Takes customer_id, type, title, and file upload. Stores file in Supabase Storage, creates document record.

File: `app/api/documents/send/route.ts` — Takes document_id, updates status to "sent", sends email via Resend with signing link.

File: `app/api/documents/sign/route.ts`

```typescript
import { NextRequest, NextResponse } from "next/server";
import { createServiceClient } from "@/lib/supabase/server";
import { resend } from "@/lib/resend";

export async function POST(request: NextRequest) {
  try {
    const supabase = await createServiceClient();
    const { access_token, signer_name, signer_email, signature_data } =
      await request.json();

    // Find document by token
    const { data: doc, error: docError } = await supabase
      .from("documents")
      .select("*, customers(*)")
      .eq("access_token", access_token)
      .single();

    if (docError || !doc) {
      return NextResponse.json({ error: "Document not found" }, { status: 404 });
    }

    if (doc.status === "signed") {
      return NextResponse.json(
        { error: "Document already signed" },
        { status: 400 }
      );
    }

    // Capture signature
    const ip = request.headers.get("x-forwarded-for") || request.headers.get("x-real-ip") || "unknown";
    const userAgent = request.headers.get("user-agent") || "unknown";

    const { error: sigError } = await supabase.from("signatures").insert({
      document_id: doc.id,
      signer_name,
      signer_email,
      signature_data,
      ip_address: ip,
      user_agent: userAgent,
    });

    if (sigError) throw sigError;

    // Update document status
    await supabase
      .from("documents")
      .update({ status: "signed", signed_at: new Date().toISOString() })
      .eq("id", doc.id);

    // Notify admin
    await resend.emails.send({
      from: process.env.RESEND_FROM_EMAIL!,
      to: process.env.ADMIN_EMAIL!,
      subject: `Document Signed: ${doc.title}`,
      html: `
        <h2>Document Signed</h2>
        <p><strong>Document:</strong> ${doc.title}</p>
        <p><strong>Signed by:</strong> ${signer_name} (${signer_email})</p>
        <p><strong>Customer:</strong> ${doc.customers?.name}</p>
        <p><strong>Signed at:</strong> ${new Date().toLocaleString()}</p>
      `,
    });

    return NextResponse.json({ success: true });
  } catch (error) {
    console.error("Signing error:", error);
    return NextResponse.json({ error: "Failed to sign document" }, { status: 500 });
  }
}
```

- [ ] **Step 5: Commit document signing system**

```bash
git add components/signing/ app/api/documents/ app/(portal)/portal/documents/
git commit -m "feat: document signing system with signature pad, viewer, and API routes"
```

---

## Task 9: Customer Portal

**Files:**
- Create: `app/(portal)/portal/layout.tsx`
- Create: `app/(portal)/portal/page.tsx`
- Create: `app/(portal)/portal/invoices/page.tsx`
- Create: `app/(portal)/portal/invoices/view/[token]/page.tsx`
- Create: `app/(portal)/portal/documents/page.tsx`
- Create: `app/(portal)/portal/settings/page.tsx`

- [ ] **Step 1: Create portal layout**

Clean layout with simple top nav: logo, Dashboard, Invoices, Documents, Settings, Sign Out. No sidebar (simpler for customers). Show customer name in top right.

- [ ] **Step 2: Create portal dashboard**

Overview page showing: count of unpaid invoices, count of pending documents, recent activity list. Quick links to invoices and documents sections.

- [ ] **Step 3: Create portal invoices page**

List of all customer's invoices with status badges (draft=gray, sent=blue, paid=green, void=red), amount, description, due date. "Pay Now" button on unpaid invoices links to Stripe hosted invoice URL.

- [ ] **Step 4: Create token-based invoice view page**

File: `app/(portal)/portal/invoices/view/[token]/page.tsx` — No auth required. Looks up invoice by a token mechanism (can use invoice ID with a verification param). Shows invoice details and "Pay Now" button linking to Stripe. Includes account creation banner.

- [ ] **Step 5: Create portal documents page**

List of all customer's documents with type badge, title, status, dates. Click to view signed document with signature image.

- [ ] **Step 6: Create portal settings page**

Form to update name, email, phone. Uses Supabase auth updateUser for email changes.

- [ ] **Step 7: Commit customer portal**

```bash
git add app/(portal)/
git commit -m "feat: customer portal with dashboard, invoices, documents, and settings"
```

---

## Task 10: Email Templates

**Files:**
- Create: `lib/email/templates.ts`
- Create: `lib/email/base-layout.ts`

- [ ] **Step 1: Create base email layout**

File: `lib/email/base-layout.ts`

```typescript
export function emailLayout(content: string): string {
  return `
<!DOCTYPE html>
<html>
<head>
  <meta charset="utf-8">
  <meta name="viewport" content="width=device-width, initial-scale=1.0">
</head>
<body style="margin: 0; padding: 0; background-color: #f0f7ff; font-family: -apple-system, BlinkMacSystemFont, 'Segoe UI', sans-serif;">
  <table width="100%" cellpadding="0" cellspacing="0" style="max-width: 600px; margin: 0 auto; padding: 40px 20px;">
    <tr>
      <td>
        <!-- Header -->
        <table width="100%" cellpadding="0" cellspacing="0" style="margin-bottom: 24px;">
          <tr>
            <td style="text-align: center; padding: 20px 0;">
              <span style="font-size: 20px; font-weight: 700; color: #0f172a; letter-spacing: -0.5px;">
                SHIELDED <span style="color: #2563eb;">SOLUTIONS</span>
              </span>
            </td>
          </tr>
        </table>

        <!-- Content -->
        <table width="100%" cellpadding="0" cellspacing="0" style="background: white; border-radius: 12px; border: 1px solid #e5e7eb;">
          <tr>
            <td style="padding: 32px;">
              ${content}
            </td>
          </tr>
        </table>

        <!-- Footer -->
        <table width="100%" cellpadding="0" cellspacing="0" style="margin-top: 24px;">
          <tr>
            <td style="text-align: center; color: #94a3b8; font-size: 12px; padding: 20px 0;">
              <p style="margin: 0;">Shielded Solutions | Licensed &amp; Insured</p>
              <p style="margin: 4px 0 0;">info@shielded.solutions</p>
            </td>
          </tr>
        </table>
      </td>
    </tr>
  </table>
</body>
</html>`;
}
```

- [ ] **Step 2: Create email template functions**

File: `lib/email/templates.ts`

```typescript
import { emailLayout } from "./base-layout";
import { formatCurrency, formatDate } from "@/lib/utils";

export function invoiceSentEmail(params: {
  customerName: string;
  amount: number;
  dueDate: string;
  description: string;
  payUrl: string;
}) {
  return emailLayout(`
    <h2 style="margin: 0 0 16px; color: #0f172a; font-size: 20px;">You have a new invoice</h2>
    <p style="color: #64748b; margin: 0 0 24px; line-height: 1.6;">
      Hi ${params.customerName}, a new invoice has been created for you.
    </p>
    <table width="100%" cellpadding="0" cellspacing="0" style="margin-bottom: 24px; background: #f8fafc; border-radius: 8px; padding: 16px;">
      <tr>
        <td style="padding: 8px 16px;">
          <p style="margin: 0; color: #64748b; font-size: 13px;">Amount Due</p>
          <p style="margin: 4px 0 0; color: #0f172a; font-size: 24px; font-weight: 700;">${formatCurrency(params.amount)}</p>
        </td>
        <td style="padding: 8px 16px; text-align: right;">
          <p style="margin: 0; color: #64748b; font-size: 13px;">Due Date</p>
          <p style="margin: 4px 0 0; color: #0f172a; font-size: 16px; font-weight: 600;">${formatDate(params.dueDate)}</p>
        </td>
      </tr>
    </table>
    <p style="color: #64748b; margin: 0 0 24px; font-size: 14px;">${params.description}</p>
    <table width="100%" cellpadding="0" cellspacing="0">
      <tr>
        <td style="text-align: center;">
          <a href="${params.payUrl}" style="display: inline-block; padding: 12px 32px; background: #2563eb; color: white; text-decoration: none; border-radius: 8px; font-weight: 600; font-size: 14px;">
            Pay Invoice
          </a>
        </td>
      </tr>
    </table>
  `);
}

export function documentSigningEmail(params: {
  customerName: string;
  documentTitle: string;
  documentType: string;
  signUrl: string;
}) {
  const typeLabel =
    params.documentType === "msa"
      ? "Master Service Agreement"
      : params.documentType === "installation"
      ? "Installation Agreement"
      : "Monitoring Agreement";

  return emailLayout(`
    <h2 style="margin: 0 0 16px; color: #0f172a; font-size: 20px;">Please review and sign your document</h2>
    <p style="color: #64748b; margin: 0 0 24px; line-height: 1.6;">
      Hi ${params.customerName}, we have a ${typeLabel.toLowerCase()} ready for your review and signature.
    </p>
    <table width="100%" cellpadding="0" cellspacing="0" style="margin-bottom: 24px; background: #f8fafc; border-radius: 8px;">
      <tr>
        <td style="padding: 16px;">
          <p style="margin: 0; color: #64748b; font-size: 13px;">Document</p>
          <p style="margin: 4px 0 0; color: #0f172a; font-size: 16px; font-weight: 600;">${params.documentTitle}</p>
          <p style="margin: 4px 0 0; color: #64748b; font-size: 13px;">${typeLabel}</p>
        </td>
      </tr>
    </table>
    <table width="100%" cellpadding="0" cellspacing="0">
      <tr>
        <td style="text-align: center;">
          <a href="${params.signUrl}" style="display: inline-block; padding: 12px 32px; background: #2563eb; color: white; text-decoration: none; border-radius: 8px; font-weight: 600; font-size: 14px;">
            Review &amp; Sign Document
          </a>
        </td>
      </tr>
    </table>
    <p style="color: #94a3b8; font-size: 12px; margin: 24px 0 0; text-align: center;">
      This link is unique to you. Do not share it with others.
    </p>
  `);
}

export function documentSignedAdminEmail(params: {
  documentTitle: string;
  customerName: string;
  signerName: string;
  signerEmail: string;
  signedAt: string;
}) {
  return emailLayout(`
    <h2 style="margin: 0 0 16px; color: #0f172a; font-size: 20px;">Document Signed</h2>
    <p style="color: #64748b; margin: 0 0 24px; line-height: 1.6;">
      A document has been signed and is ready for your records.
    </p>
    <table width="100%" cellpadding="0" cellspacing="0" style="margin-bottom: 24px; background: #f8fafc; border-radius: 8px;">
      <tr>
        <td style="padding: 16px;">
          <p style="margin: 0 0 8px;"><strong style="color: #0f172a;">Document:</strong> <span style="color: #64748b;">${params.documentTitle}</span></p>
          <p style="margin: 0 0 8px;"><strong style="color: #0f172a;">Customer:</strong> <span style="color: #64748b;">${params.customerName}</span></p>
          <p style="margin: 0 0 8px;"><strong style="color: #0f172a;">Signed by:</strong> <span style="color: #64748b;">${params.signerName} (${params.signerEmail})</span></p>
          <p style="margin: 0;"><strong style="color: #0f172a;">Signed at:</strong> <span style="color: #64748b;">${formatDate(params.signedAt)}</span></p>
        </td>
      </tr>
    </table>
  `);
}

export function welcomeEmail(params: { customerName: string; portalUrl: string }) {
  return emailLayout(`
    <h2 style="margin: 0 0 16px; color: #0f172a; font-size: 20px;">Welcome to your Shielded Solutions portal</h2>
    <p style="color: #64748b; margin: 0 0 24px; line-height: 1.6;">
      Hi ${params.customerName}, your account has been created. You can now access all your invoices, documents, and account details in one place.
    </p>
    <table width="100%" cellpadding="0" cellspacing="0">
      <tr>
        <td style="text-align: center;">
          <a href="${params.portalUrl}" style="display: inline-block; padding: 12px 32px; background: #2563eb; color: white; text-decoration: none; border-radius: 8px; font-weight: 600; font-size: 14px;">
            Go to Your Portal
          </a>
        </td>
      </tr>
    </table>
  `);
}
```

- [ ] **Step 3: Commit email templates**

```bash
git add lib/email/
git commit -m "feat: branded email templates for invoices, signing, and notifications"
```

---

## Task 11: Client Handoff Document

**Files:**
- Create: `docs/NEXT-STEPS.md`

- [ ] **Step 1: Write plain-language handoff document**

File: `docs/NEXT-STEPS.md` — Written for a non-technical person. Covers:

1. **What you have** (brief overview of the system)
2. **Setting up Supabase** (create account at supabase.com, create project, run migrations, get API keys)
3. **Setting up Stripe** (create account, get API keys, set up webhook endpoint)
4. **Setting up Resend** (create account, verify domain, get API key)
5. **Setting up Vercel** (create account, import GitHub repo, add environment variables, deploy)
6. **Setting up Cal.com** (create account, create "Free Security Assessment" event, get embed link)
7. **Pointing your domain** (update DNS records for shielded.solutions to Vercel)
8. **Creating your admin account** (sign up through the app, update role in Supabase dashboard)
9. **Day-to-day operations** (how to create invoices, send documents, manage customers)
10. **Updating your website content** (where to find and edit text, images, and templates)
11. **Getting help** (contact Sean for technical issues, Supabase/Stripe/Vercel support for service issues)

Use short sentences, numbered steps, and screenshots placeholders. No jargon. No "--" dashes.

- [ ] **Step 2: Commit handoff document**

```bash
git add docs/NEXT-STEPS.md
git commit -m "docs: client handoff guide for independent setup and operation"
```

---

## Task 12: Polish, SEO, and Final Review

**Files:**
- Create: `app/robots.ts`
- Create: `app/sitemap.ts`
- Create: `public/favicon.ico` (placeholder)
- Modify: various pages for final copy review

- [ ] **Step 1: Create robots.txt and sitemap**

File: `app/robots.ts`

```typescript
import { MetadataRoute } from "next";

export default function robots(): MetadataRoute.Robots {
  return {
    rules: {
      userAgent: "*",
      allow: "/",
      disallow: ["/admin/", "/portal/", "/api/"],
    },
    sitemap: "https://shielded.solutions/sitemap.xml",
  };
}
```

File: `app/sitemap.ts`

```typescript
import { MetadataRoute } from "next";

export default function sitemap(): MetadataRoute.Sitemap {
  const baseUrl = "https://shielded.solutions";

  return [
    { url: baseUrl, lastModified: new Date(), changeFrequency: "monthly", priority: 1 },
    { url: `${baseUrl}/services`, lastModified: new Date(), changeFrequency: "monthly", priority: 0.9 },
    { url: `${baseUrl}/about`, lastModified: new Date(), changeFrequency: "monthly", priority: 0.7 },
    { url: `${baseUrl}/service-area`, lastModified: new Date(), changeFrequency: "monthly", priority: 0.7 },
    { url: `${baseUrl}/reviews`, lastModified: new Date(), changeFrequency: "weekly", priority: 0.8 },
    { url: `${baseUrl}/contact`, lastModified: new Date(), changeFrequency: "monthly", priority: 0.8 },
    { url: `${baseUrl}/book`, lastModified: new Date(), changeFrequency: "monthly", priority: 0.9 },
  ];
}
```

- [ ] **Step 2: Review all copy for human tone**

Go through every page and ensure: no "--" dashes, natural sentence structures, benefit-focused language, no AI-sounding patterns. Service descriptions should read like a knowledgeable professional explaining their work, not a brochure.

- [ ] **Step 3: Create .gitignore**

```gitignore
node_modules/
.next/
.env.local
.env*.local
.superpowers/
*.tsbuildinfo
next-env.d.ts
```

- [ ] **Step 4: Final commit and push to GitHub**

```bash
git add -A
git commit -m "feat: SEO, sitemap, robots, and final polish"
gh repo create sean-iam/shielded-solutions --public --source=. --push
```

- [ ] **Step 5: Verify build succeeds**

```bash
npm run build
```

Fix any TypeScript or build errors. Commit fixes.
