-- Shielded Solutions database schema
-- Customers, invoices, documents, signatures

-- =============================================================================
-- CUSTOMERS
-- =============================================================================
create table public.customers (
  id uuid primary key default gen_random_uuid(),
  email text unique not null,
  name text not null,
  company text,
  phone text,
  address text,
  stripe_customer_id text,
  auth_user_id uuid references auth.users(id) on delete set null,
  created_at timestamptz not null default now()
);

create index idx_customers_email on public.customers(email);
create index idx_customers_auth_user on public.customers(auth_user_id);
create index idx_customers_stripe on public.customers(stripe_customer_id);

-- =============================================================================
-- INVOICES
-- =============================================================================
create table public.invoices (
  id uuid primary key default gen_random_uuid(),
  customer_id uuid not null references public.customers(id) on delete cascade,
  stripe_invoice_id text,
  amount integer not null default 0,
  status text not null default 'draft'
    check (status in ('draft', 'sent', 'paid', 'void')),
  description text,
  line_items jsonb default '[]'::jsonb,
  due_date date,
  paid_at timestamptz,
  created_at timestamptz not null default now()
);

create index idx_invoices_customer on public.invoices(customer_id);
create index idx_invoices_status on public.invoices(status);
create index idx_invoices_stripe on public.invoices(stripe_invoice_id);

-- =============================================================================
-- DOCUMENT TEMPLATES
-- =============================================================================
create table public.document_templates (
  id uuid primary key default gen_random_uuid(),
  type text not null
    check (type in ('msa', 'installation', 'monitoring')),
  name text not null,
  content_html text not null,
  version integer not null default 1,
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);

-- =============================================================================
-- DOCUMENTS
-- =============================================================================
create table public.documents (
  id uuid primary key default gen_random_uuid(),
  customer_id uuid not null references public.customers(id) on delete cascade,
  type text not null,
  title text not null,
  source text not null default 'template'
    check (source in ('template', 'upload')),
  content_html text,
  file_path text,
  status text not null default 'draft'
    check (status in ('draft', 'sent', 'viewed', 'signed')),
  access_token text unique default encode(gen_random_bytes(32), 'hex'),
  sent_at timestamptz,
  viewed_at timestamptz,
  signed_at timestamptz,
  created_at timestamptz not null default now()
);

create index idx_documents_customer on public.documents(customer_id);
create index idx_documents_access_token on public.documents(access_token);
create index idx_documents_status on public.documents(status);

-- =============================================================================
-- SIGNATURES
-- =============================================================================
create table public.signatures (
  id uuid primary key default gen_random_uuid(),
  document_id uuid not null references public.documents(id) on delete cascade,
  signer_name text not null,
  signer_email text not null,
  signature_data text not null,
  ip_address text,
  user_agent text,
  signed_at timestamptz not null default now()
);

create index idx_signatures_document on public.signatures(document_id);
create index idx_signatures_email on public.signatures(signer_email);

-- =============================================================================
-- STORAGE BUCKET
-- =============================================================================
insert into storage.buckets (id, name, public)
values ('documents', 'documents', false);

-- =============================================================================
-- ROW LEVEL SECURITY
-- =============================================================================

alter table public.customers enable row level security;
alter table public.invoices enable row level security;
alter table public.document_templates enable row level security;
alter table public.documents enable row level security;
alter table public.signatures enable row level security;

-- Helper: check if the current user is an admin
create or replace function public.is_admin()
returns boolean
language sql
stable
security definer
as $$
  select coalesce(
    (auth.jwt() -> 'user_metadata' ->> 'role') = 'admin',
    false
  );
$$;

-- CUSTOMERS policies
create policy "Admin full access to customers"
  on public.customers for all
  using (public.is_admin())
  with check (public.is_admin());

create policy "Customers can read own record"
  on public.customers for select
  using (auth.uid() = auth_user_id);

-- INVOICES policies
create policy "Admin full access to invoices"
  on public.invoices for all
  using (public.is_admin())
  with check (public.is_admin());

create policy "Customers can read own invoices"
  on public.invoices for select
  using (
    customer_id in (
      select id from public.customers where auth_user_id = auth.uid()
    )
  );

-- DOCUMENT TEMPLATES policies
create policy "Admin full access to document_templates"
  on public.document_templates for all
  using (public.is_admin())
  with check (public.is_admin());

create policy "Authenticated users can read templates"
  on public.document_templates for select
  using (auth.role() = 'authenticated');

-- DOCUMENTS policies
create policy "Admin full access to documents"
  on public.documents for all
  using (public.is_admin())
  with check (public.is_admin());

create policy "Customers can read own documents"
  on public.documents for select
  using (
    customer_id in (
      select id from public.customers where auth_user_id = auth.uid()
    )
  );

-- SIGNATURES policies
create policy "Admin full access to signatures"
  on public.signatures for all
  using (public.is_admin())
  with check (public.is_admin());

create policy "Customers can read own signatures"
  on public.signatures for select
  using (
    document_id in (
      select d.id from public.documents d
      join public.customers c on c.id = d.customer_id
      where c.auth_user_id = auth.uid()
    )
  );

-- STORAGE policies for documents bucket
create policy "Admin full access to document storage"
  on storage.objects for all
  using (bucket_id = 'documents' and public.is_admin())
  with check (bucket_id = 'documents' and public.is_admin());

create policy "Customers can read own document files"
  on storage.objects for select
  using (
    bucket_id = 'documents'
    and (storage.foldername(name))[1] in (
      select id::text from public.customers where auth_user_id = auth.uid()
    )
  );
