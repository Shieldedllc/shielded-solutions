"use client";

import { useMemo, useState } from "react";
import { Loader2, Printer, Send, ShieldCheck } from "lucide-react";
import {
  SIGNATURE_GRID_MARKER,
  type SignatureRecord,
  type SignerRole,
} from "@/lib/signing/legal-doc";
import { SignatureGrid } from "./signature-grid";

export type DocumentViewerProps = {
  /**
   * Full document HTML containing the `{{signature_grid}}` marker where the
   * signature blocks should be rendered inline. If the marker is missing,
   * the component falls back to rendering the HTML as-is followed by the
   * signature grid (read-only if no signing is possible).
   */
  contentHtml: string;
  /**
   * Display label for the client organization (used in the client block).
   */
  clientLabel: string;
  /**
   * Which party the current viewer is allowed to sign as, or null for
   * read-only. The component will never let you sign a side that already
   * has a signature.
   */
  canSignAs: SignerRole | null;
  /**
   * Signatures already captured.
   */
  provider: SignatureRecord | null;
  client: SignatureRecord | null;
  /**
   * The document ID (passed straight back to the API on sign).
   */
  documentId: string;
  /**
   * Called after a successful sign. Lets the parent navigate, re-fetch,
   * or show a toast.
   */
  onSigned?: (result: SignResult) => void;
  /**
   * Override the default /api/documents/sign endpoint (useful for the
   * token-based portal signing flow).
   */
  signEndpoint?: string;
  /**
   * Extra payload to send with the sign request (e.g., access_token for
   * portal signing).
   */
  signPayload?: Record<string, unknown>;
};

type SignResult = {
  status: "sent" | "partially_signed" | "signed" | "draft" | "viewed";
  content_hash: string | null;
};

type PendingValues = {
  signer_name: string;
  signer_title: string;
};

export function DocumentViewer({
  contentHtml,
  clientLabel,
  canSignAs,
  provider,
  client,
  documentId,
  onSigned,
  signEndpoint = "/api/documents/sign",
  signPayload,
}: DocumentViewerProps) {
  const [pending, setPending] = useState<
    Record<SignerRole, PendingValues>
  >({
    provider: { signer_name: "", signer_title: "" },
    client: { signer_name: "", signer_title: "" },
  });
  const [saving, setSaving] = useState(false);
  const [error, setError] = useState("");
  const [justSigned, setJustSigned] = useState<SignerRole | null>(null);

  // The side the viewer can actually act on (takes existing signatures
  // into account, not just the prop).
  const effectiveCanSignAs: SignerRole | null = useMemo(() => {
    if (canSignAs === "provider" && !provider) return "provider";
    if (canSignAs === "client" && !client) return "client";
    return null;
  }, [canSignAs, provider, client]);

  const [before, after] = useMemo(() => {
    if (contentHtml.includes(SIGNATURE_GRID_MARKER)) {
      const [b, a = ""] = contentHtml.split(SIGNATURE_GRID_MARKER);
      return [b, a];
    }
    return [contentHtml, ""];
  }, [contentHtml]);

  const bothSigned = !!provider && !!client;

  function handleChange(role: SignerRole, values: PendingValues) {
    setPending((prev) => ({ ...prev, [role]: values }));
  }

  async function handleSign() {
    if (!effectiveCanSignAs) return;

    const values = pending[effectiveCanSignAs];
    const name = values.signer_name.trim();
    if (!name) {
      setError("Please type your full name to sign.");
      return;
    }

    setError("");
    setSaving(true);

    try {
      const res = await fetch(signEndpoint, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          document_id: documentId,
          role: effectiveCanSignAs,
          signer_name: name,
          signer_title: values.signer_title.trim() || null,
          ...(signPayload ?? {}),
        }),
      });

      const body = (await res.json()) as SignResult & { error?: string };

      if (!res.ok) {
        throw new Error(body.error || "Failed to save signature.");
      }

      setJustSigned(effectiveCanSignAs);
      onSigned?.({
        status: body.status,
        content_hash: body.content_hash ?? null,
      });
    } catch (e) {
      setError(e instanceof Error ? e.message : "Something went wrong.");
    } finally {
      setSaving(false);
    }
  }

  const signLabel =
    effectiveCanSignAs === "provider"
      ? "Sign as Shielded Solutions"
      : "Sign as Client";

  return (
    <div>
      {/* Status banner */}
      <div className="no-print mb-4 flex items-center justify-between gap-4 rounded-xl border border-[var(--color-surface2)] bg-[var(--color-surface1)] px-5 py-4">
        <div className="flex items-center gap-3">
          <ShieldCheck
            className={`h-5 w-5 ${
              bothSigned ? "text-green-400" : "text-ink-faint"
            }`}
          />
          <div>
            <p className="text-sm font-semibold text-ink">
              {bothSigned
                ? "Fully executed"
                : provider || client
                  ? "Partially signed — one party has signed"
                  : "Awaiting signatures"}
            </p>
            <p className="text-xs text-ink-muted">
              Provider: {provider ? "signed" : "pending"} &middot; Client:{" "}
              {client ? "signed" : "pending"}
            </p>
          </div>
        </div>
        <div className="flex items-center gap-2">
          <button
            type="button"
            onClick={() => window.print()}
            className="btn-ghost gap-2 text-sm"
            title="Save as PDF or print"
          >
            <Printer className="h-4 w-4" />
            Print / Save PDF
          </button>
          {effectiveCanSignAs && !justSigned && (
            <button
              type="button"
              onClick={handleSign}
              disabled={saving}
              className="btn-patina gap-2 text-sm disabled:opacity-60"
            >
              {saving ? (
                <Loader2 className="h-4 w-4 animate-spin" />
              ) : (
                <Send className="h-4 w-4" />
              )}
              {saving ? "Saving..." : signLabel}
            </button>
          )}
        </div>
      </div>

      {error && (
        <div className="no-print mb-4 rounded-lg bg-red-500/15 px-4 py-3 text-sm text-red-400">
          {error}
        </div>
      )}

      {justSigned && (
        <div className="no-print mb-4 rounded-lg border border-green-500/30 bg-green-500/15 px-4 py-3 text-sm text-green-400">
          <strong>Signed.</strong>{" "}
          {justSigned === "provider" && !client
            ? "This document is now partially executed. The client will be notified."
            : justSigned === "client" && !provider
              ? "This document is now partially executed. Shielded Solutions will be notified to counter-sign."
              : "This document is now fully executed and has been permanently saved."}
        </div>
      )}

      {/* The document itself — stays white "paper" in both themes so it
          reads and prints like a page in a PDF viewer. */}
      <div className="rounded-xl bg-white p-8 text-[#0f172a]">
        <div
          className="doc-prose"
          dangerouslySetInnerHTML={{ __html: before }}
        />

        <SignatureGrid
          canSignAs={effectiveCanSignAs}
          provider={provider}
          client={client}
          clientLabel={clientLabel}
          onChange={handleChange}
        />

        {after && (
          <div
            className="doc-prose mt-4"
            dangerouslySetInnerHTML={{ __html: after }}
          />
        )}
      </div>
    </div>
  );
}
