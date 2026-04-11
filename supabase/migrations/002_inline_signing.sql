-- Inline signing: mutual-signature model
-- Both provider (Shielded) and client sign the same document via role-gated
-- signature rows in public.signatures. documents.status progresses:
-- draft -> sent -> partially_signed -> signed.

-- ---------------------------------------------------------------------------
-- signatures: add role column, loosen NOT NULL on legacy draw-pad fields
-- ---------------------------------------------------------------------------
alter table public.signatures
  add column if not exists role text not null default 'client'
    check (role in ('provider', 'client'));

alter table public.signatures
  add column if not exists signer_title text;

-- Typed-name signing does not need email or data-url drawings. Make the
-- legacy fields optional so providers and tokenless clients can sign.
alter table public.signatures
  alter column signer_email drop not null;
alter table public.signatures
  alter column signature_data drop not null;

-- One signature per role per document (prevents double-signing)
create unique index if not exists uniq_signatures_doc_role
  on public.signatures (document_id, role);

-- Drop the old default now that existing rows are populated
alter table public.signatures
  alter column role drop default;

-- ---------------------------------------------------------------------------
-- documents: add partially_signed status, content_hash, provider_signed_at
-- ---------------------------------------------------------------------------
alter table public.documents
  drop constraint if exists documents_status_check;

alter table public.documents
  add constraint documents_status_check
    check (status in ('draft', 'sent', 'viewed', 'partially_signed', 'signed'));

alter table public.documents
  add column if not exists content_hash text;

alter table public.documents
  add column if not exists provider_signed_at timestamptz;

-- ---------------------------------------------------------------------------
-- RLS updates
-- ---------------------------------------------------------------------------
-- Customers can read their own provider signatures (needed to see the
-- "signed by Shielded" stamp on their portal view). The existing
-- "Customers can read own signatures" policy already handles signatures on
-- documents they own, so no change needed here.

-- Allow customers to create their own client-side signature via the API
-- (the API runs under service role but we keep the policy explicit for
-- future non-service-role writes):
drop policy if exists "Customers can insert own signatures" on public.signatures;
create policy "Customers can insert own signatures"
  on public.signatures for insert
  to authenticated
  with check (
    role = 'client'
    and document_id in (
      select d.id from public.documents d
      join public.customers c on c.id = d.customer_id
      where c.auth_user_id = auth.uid()
    )
  );
