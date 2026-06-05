import { NextResponse } from "next/server";
import { resend } from "@/lib/resend";

const ADMIN_EMAIL = process.env.ADMIN_EMAIL || "customerservice@shielded.solutions";

// Escape user input before interpolating into the notification email HTML.
function esc(value: unknown): string {
  return String(value ?? "")
    .trim()
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;")
    .replace(/'/g, "&#39;");
}

export async function POST(request: Request) {
  try {
    const body = await request.json();
    const { name, email, phone, message, property } = body;

    // Honeypot — bots fill hidden fields; humans never see them.
    if (body.company_website) {
      return NextResponse.json({ success: true });
    }

    // Validate required fields
    if (!name || typeof name !== "string" || name.trim().length === 0) {
      return NextResponse.json({ error: "Name is required." }, { status: 400 });
    }

    if (
      !email ||
      typeof email !== "string" ||
      !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)
    ) {
      return NextResponse.json(
        { error: "A valid email address is required." },
        { status: 400 },
      );
    }

    if (!message || typeof message !== "string" || message.trim().length === 0) {
      return NextResponse.json({ error: "Message is required." }, { status: 400 });
    }

    await resend.emails.send({
      from: "Shielded Solutions <noreply@shielded.solutions>",
      to: ADMIN_EMAIL,
      replyTo: email.trim(),
      subject: `New Contact Form Submission from ${esc(name)}`,
      html: `
        <h2>New Contact Form Submission</h2>
        <p><strong>Name:</strong> ${esc(name)}</p>
        <p><strong>Email:</strong> ${esc(email)}</p>
        ${phone ? `<p><strong>Phone:</strong> ${esc(phone)}</p>` : ""}
        ${property ? `<p><strong>Property type:</strong> ${esc(property)}</p>` : ""}
        <hr />
        <p><strong>Message:</strong></p>
        <p>${esc(message).replace(/\n/g, "<br />")}</p>
      `,
    });

    return NextResponse.json({ success: true });
  } catch (error) {
    console.error("Contact form error:", error);
    return NextResponse.json(
      { error: "Failed to send message. Please try again later." },
      { status: 500 },
    );
  }
}
