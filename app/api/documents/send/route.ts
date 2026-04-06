import { NextResponse } from "next/server";
import { createServiceClient } from "@/lib/supabase/server";
import { resend } from "@/lib/resend";

export async function POST(request: Request) {
  try {
    const { document_id } = await request.json();

    if (!document_id) {
      return NextResponse.json(
        { error: "Missing document_id" },
        { status: 400 }
      );
    }

    const supabase = await createServiceClient();

    const { data: doc, error: docErr } = await supabase
      .from("documents")
      .select("*, customers(*)")
      .eq("id", document_id)
      .single();

    if (docErr || !doc) {
      return NextResponse.json(
        { error: "Document not found" },
        { status: 404 }
      );
    }

    // Update status and sent_at
    await supabase
      .from("documents")
      .update({
        status: "sent",
        sent_at: new Date().toISOString(),
      })
      .eq("id", document_id);

    // Send signing email
    const customer = doc.customers;
    if (customer?.email) {
      const origin =
        process.env.NEXT_PUBLIC_SITE_URL || "https://shieldedsolutions.com";
      const signingLink = `${origin}/portal/documents/sign/${doc.access_token}`;

      await resend.emails.send({
        from: "Shielded Solutions <documents@shieldedsolutions.com>",
        to: customer.email,
        subject: `Document ready for signing: ${doc.title}`,
        html: `
          <h2>Document Ready for Signing</h2>
          <p>Hi ${customer.name},</p>
          <p>A document titled <strong>${doc.title}</strong> is ready for your review and signature.</p>
          <p>
            <a href="${signingLink}" style="display:inline-block;padding:12px 24px;background-color:#2563eb;color:white;font-weight:600;border-radius:8px;text-decoration:none;">
              Review & Sign Document
            </a>
          </p>
          <p>If the button above does not work, copy and paste this link into your browser:</p>
          <p>${signingLink}</p>
          <p>Thank you,<br>Shielded Solutions</p>
        `,
      });
    }

    return NextResponse.json({ success: true });
  } catch (err: unknown) {
    const message =
      err instanceof Error ? err.message : "Internal server error";
    return NextResponse.json({ error: message }, { status: 500 });
  }
}
