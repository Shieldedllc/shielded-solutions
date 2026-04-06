import { NextRequest, NextResponse } from "next/server";
import { createServiceClient } from "@/lib/supabase/server";
import { resend } from "@/lib/resend";
import { documentSignedAdminEmail } from "@/lib/email/templates";
import type { DocumentRow, CustomerRow } from "@/types/database";

const ADMIN_EMAIL = process.env.ADMIN_EMAIL || "admin@shieldedsolutions.com";

export async function POST(request: NextRequest) {
  try {
    const body = await request.json();
    const { access_token, signer_name, signer_email, signature_data } = body;

    if (!access_token || !signer_name || !signer_email || !signature_data) {
      return NextResponse.json(
        { error: "Missing required fields." },
        { status: 400 }
      );
    }

    const supabase = await createServiceClient();

    // Find document
    const { data: document } = await supabase
      .from("documents")
      .select("*, customers(*)")
      .eq("access_token", access_token)
      .single<DocumentRow & { customers: CustomerRow }>();

    if (!document) {
      return NextResponse.json(
        { error: "Document not found." },
        { status: 404 }
      );
    }

    if (document.status === "signed") {
      return NextResponse.json(
        { error: "This document has already been signed." },
        { status: 400 }
      );
    }

    const ipAddress =
      request.headers.get("x-forwarded-for")?.split(",")[0]?.trim() ||
      "unknown";
    const userAgent = request.headers.get("user-agent") || "unknown";
    const signedAt = new Date().toISOString();

    // Insert signature
    const { error: sigError } = await supabase.from("signatures").insert({
      document_id: document.id,
      signer_name,
      signer_email,
      signature_data,
      ip_address: ipAddress,
      user_agent: userAgent,
      signed_at: signedAt,
    });

    if (sigError) {
      return NextResponse.json(
        { error: "Failed to save signature." },
        { status: 500 }
      );
    }

    // Update document status
    await supabase
      .from("documents")
      .update({ status: "signed", signed_at: signedAt })
      .eq("id", document.id);

    // Send admin notification
    try {
      await resend.emails.send({
        from: "Shielded Solutions <notifications@shieldedsolutions.com>",
        to: ADMIN_EMAIL,
        subject: `Document Signed: ${document.title}`,
        html: documentSignedAdminEmail({
          documentTitle: document.title,
          customerName: document.customers?.name || "Unknown",
          signerName: signer_name,
          signerEmail: signer_email,
          signedAt,
        }),
      });
    } catch {
      // Email failure should not block the signing response
    }

    return NextResponse.json({ success: true });
  } catch {
    return NextResponse.json(
      { error: "An unexpected error occurred." },
      { status: 500 }
    );
  }
}
