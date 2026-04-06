import { NextResponse } from "next/server";
import { createServiceClient } from "@/lib/supabase/server";
import { stripe } from "@/lib/stripe";
import { resend } from "@/lib/resend";
import { formatCurrency } from "@/lib/utils";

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
      .select("*, customers(*)")
      .eq("id", invoice_id)
      .single();

    if (invErr || !invoice) {
      return NextResponse.json(
        { error: "Invoice not found" },
        { status: 404 }
      );
    }

    // Send via Stripe
    await stripe.invoices.sendInvoice(invoice.stripe_invoice_id);

    // Update local status
    await supabase
      .from("invoices")
      .update({ status: "sent" })
      .eq("id", invoice_id);

    // Send notification via Resend
    const customer = invoice.customers;
    if (customer?.email) {
      await resend.emails.send({
        from: "Shielded Solutions <billing@shieldedsolutions.com>",
        to: customer.email,
        subject: `Invoice from Shielded Solutions for ${formatCurrency(invoice.amount)}`,
        html: `
          <h2>Invoice from Shielded Solutions</h2>
          <p>Hi ${customer.name},</p>
          <p>You have a new invoice for <strong>${formatCurrency(invoice.amount)}</strong>.</p>
          <p>${invoice.description ? `<em>${invoice.description}</em>` : ""}</p>
          <p>Please check your email for the Stripe payment link, or contact us if you have any questions.</p>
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
