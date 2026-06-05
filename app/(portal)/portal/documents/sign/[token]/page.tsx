import { notFound } from "next/navigation";
import { createServiceClient } from "@/lib/supabase/server";
import { DocumentViewer } from "@/components/signing/document-viewer";
import type {
  CustomerRow,
  DocumentRow,
  SignatureRow,
} from "@/types/database";
import type { SignatureRecord } from "@/lib/signing/legal-doc";

export const dynamic = "force-dynamic";

export default async function DocumentSignPage({
  params,
}: {
  params: Promise<{ token: string }>;
}) {
  const { token } = await params;

  const supabase = await createServiceClient();
  const { data: documentRaw } = await supabase
    .from("documents")
    .select("*, customers(*)")
    .eq("access_token", token)
    .single();

  if (!documentRaw) notFound();

  const document = documentRaw as DocumentRow & { customers: CustomerRow };
  const customer = document.customers;

  // Mark as viewed once, on first open.
  if (document.status === "sent") {
    await supabase
      .from("documents")
      .update({ status: "viewed", viewed_at: new Date().toISOString() })
      .eq("id", document.id);
  }

  const { data: signaturesRaw } = await supabase
    .from("signatures")
    .select("*")
    .eq("document_id", document.id);

  const signatures = (signaturesRaw ?? []) as SignatureRow[];
  const provider = toRecord(signatures.find((s) => s.role === "provider"));
  const client = toRecord(signatures.find((s) => s.role === "client"));

  return (
    <div className="bcn min-h-screen bg-[var(--color-base)]">
      <div className="mx-auto max-w-4xl px-4 py-12">
        <div className="no-print mb-6">
          <h1 className="text-2xl font-bold text-ink">{document.title}</h1>
          <p className="mt-1 text-sm text-ink-muted">
            Please review the document below. You can sign your block inline when
            you&apos;re ready.
          </p>
        </div>

        <DocumentViewer
          documentId={document.id}
          contentHtml={document.content_html ?? ""}
          clientLabel={customer.company || customer.name}
          canSignAs="client"
          provider={provider}
          client={client}
          signPayload={{ access_token: token }}
        />

        {document.content_hash && (
          <p className="print-footer mt-6 text-center text-xs text-ink-faint">
            Document ID: <code>{document.id}</code> · Content hash:{" "}
            <code>{document.content_hash}</code>
          </p>
        )}
      </div>
    </div>
  );
}

function toRecord(sig: SignatureRow | undefined): SignatureRecord | null {
  if (!sig) return null;
  return {
    role: sig.role,
    signer_name: sig.signer_name,
    signer_title: sig.signer_title,
    signer_email: sig.signer_email,
    signed_at: sig.signed_at,
    ip_address: sig.ip_address,
  };
}
