import { emailLayout } from "./base-layout";
import { formatCurrency, formatDate } from "@/lib/utils";

function button(text: string, url: string): string {
  return `<table role="presentation" cellpadding="0" cellspacing="0" style="margin:24px 0;">
    <tr>
      <td style="background-color:#2563eb;border-radius:6px;">
        <a href="${url}" target="_blank" style="display:inline-block;padding:12px 24px;color:#ffffff;font-size:14px;font-weight:600;text-decoration:none;">
          ${text}
        </a>
      </td>
    </tr>
  </table>`;
}

export function invoiceSentEmail({
  customerName,
  amount,
  dueDate,
  description,
  payUrl,
}: {
  customerName: string;
  amount: number;
  dueDate: string;
  description: string;
  payUrl: string;
}): string {
  return emailLayout(`
    <h2 style="margin:0 0 16px;font-size:20px;color:#0f172a;">New Invoice</h2>
    <p style="margin:0 0 24px;font-size:14px;color:#374151;line-height:1.6;">
      Hi ${customerName}, you have a new invoice from Shielded Solutions.
    </p>
    <table role="presentation" width="100%" cellpadding="0" cellspacing="0" style="background-color:#f9fafb;border-radius:6px;margin-bottom:8px;">
      <tr>
        <td style="padding:16px;">
          <p style="margin:0 0 8px;font-size:13px;color:#6b7280;">Amount Due</p>
          <p style="margin:0;font-size:24px;font-weight:700;color:#0f172a;">${formatCurrency(amount)}</p>
        </td>
      </tr>
      <tr>
        <td style="padding:0 16px 16px;">
          <p style="margin:0 0 4px;font-size:13px;color:#6b7280;">Due Date</p>
          <p style="margin:0;font-size:14px;color:#0f172a;">${formatDate(dueDate)}</p>
        </td>
      </tr>
      <tr>
        <td style="padding:0 16px 16px;">
          <p style="margin:0 0 4px;font-size:13px;color:#6b7280;">Description</p>
          <p style="margin:0;font-size:14px;color:#0f172a;">${description}</p>
        </td>
      </tr>
    </table>
    ${button("Pay Invoice", payUrl)}
    <p style="margin:0;font-size:12px;color:#9ca3af;">
      If you have questions about this invoice, please reply to this email.
    </p>
  `);
}

export function documentSigningEmail({
  customerName,
  documentTitle,
  documentType,
  signUrl,
}: {
  customerName: string;
  documentTitle: string;
  documentType: string;
  signUrl: string;
}): string {
  const typeLabels: Record<string, string> = {
    msa: "Master Service Agreement",
    installation: "Installation Agreement",
    monitoring: "Monitoring Agreement",
  };
  const typeLabel = typeLabels[documentType] || documentType;

  return emailLayout(`
    <h2 style="margin:0 0 16px;font-size:20px;color:#0f172a;">Document Ready for Signing</h2>
    <p style="margin:0 0 24px;font-size:14px;color:#374151;line-height:1.6;">
      Hi ${customerName}, a document is ready for your review and signature.
    </p>
    <table role="presentation" width="100%" cellpadding="0" cellspacing="0" style="background-color:#f9fafb;border-radius:6px;margin-bottom:8px;">
      <tr>
        <td style="padding:16px;">
          <p style="margin:0 0 4px;font-size:13px;color:#6b7280;">Document</p>
          <p style="margin:0;font-size:16px;font-weight:600;color:#0f172a;">${documentTitle}</p>
        </td>
      </tr>
      <tr>
        <td style="padding:0 16px 16px;">
          <p style="margin:0 0 4px;font-size:13px;color:#6b7280;">Type</p>
          <p style="margin:0;font-size:14px;color:#0f172a;">${typeLabel}</p>
        </td>
      </tr>
    </table>
    ${button("Review & Sign Document", signUrl)}
    <p style="margin:0;font-size:12px;color:#9ca3af;">
      This link is unique to you. Please do not share it with anyone else.
    </p>
  `);
}

export function documentSignedAdminEmail({
  documentTitle,
  customerName,
  signerName,
  signerEmail,
  signedAt,
}: {
  documentTitle: string;
  customerName: string;
  signerName: string;
  signerEmail: string;
  signedAt: string;
}): string {
  return emailLayout(`
    <h2 style="margin:0 0 16px;font-size:20px;color:#0f172a;">Document Signed</h2>
    <p style="margin:0 0 24px;font-size:14px;color:#374151;line-height:1.6;">
      A document has been signed. Here are the details:
    </p>
    <table role="presentation" width="100%" cellpadding="0" cellspacing="0" style="background-color:#f9fafb;border-radius:6px;">
      <tr>
        <td style="padding:16px;">
          <p style="margin:0 0 4px;font-size:13px;color:#6b7280;">Document</p>
          <p style="margin:0 0 12px;font-size:14px;font-weight:600;color:#0f172a;">${documentTitle}</p>
          <p style="margin:0 0 4px;font-size:13px;color:#6b7280;">Customer</p>
          <p style="margin:0 0 12px;font-size:14px;color:#0f172a;">${customerName}</p>
          <p style="margin:0 0 4px;font-size:13px;color:#6b7280;">Signed By</p>
          <p style="margin:0 0 12px;font-size:14px;color:#0f172a;">${signerName} (${signerEmail})</p>
          <p style="margin:0 0 4px;font-size:13px;color:#6b7280;">Signed At</p>
          <p style="margin:0;font-size:14px;color:#0f172a;">${formatDate(signedAt)}</p>
        </td>
      </tr>
    </table>
  `);
}

export function welcomeEmail({
  customerName,
  portalUrl,
}: {
  customerName: string;
  portalUrl: string;
}): string {
  return emailLayout(`
    <h2 style="margin:0 0 16px;font-size:20px;color:#0f172a;">Welcome to Shielded Solutions</h2>
    <p style="margin:0 0 16px;font-size:14px;color:#374151;line-height:1.6;">
      Hi ${customerName}, welcome aboard! Your customer portal is ready. From there you can view invoices, review and sign documents, and manage your account.
    </p>
    ${button("Go to Your Portal", portalUrl)}
    <p style="margin:0;font-size:12px;color:#9ca3af;">
      If you need help getting started, just reply to this email and we will be happy to assist.
    </p>
  `);
}
