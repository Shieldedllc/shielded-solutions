import { NextResponse } from "next/server";
import { stripe } from "@/lib/stripe";
import { createServiceClient } from "@/lib/supabase/server";
import type { InvoiceStatus } from "@/types/database";

export async function POST(request: Request) {
  const body = await request.text();
  const signature = request.headers.get("stripe-signature");

  if (!signature) {
    return NextResponse.json(
      { error: "Missing stripe-signature header" },
      { status: 400 }
    );
  }

  let event;
  try {
    event = stripe.webhooks.constructEvent(
      body,
      signature,
      process.env.STRIPE_WEBHOOK_SECRET!
    );
  } catch {
    return NextResponse.json(
      { error: "Invalid signature" },
      { status: 400 }
    );
  }

  const supabase = await createServiceClient();

  switch (event.type) {
    case "invoice.paid": {
      const invoice = event.data.object;
      await supabase
        .from("invoices")
        .update({
          status: "paid" as InvoiceStatus,
          paid_at: new Date().toISOString(),
        })
        .eq("stripe_invoice_id", invoice.id);
      break;
    }

    case "invoice.sent": {
      const invoice = event.data.object;
      await supabase
        .from("invoices")
        .update({ status: "sent" as InvoiceStatus })
        .eq("stripe_invoice_id", invoice.id);
      break;
    }

    case "invoice.voided": {
      const invoice = event.data.object;
      await supabase
        .from("invoices")
        .update({ status: "void" as InvoiceStatus })
        .eq("stripe_invoice_id", invoice.id);
      break;
    }
  }

  return NextResponse.json({ received: true });
}
