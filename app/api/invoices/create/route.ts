import { NextResponse } from "next/server";
import { createServiceClient } from "@/lib/supabase/server";
import { stripe } from "@/lib/stripe";
import type { LineItem } from "@/types/database";

export async function POST(request: Request) {
  try {
    const body = await request.json();
    const {
      customer_id,
      line_items,
      due_date,
      description,
    }: {
      customer_id: string;
      line_items: LineItem[];
      due_date: string;
      description: string;
    } = body;

    if (!customer_id || !line_items?.length || !due_date) {
      return NextResponse.json(
        { error: "Missing required fields" },
        { status: 400 }
      );
    }

    const supabase = await createServiceClient();

    const { data: customer, error: custErr } = await supabase
      .from("customers")
      .select("*")
      .eq("id", customer_id)
      .single();

    if (custErr || !customer) {
      return NextResponse.json(
        { error: "Customer not found" },
        { status: 404 }
      );
    }

    // Get or create Stripe customer
    let stripeCustomerId = customer.stripe_customer_id;

    if (!stripeCustomerId) {
      const stripeCustomer = await stripe.customers.create({
        name: customer.name,
        email: customer.email,
        phone: customer.phone ?? undefined,
        metadata: { supabase_customer_id: customer.id },
      });
      stripeCustomerId = stripeCustomer.id;

      await supabase
        .from("customers")
        .update({ stripe_customer_id: stripeCustomerId })
        .eq("id", customer_id);
    }

    // Create Stripe invoice
    const stripeInvoice = await stripe.invoices.create({
      customer: stripeCustomerId,
      collection_method: "send_invoice",
      days_until_due: Math.max(
        1,
        Math.ceil(
          (new Date(due_date).getTime() - Date.now()) / (1000 * 60 * 60 * 24)
        )
      ),
      description: description || undefined,
    });

    // Add line items
    for (const item of line_items) {
      await stripe.invoiceItems.create({
        customer: stripeCustomerId,
        invoice: stripeInvoice.id,
        description: item.description,
        quantity: item.quantity,
        unit_amount: item.unit_amount,
        currency: "usd",
      });
    }

    const totalAmount = line_items.reduce(
      (sum, item) => sum + item.quantity * item.unit_amount,
      0
    );

    // Save to Supabase
    const { data: invoice, error: insertErr } = await supabase
      .from("invoices")
      .insert({
        customer_id,
        stripe_invoice_id: stripeInvoice.id,
        amount: totalAmount,
        status: "draft",
        description: description || "",
        line_items,
        due_date,
      })
      .select()
      .single();

    if (insertErr) {
      return NextResponse.json({ error: insertErr.message }, { status: 500 });
    }

    return NextResponse.json(invoice);
  } catch (err: unknown) {
    const message =
      err instanceof Error ? err.message : "Internal server error";
    return NextResponse.json({ error: message }, { status: 500 });
  }
}
