import { notFound } from "next/navigation";
import { createServiceClient } from "@/lib/supabase/server";
import { DocumentViewer } from "@/components/signing/document-viewer";
import { formatDate } from "@/lib/utils";
import { CheckCircle } from "lucide-react";
import type { DocumentRow, SignatureRow } from "@/types/database";
import { SigningForm } from "./signing-form";

export default async function DocumentSignPage({
  params,
}: {
  params: Promise<{ token: string }>;
}) {
  const { token } = await params;

  const supabase = await createServiceClient();
  const { data: document } = await supabase
    .from("documents")
    .select("*, customers(name, email)")
    .eq("access_token", token)
    .single<DocumentRow & { customers: { name: string; email: string } }>();

  if (!document) notFound();

  // If sent, update to viewed
  if (document.status === "sent") {
    await supabase
      .from("documents")
      .update({ status: "viewed", viewed_at: new Date().toISOString() })
      .eq("id", document.id);
  }

  // If signed, fetch signature
  let signature: SignatureRow | null = null;
  if (document.status === "signed") {
    const { data } = await supabase
      .from("signatures")
      .select("*")
      .eq("document_id", document.id)
      .single<SignatureRow>();
    signature = data;
  }

  // Already signed view
  if (document.status === "signed" && signature) {
    return (
      <div className="mx-auto max-w-3xl px-4 py-12">
        <div className="mb-8 rounded-xl border border-green-200 bg-green-50 p-6 text-center">
          <CheckCircle className="mx-auto mb-3 h-10 w-10 text-green-600" />
          <h1 className="text-xl font-bold text-charcoal">
            Document Signed
          </h1>
          <p className="mt-1 text-sm text-gray-600">
            This document was signed by {signature.signer_name} on{" "}
            {formatDate(signature.signed_at)}.
          </p>
          {signature.signature_data && (
            <div className="mx-auto mt-4 max-w-xs rounded-lg border border-gray-200 bg-white p-4">
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img
                src={signature.signature_data}
                alt="Signature"
                className="w-full"
              />
            </div>
          )}
        </div>

        <DocumentViewer
          contentHtml={document.content_html}
          filePath={document.file_path}
        />
      </div>
    );
  }

  // Unsigned view
  return (
    <div className="mx-auto max-w-3xl px-4 py-12">
      <div className="mb-6">
        <h1 className="text-2xl font-bold text-charcoal">{document.title}</h1>
        <p className="mt-1 text-sm text-gray-500">
          Please review the document below and sign at the bottom.
        </p>
      </div>

      <div className="mb-8">
        <DocumentViewer
          contentHtml={document.content_html}
          filePath={document.file_path}
        />
      </div>

      <SigningForm
        accessToken={token}
        defaultName={document.customers?.name || ""}
        defaultEmail={document.customers?.email || ""}
      />
    </div>
  );
}
