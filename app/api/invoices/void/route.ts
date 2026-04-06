import { NextResponse } from "next/server";
import { createServiceClient } from "@/lib/supabase/server";
import { stripe } from "@/lib/stripe";

export async function POST(request: Request) {
  try {
    const { invoice_id } = await request.json();

    if (!invoice_id) {
      return NextResponse.json(
        { error: "Missing invoice_id" },
        { status: 400 }
      );
    }

    const supabase = await createServiceClient();

    const { data: invoice, error: invErr } = await supabase
      .from("invoices")
      .select("stripe_invoice_id")
      .eq("id", invoice_id)
      .single();

    if (invErr || !invoice) {
      return NextResponse.json(
        { error: "Invoice not found" },
        { status: 404 }
      );
    }

    // Void on Stripe
    await stripe.invoices.voidInvoice(invoice.stripe_invoice_id);

    // Update local status
    await supabase
      .from("invoices")
      .update({ status: "void" })
      .eq("id", invoice_id);

    return NextResponse.json({ success: true });
  } catch (err: unknown) {
    const message =
      err instanceof Error ? err.message : "Internal server error";
    return NextResponse.json({ error: message }, { status: 500 });
  }
}
