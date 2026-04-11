/**
 * Shared helpers for the inline-signing system.
 *
 * Templates contain a literal `{{signature_grid}}` marker. At render time
 * (DocumentViewer), the marker is replaced with a React component that
 * captures names and titles in state. At save time, the marker is replaced
 * with `renderSignedGridHtml(...)` to produce a frozen, legally-binding
 * HTML snippet that lives in `documents.content_html` forever.
 *
 * This module has zero React or browser-only dependencies so it can be
 * imported from both the client DocumentViewer and the server sign route.
 */

export type SignerRole = "provider" | "client";

export type SignatureRecord = {
  role: SignerRole;
  signer_name: string;
  signer_title: string | null;
  signer_email?: string | null;
  signed_at: string; // ISO string
  ip_address?: string | null;
};

export const SIGNATURE_GRID_MARKER = "{{signature_grid}}";

export const PROVIDER_COMPANY = "Shielded Solutions";

export function escapeHtml(str: string): string {
  return str
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;")
    .replace(/'/g, "&#39;");
}

/**
 * Formats a timestamp for the "Signed [date]" stamp on already-signed blocks.
 */
function formatSignedStamp(isoDate: string, ipAddress?: string | null): string {
  const d = new Date(isoDate);
  const when = d.toLocaleString("en-US", {
    year: "numeric",
    month: "short",
    day: "numeric",
    hour: "numeric",
    minute: "2-digit",
  });
  return ipAddress ? `Signed ${when} from ${ipAddress}` : `Signed ${when}`;
}

export type SignatureGridInputs = {
  /**
   * Provider signature, if already captured.
   */
  provider: SignatureRecord | null;
  /**
   * Client signature, if already captured.
   */
  client: SignatureRecord | null;
  /**
   * Display name for the client organization (shown above the client block).
   */
  clientLabel: string;
};

/**
 * Renders the final frozen HTML for a signature grid, given zero, one, or
 * two captured signatures. This HTML is what gets substituted into
 * `documents.content_html` and shown on every subsequent view of the doc.
 *
 * An unsigned side shows an empty line (not an interactive input), so that
 * when rendered on a printed/shared page, it's clear no one has signed yet.
 */
export function renderSignedGridHtml(inputs: SignatureGridInputs): string {
  const { provider, client, clientLabel } = inputs;

  const providerBlock = renderBlock({
    companyLabel: PROVIDER_COMPANY,
    signature: provider,
  });

  const clientBlock = renderBlock({
    companyLabel: clientLabel,
    signature: client,
  });

  return `<div class="sig-grid">${providerBlock}${clientBlock}</div>`;
}

function renderBlock({
  companyLabel,
  signature,
}: {
  companyLabel: string;
  signature: SignatureRecord | null;
}): string {
  if (!signature) {
    return `
      <div class="sig-block sig-block-unsigned">
        <div class="sig-company">${escapeHtml(companyLabel)}</div>
        <div class="sig-empty">Awaiting signature</div>
        <div class="sig-field-row">
          <div class="sig-field-label">Signature</div>
          <div class="sig-field-value">&mdash;</div>
        </div>
        <div class="sig-field-row">
          <div class="sig-field-label">Printed Name</div>
          <div class="sig-field-value">&mdash;</div>
        </div>
        <div class="sig-field-row">
          <div class="sig-field-label">Title</div>
          <div class="sig-field-value">&mdash;</div>
        </div>
        <div class="sig-field-row">
          <div class="sig-field-label">Date</div>
          <div class="sig-field-value">&mdash;</div>
        </div>
      </div>
    `.trim();
  }

  const name = escapeHtml(signature.signer_name);
  const title = escapeHtml(signature.signer_title ?? "");
  const stamp = escapeHtml(
    formatSignedStamp(signature.signed_at, signature.ip_address)
  );
  const dateDisplay = escapeHtml(
    new Date(signature.signed_at).toLocaleDateString("en-US", {
      year: "numeric",
      month: "long",
      day: "numeric",
    })
  );

  return `
    <div class="sig-block sig-block-signed">
      <div class="sig-company">${escapeHtml(companyLabel)}</div>
      <div class="sig-signed-stamp">${stamp}</div>
      <div class="sig-cursive">${name}</div>
      <div class="sig-field-label">Signature</div>
      <div class="sig-field-value">${name}</div>
      <div class="sig-field-label">Printed Name</div>
      <div class="sig-field-value">${title || "&mdash;"}</div>
      <div class="sig-field-label">Title</div>
      <div class="sig-field-value">${dateDisplay}</div>
      <div class="sig-field-label">Date</div>
    </div>
  `.trim();
}

/**
 * Substitute the `{{signature_grid}}` marker in a document's content_html
 * with the given fully-rendered grid HTML. If the marker is missing (older
 * docs that predate the signature system), append the grid at the end so
 * the signed signature block is still part of the content.
 */
export function substituteSignatureGrid(
  contentHtml: string,
  gridHtml: string
): string {
  if (contentHtml.includes(SIGNATURE_GRID_MARKER)) {
    return contentHtml.split(SIGNATURE_GRID_MARKER).join(gridHtml);
  }
  return `${contentHtml}\n${gridHtml}`;
}

/**
 * CSS for the signature grid and ESIGN notice. Injected into the document
 * viewer so both the live (React) and frozen (HTML) grids look the same.
 */
export const SIGNATURE_STYLES = `
.esign-notice {
  font-size: 12px;
  color: #64748b;
  margin-top: 12px;
  border-left: 3px solid #e5e7eb;
  padding-left: 12px;
}

.sig-grid {
  display: grid;
  grid-template-columns: 1fr 1fr;
  gap: 24px;
  margin-top: 32px;
  padding-top: 24px;
  border-top: 1px solid #e5e7eb;
}

.sig-block {
  border: 1px solid #e5e7eb;
  border-radius: 12px;
  padding: 20px;
  background: #fafafa;
}

.sig-block-signed {
  border-color: #22c55e;
  background: #f0fdf4;
}

.sig-company {
  font-size: 11px;
  font-weight: 700;
  letter-spacing: 0.06em;
  text-transform: uppercase;
  color: #475569;
  margin-bottom: 10px;
}

.sig-signed-stamp {
  display: inline-block;
  font-size: 10px;
  font-weight: 600;
  color: #16a34a;
  background: rgba(34, 197, 94, 0.1);
  border: 1px solid rgba(34, 197, 94, 0.25);
  border-radius: 999px;
  padding: 3px 10px;
  margin-bottom: 12px;
  letter-spacing: 0.02em;
}

.sig-empty {
  font-size: 11px;
  color: #94a3b8;
  font-style: italic;
  margin-bottom: 12px;
}

.sig-cursive {
  font-family: 'Brush Script MT', 'Segoe Script', 'Lucida Handwriting', cursive;
  font-size: 28px;
  color: #0f172a;
  line-height: 1.2;
  padding: 8px 0;
  border-bottom: 1px solid #94a3b8;
  margin-bottom: 4px;
  min-height: 44px;
}

.sig-field-label {
  font-size: 9px;
  color: #94a3b8;
  text-transform: uppercase;
  letter-spacing: 0.06em;
  margin-top: 2px;
  margin-bottom: 8px;
}

.sig-field-value {
  font-size: 13px;
  color: #0f172a;
  padding: 4px 0 2px;
  border-bottom: 1px solid #cbd5e1;
  min-height: 22px;
}

.sig-field-row {
  margin-bottom: 4px;
}
`;
