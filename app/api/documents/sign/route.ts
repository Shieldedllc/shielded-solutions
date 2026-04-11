import { NextRequest, NextResponse } from "next/server";
import { createHash } from "crypto";
import { createClient, createServiceClient } from "@/lib/supabase/server";
import { resend } from "@/lib/resend";
import { documentSignedAdminEmail } from "@/lib/email/templates";
import type {
  CustomerRow,
  DocumentRow,
  DocumentStatus,
  SignatureRow,
  SignerRole,
} from "@/types/database";
import {
  renderSignedGridHtml,
  substituteSignatureGrid,
  type SignatureRecord,
} from "@/lib/signing/legal-doc";

const ADMIN_EMAIL = process.env.ADMIN_EMAIL || "admin@shielded.solutions";

type SignBody = {
  document_id?: string;
  role?: SignerRole;
  signer_name?: string;
  signer_title?: string | null;
  access_token?: string;
};

export async function POST(request: NextRequest) {
  let body: SignBody;
  try {
    body = (await request.json()) as SignBody;
  } catch {
    return NextResponse.json(
      { error: "Invalid JSON body." },
      { status: 400 }
    );
  }

  const { document_id, role, signer_name, signer_title, access_token } = body;

  if (!document_id || !role || !signer_name) {
    return NextResponse.json(
      { error: "Missing required fields: document_id, role, signer_name." },
      { status: 400 }
    );
  }
  if (role !== "provider" && role !== "client") {
    return NextResponse.json(
      { error: "Invalid role." },
      { status: 400 }
    );
  }

  // Auth: we need to know WHO the caller is to enforce role-gating.
  // Provider signing requires an admin session.
  // Client signing requires either an authenticated customer whose
  // auth_user_id matches the document's customer, OR a valid access_token.
  const userClient = await createClient();
  const {
    data: { user },
  } = await userClient.auth.getUser();

  // Service client for all the actual DB work (we've already authenticated).
  const service = await createServiceClient();

  // Load the document and its customer.
  const { data: documentRaw, error: docError } = await service
    .from("documents")
    .select("*, customers(*)")
    .eq("id", document_id)
    .single();

  if (docError || !documentRaw) {
    return NextResponse.json(
      { error: "Document not found." },
      { status: 404 }
    );
  }

  const document = documentRaw as DocumentRow & { customers: CustomerRow };
  const customer = document.customers;

  // ---------- Role-gated auth ----------
  if (role === "provider") {
    if (!user || user.user_metadata?.role !== "admin") {
      return NextResponse.json(
        { error: "Only an admin can sign as the provider." },
        { status: 403 }
      );
    }
  } else {
    // role === "client"
    const authedCustomer =
      user && customer.auth_user_id === user.id ? user : null;
    const tokenOk =
      !!access_token && access_token === document.access_token;

    if (!authedCustomer && !tokenOk) {
      return NextResponse.json(
        {
          error:
            "You must be signed in as the customer on this document or hold a valid signing link.",
        },
        { status: 403 }
      );
    }
  }

  // ---------- Already-signed guard ----------
  const { data: existingSigs, error: sigReadError } = await service
    .from("signatures")
    .select("*")
    .eq("document_id", document.id);

  if (sigReadError) {
    return NextResponse.json(
      { error: "Failed to load existing signatures." },
      { status: 500 }
    );
  }

  const sigsByRole = new Map<SignerRole, SignatureRow>();
  for (const s of (existingSigs ?? []) as SignatureRow[]) {
    sigsByRole.set(s.role, s);
  }

  if (sigsByRole.has(role)) {
    return NextResponse.json(
      {
        error:
          role === "provider"
            ? "Shielded Solutions has already signed this document."
            : "The client has already signed this document.",
      },
      { status: 409 }
    );
  }

  // ---------- Capture request metadata ----------
  const ipAddress =
    request.headers.get("x-forwarded-for")?.split(",")[0]?.trim() ||
    request.headers.get("x-real-ip") ||
    null;
  const userAgent = request.headers.get("user-agent") || null;
  const signedAt = new Date().toISOString();

  const signerEmail =
    role === "provider"
      ? user?.email ?? null
      : user?.email ?? customer.email ?? null;

  // ---------- Insert the signature ----------
  const { data: insertedRaw, error: insertError } = await service
    .from("signatures")
    .insert({
      document_id: document.id,
      role,
      signer_name: signer_name.trim(),
      signer_title: signer_title?.trim() || null,
      signer_email: signerEmail,
      ip_address: ipAddress,
      user_agent: userAgent,
      signed_at: signedAt,
    })
    .select()
    .single();

  if (insertError || !insertedRaw) {
    return NextResponse.json(
      { error: `Failed to save signature: ${insertError?.message}` },
      { status: 500 }
    );
  }

  const inserted = insertedRaw as SignatureRow;
  sigsByRole.set(role, inserted);

  // ---------- Recompute status + content_hash ----------
  const providerSig = sigsByRole.get("provider") ?? null;
  const clientSig = sigsByRole.get("client") ?? null;
  const bothSigned = !!providerSig && !!clientSig;

  const nextStatus: DocumentStatus = bothSigned
    ? "signed"
    : "partially_signed";

  // Build a hashable representation of the document at this moment. This
  // is the body HTML with the signature grid fully rendered and frozen.
  const gridHtml = renderSignedGridHtml({
    provider: signatureToRecord(providerSig),
    client: signatureToRecord(clientSig),
    clientLabel: customer.company || customer.name,
  });
  const frozenHtml = substituteSignatureGrid(
    document.content_html ?? "",
    gridHtml
  );
  const contentHash = createHash("sha256")
    .update(frozenHtml, "utf8")
    .digest("hex");

  const updatePayload: Record<string, unknown> = {
    status: nextStatus,
    content_hash: contentHash,
  };
  if (role === "provider") updatePayload.provider_signed_at = signedAt;
  if (bothSigned) updatePayload.signed_at = signedAt;

  const { error: updateError } = await service
    .from("documents")
    .update(updatePayload)
    .eq("id", document.id);

  if (updateError) {
    return NextResponse.json(
      { error: `Failed to update document status: ${updateError.message}` },
      { status: 500 }
    );
  }

  // ---------- Best-effort notification email (does not block response) ----------
  try {
    await resend.emails.send({
      from: "Shielded Solutions <notifications@shielded.solutions>",
      to: ADMIN_EMAIL,
      subject: `Document ${bothSigned ? "Fully Executed" : "Signed"}: ${document.title}`,
      html: documentSignedAdminEmail({
        documentTitle: document.title,
        customerName: customer.name,
        signerName: signer_name,
        signerEmail: signerEmail ?? "(not provided)",
        signedAt,
      }),
    });
  } catch {
    // Intentional: don't fail the signing call if email has issues.
  }

  return NextResponse.json({
    success: true,
    status: nextStatus,
    content_hash: contentHash,
    signature_id: inserted.id,
  });
}

function signatureToRecord(
  sig: SignatureRow | null
): SignatureRecord | null {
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
