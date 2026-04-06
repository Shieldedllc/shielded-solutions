import { NextResponse } from "next/server";
import { createServiceClient } from "@/lib/supabase/server";
import { generateToken } from "@/lib/utils";
import type { DocumentType } from "@/types/database";

export async function POST(request: Request) {
  try {
    const body = await request.json();
    const {
      customer_id,
      template_id,
      type,
      title,
      content_html,
    }: {
      customer_id: string;
      template_id?: string;
      type: DocumentType;
      title: string;
      content_html?: string;
    } = body;

    if (!customer_id || !type || !title) {
      return NextResponse.json(
        { error: "Missing required fields" },
        { status: 400 }
      );
    }

    const supabase = await createServiceClient();

    let finalHtml = content_html || "";

    // If template_id provided, fetch and populate
    if (template_id && !content_html) {
      const { data: template } = await supabase
        .from("document_templates")
        .select("content_html")
        .eq("id", template_id)
        .single();

      if (template) {
        const { data: customer } = await supabase
          .from("customers")
          .select("*")
          .eq("id", customer_id)
          .single();

        if (customer) {
          finalHtml = template.content_html;
          finalHtml = finalHtml.replace(
            /\{\{customer_name\}\}/g,
            customer.name
          );
          finalHtml = finalHtml.replace(
            /\{\{customer_email\}\}/g,
            customer.email
          );
          finalHtml = finalHtml.replace(
            /\{\{customer_company\}\}/g,
            customer.company ?? ""
          );
          finalHtml = finalHtml.replace(
            /\{\{customer_phone\}\}/g,
            customer.phone ?? ""
          );
          finalHtml = finalHtml.replace(
            /\{\{customer_address\}\}/g,
            customer.address ?? ""
          );
          finalHtml = finalHtml.replace(
            /\{\{date\}\}/g,
            new Date().toLocaleDateString("en-US", {
              year: "numeric",
              month: "long",
              day: "numeric",
            })
          );
        }
      }
    }

    const accessToken = generateToken();

    const { data: document, error: insertErr } = await supabase
      .from("documents")
      .insert({
        customer_id,
        type,
        title,
        source: "template" as const,
        content_html: finalHtml,
        status: "draft",
        access_token: accessToken,
      })
      .select()
      .single();

    if (insertErr) {
      return NextResponse.json({ error: insertErr.message }, { status: 500 });
    }

    return NextResponse.json(document);
  } catch (err: unknown) {
    const message =
      err instanceof Error ? err.message : "Internal server error";
    return NextResponse.json({ error: message }, { status: 500 });
  }
}
