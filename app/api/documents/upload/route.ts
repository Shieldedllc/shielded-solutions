import { NextResponse } from "next/server";
import { createServiceClient } from "@/lib/supabase/server";
import { generateToken } from "@/lib/utils";
import type { DocumentType } from "@/types/database";

export async function POST(request: Request) {
  try {
    const formData = await request.formData();
    const customerId = formData.get("customer_id") as string;
    const type = formData.get("type") as DocumentType;
    const title = formData.get("title") as string;
    const file = formData.get("file") as File | null;

    if (!customerId || !type || !title || !file) {
      return NextResponse.json(
        { error: "Missing required fields" },
        { status: 400 }
      );
    }

    if (file.type !== "application/pdf") {
      return NextResponse.json(
        { error: "Only PDF files are accepted" },
        { status: 400 }
      );
    }

    if (file.size > 10 * 1024 * 1024) {
      return NextResponse.json(
        { error: "File must be under 10MB" },
        { status: 400 }
      );
    }

    const supabase = await createServiceClient();

    // Upload to Supabase Storage
    const fileName = `${customerId}/${Date.now()}-${file.name}`;
    const buffer = Buffer.from(await file.arrayBuffer());

    const { error: uploadErr } = await supabase.storage
      .from("documents")
      .upload(fileName, buffer, {
        contentType: "application/pdf",
      });

    if (uploadErr) {
      return NextResponse.json({ error: uploadErr.message }, { status: 500 });
    }

    const accessToken = generateToken();

    const { data: document, error: insertErr } = await supabase
      .from("documents")
      .insert({
        customer_id: customerId,
        type,
        title,
        source: "upload" as const,
        file_path: fileName,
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
