import Link from "next/link";
import { notFound, redirect } from "next/navigation";
import { ArrowLeft } from "lucide-react";
import { createClient } from "@/lib/supabase/server";
import { DocumentViewer } from "@/components/signing/document-viewer";
import type {
  CustomerRow,
  DocumentRow,
  SignatureRow,
} from "@/types/database";
import type { SignatureRecord } from "@/lib/signing/legal-doc";

export const dynamic = "force-dynamic";

type PageProps = {
  params: Promise<{ id: string }>;
};

export default async function AdminDocumentDetailPage({ params }: PageProps) {
  const { id } = await params;
  const supabase = await createClient();

  const {
    data: { user },
  } = await supabase.auth.getUser();
  if (!user || user.user_metadata?.role !== "admin") {
    redirect("/login");
  }

  const { data: documentRaw } = await supabase
    .from("documents")
    .select("*, customers(*)")
    .eq("id", id)
    .single();

  if (!documentRaw) notFound();

  const document = documentRaw as DocumentRow & { customers: CustomerRow };
  const customer = document.customers;

  const { data: signaturesRaw } = await supabase
    .from("signatures")
    .select("*")
    .eq("document_id", id);

  const signatures = (signaturesRaw ?? []) as SignatureRow[];
  const provider = toRecord(signatures.find((s) => s.role === "provider"));
  const client = toRecord(signatures.find((s) => s.role === "client"));

  return (
    <div>
      <Link
        href="/admin/documents"
        className="no-print inline-flex items-center gap-1.5 text-sm text-gray-500 hover:text-charcoal"
      >
        <ArrowLeft className="h-4 w-4" />
        Back to Documents
      </Link>

      <h1 className="no-print mt-4 text-2xl font-bold text-charcoal">
        {document.title}
      </h1>
      <p className="no-print mt-1 text-sm text-gray-500">
        Customer: {customer.name}
        {customer.company ? ` · ${customer.company}` : ""}
      </p>

      <div className="mt-6">
        <DocumentViewer
          documentId={document.id}
          contentHtml={document.content_html ?? ""}
          clientLabel={customer.company || customer.name}
          canSignAs="provider"
          provider={provider}
          client={client}
        />
      </div>

      {document.content_hash && (
        <p className="print-footer mt-6 text-xs text-gray-400">
          Document ID: <code>{document.id}</code> · Content hash:{" "}
          <code>{document.content_hash}</code>
        </p>
      )}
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
