"use client";

import { Suspense, useEffect, useMemo, useState } from "react";
import { useRouter, useSearchParams } from "next/navigation";
import { createClient } from "@/lib/supabase/client";
import type {
  CustomerRow,
  DocumentType,
  DocumentTemplateRow,
} from "@/types/database";
import { ArrowLeft, Send } from "lucide-react";
import Link from "next/link";

const docTypes: { label: string; value: DocumentType }[] = [
  { label: "Master Service Agreement", value: "msa" },
  { label: "Installation Agreement", value: "installation" },
  { label: "Monitoring Agreement", value: "monitoring" },
];

// Placeholders the form intentionally skips:
// - customer_* and `date` are auto-filled from the customer record.
// - signature_grid is a structural marker consumed by DocumentViewer at
//   render time and must survive intact into the persisted content_html.
const SKIP_PLACEHOLDERS = new Set([
  "customer_name",
  "customer_email",
  "customer_company",
  "customer_phone",
  "customer_address",
  "date",
  "signature_grid",
]);

type FieldKind = "text" | "date" | "textarea";

type FieldSpec = {
  key: string;
  label: string;
  kind: FieldKind;
  placeholder?: string;
  helper?: string;
  defaultValue?: string;
};

// Per-placeholder UX hints. Unknown placeholders fall back to a plain text input.
const FIELD_HINTS: Record<string, Omit<FieldSpec, "key" | "label">> = {
  effective_date: {
    kind: "date",
    helper: "The date this agreement takes effect.",
  },
  installation_date: {
    kind: "date",
    helper: "Scheduled start date for the install.",
  },
  system_type: {
    kind: "text",
    placeholder: "e.g. access control, cameras, and networking",
    helper: "Short description of the system type.",
  },
  warranty_period: {
    kind: "text",
    placeholder: "e.g. 12 months",
    defaultValue: "12 months",
  },
  monthly_rate: {
    kind: "text",
    placeholder: "e.g. $125.00",
    helper: "Monthly monitoring rate (shown in the agreement).",
  },
  equipment_list: {
    kind: "textarea",
    placeholder:
      "Hikvision 8ch NVR\n4MP dome cameras (qty 6)\nCAT6 runs + termination",
    helper: "One item per line.",
  },
  payment_terms: {
    kind: "textarea",
    helper: "The payment terms paragraph that will appear in the agreement.",
    defaultValue:
      "Client agrees to pay all invoices within thirty (30) days of the invoice date. Overdue balances will accrue interest at a rate of 1.5% per month. Provider reserves the right to suspend services if payment is more than sixty (60) days past due.",
  },
};

function humanizeKey(key: string): string {
  return key
    .split("_")
    .map((w) => w.charAt(0).toUpperCase() + w.slice(1))
    .join(" ");
}

function extractPlaceholders(html: string): string[] {
  const seen = new Set<string>();
  const re = /\{\{([a-z0-9_]+)\}\}/gi;
  let match: RegExpExecArray | null;
  while ((match = re.exec(html)) !== null) {
    seen.add(match[1]);
  }
  return Array.from(seen);
}

function buildFieldSpecs(placeholders: string[]): FieldSpec[] {
  return placeholders
    .filter((p) => !SKIP_PLACEHOLDERS.has(p))
    .map((key) => {
      const hint = FIELD_HINTS[key] ?? { kind: "text" as const };
      return {
        key,
        label: humanizeKey(key),
        kind: hint.kind,
        placeholder: hint.placeholder,
        helper: hint.helper,
        defaultValue: hint.defaultValue,
      };
    });
}

function formatLongDate(iso: string): string {
  if (!iso) return "";
  // iso is yyyy-mm-dd from the date input — parse as local to avoid TZ drift.
  const [y, m, d] = iso.split("-").map(Number);
  return new Date(y, m - 1, d).toLocaleDateString("en-US", {
    year: "numeric",
    month: "long",
    day: "numeric",
  });
}

function escapeHtml(s: string): string {
  return s
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;")
    .replace(/'/g, "&#39;");
}

// Convert a raw textarea value into HTML that preserves line breaks.
// For list-like fields, this is clean enough without building a <ul>.
function textareaToHtml(value: string): string {
  return escapeHtml(value).replace(/\n/g, "<br />");
}

function substitute(
  template: string,
  customer: CustomerRow,
  fieldValues: Record<string, string>,
  fieldSpecs: FieldSpec[]
): string {
  let html = template;

  // Customer-based replacements.
  html = html.replace(/\{\{customer_name\}\}/g, escapeHtml(customer.name));
  html = html.replace(/\{\{customer_email\}\}/g, escapeHtml(customer.email));
  html = html.replace(
    /\{\{customer_company\}\}/g,
    escapeHtml(customer.company ?? "")
  );
  html = html.replace(
    /\{\{customer_phone\}\}/g,
    escapeHtml(customer.phone ?? "")
  );
  html = html.replace(
    /\{\{customer_address\}\}/g,
    escapeHtml(customer.address ?? "")
  );
  html = html.replace(
    /\{\{date\}\}/g,
    new Date().toLocaleDateString("en-US", {
      year: "numeric",
      month: "long",
      day: "numeric",
    })
  );

  // Per-field replacements.
  for (const spec of fieldSpecs) {
    const raw = fieldValues[spec.key] ?? "";
    let rendered: string;
    if (spec.kind === "date") {
      rendered = escapeHtml(formatLongDate(raw));
    } else if (spec.kind === "textarea") {
      rendered = textareaToHtml(raw);
    } else {
      rendered = escapeHtml(raw);
    }
    const re = new RegExp(`\\{\\{${spec.key}\\}\\}`, "g");
    html = html.replace(re, rendered);
  }

  return html;
}

export default function NewDocumentPage() {
  return (
    <Suspense
      fallback={
        <div className="flex items-center justify-center py-20">
          <div className="h-8 w-8 animate-spin rounded-full border-2 border-patina border-t-transparent" />
        </div>
      }
    >
      <NewDocumentContent />
    </Suspense>
  );
}

function NewDocumentContent() {
  const router = useRouter();
  const searchParams = useSearchParams();
  const supabase = createClient();

  const [customers, setCustomers] = useState<CustomerRow[]>([]);
  const [templates, setTemplates] = useState<DocumentTemplateRow[]>([]);
  const [customerId, setCustomerId] = useState(
    searchParams.get("customer") ?? ""
  );
  const [type, setType] = useState<DocumentType | "">("");
  const [fieldValues, setFieldValues] = useState<Record<string, string>>({});
  const [saving, setSaving] = useState(false);
  const [error, setError] = useState("");

  useEffect(() => {
    async function load() {
      const [{ data: custs }, { data: tmpls }] = await Promise.all([
        supabase.from("customers").select("*").order("name"),
        supabase.from("document_templates").select("*").order("type"),
      ]);
      setCustomers(custs ?? []);
      setTemplates(tmpls ?? []);
    }
    load();
  }, []);

  const template = useMemo(
    () => templates.find((t) => t.type === type),
    [templates, type]
  );

  const customer = useMemo(
    () => customers.find((c) => c.id === customerId),
    [customers, customerId]
  );

  const fieldSpecs = useMemo(() => {
    if (!template) return [] as FieldSpec[];
    return buildFieldSpecs(extractPlaceholders(template.content_html));
  }, [template]);

  // When the template changes, reset field values and apply any defaults.
  useEffect(() => {
    if (!template) {
      setFieldValues({});
      return;
    }
    const next: Record<string, string> = {};
    for (const spec of fieldSpecs) {
      next[spec.key] = spec.defaultValue ?? "";
    }
    // Default effective_date to today if present.
    if (fieldSpecs.some((f) => f.key === "effective_date")) {
      const today = new Date();
      next["effective_date"] = today.toISOString().slice(0, 10);
    }
    setFieldValues(next);
  }, [template?.id]); // eslint-disable-line react-hooks/exhaustive-deps

  const previewHtml = useMemo(() => {
    if (!template || !customer) return "";
    return substitute(template.content_html, customer, fieldValues, fieldSpecs);
  }, [template, customer, fieldValues, fieldSpecs]);

  const missingFields = fieldSpecs.filter(
    (spec) => !(fieldValues[spec.key] ?? "").trim()
  );

  async function handleSend() {
    setError("");

    if (!customerId || !type || !template || !customer) {
      setError("Please select a customer and template.");
      return;
    }
    if (missingFields.length > 0) {
      setError(
        `Please fill in: ${missingFields.map((f) => f.label).join(", ")}`
      );
      return;
    }

    setSaving(true);

    try {
      const rendered = substitute(
        template.content_html,
        customer,
        fieldValues,
        fieldSpecs
      );

      const createRes = await fetch("/api/documents/create", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          customer_id: customerId,
          template_id: template.id,
          type,
          title: `${docTypes.find((d) => d.value === type)?.label} for ${
            customer.name
          }`,
          content_html: rendered,
        }),
      });

      if (!createRes.ok) {
        const body = await createRes.json();
        throw new Error(body.error || "Failed to create document");
      }

      const doc = await createRes.json();

      await fetch("/api/documents/send", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ document_id: doc.id }),
      });

      router.push("/admin/documents");
    } catch (err: unknown) {
      setError(err instanceof Error ? err.message : "Something went wrong");
      setSaving(false);
    }
  }

  function updateField(key: string, value: string) {
    setFieldValues((prev) => ({ ...prev, [key]: value }));
  }

  const ready = customerId && type && template && customer;

  return (
    <div>
      <Link
        href="/admin/documents"
        className="inline-flex items-center gap-1.5 text-sm text-ink-muted hover:text-ink"
      >
        <ArrowLeft className="h-4 w-4" />
        Back to Documents
      </Link>

      <h1 className="mt-4 text-2xl font-bold text-ink">New Document</h1>
      <p className="mt-1 text-ink-muted">
        Pick a customer and a template, fill in the deal-specific details, and
        send it for signing.
      </p>

      {error && (
        <div className="mt-4 rounded-lg bg-red-500/15 px-4 py-3 text-sm text-red-300">
          {error}
        </div>
      )}

      <div className="mt-8 grid grid-cols-2 gap-6">
        <div>
          <label className="mb-1.5 block text-sm font-medium text-ink">
            Customer <span className="text-red-500">*</span>
          </label>
          <select
            value={customerId}
            onChange={(e) => setCustomerId(e.target.value)}
            className="w-full rounded-lg border border-[var(--color-surface2)] bg-[var(--color-base)] px-4 py-2.5 text-sm text-ink outline-none focus:border-patina"
          >
            <option value="">Select a customer</option>
            {customers.map((c) => (
              <option key={c.id} value={c.id}>
                {c.name} ({c.email})
              </option>
            ))}
          </select>
        </div>

        <div>
          <label className="mb-1.5 block text-sm font-medium text-ink">
            Template Type <span className="text-red-500">*</span>
          </label>
          <select
            value={type}
            onChange={(e) => setType(e.target.value as DocumentType)}
            className="w-full rounded-lg border border-[var(--color-surface2)] bg-[var(--color-base)] px-4 py-2.5 text-sm text-ink outline-none focus:border-patina"
          >
            <option value="">Select a type</option>
            {docTypes.map((d) => (
              <option key={d.value} value={d.value}>
                {d.label}
              </option>
            ))}
          </select>
        </div>
      </div>

      {ready && (
        <div className="mt-8 grid grid-cols-2 gap-6">
          <div>
            <h2 className="text-sm font-semibold text-ink">
              Deal details
            </h2>
            <p className="mt-0.5 text-xs text-ink-muted">
              These fill in the blanks for this specific agreement. Customer
              name, address, and contact info come from the customer record
              automatically.
            </p>

            {fieldSpecs.length === 0 ? (
              <div className="mt-4 rounded-lg border border-dashed border-[var(--color-surface2)] bg-[var(--color-surface1)] px-4 py-6 text-center text-sm text-ink-muted">
                This template has no deal-specific fields. Ready to send.
              </div>
            ) : (
              <div className="mt-4 space-y-4">
                {fieldSpecs.map((spec) => (
                  <div key={spec.key}>
                    <label
                      htmlFor={`field-${spec.key}`}
                      className="mb-1 block text-sm font-medium text-ink"
                    >
                      {spec.label} <span className="text-red-500">*</span>
                    </label>
                    {spec.kind === "textarea" ? (
                      <textarea
                        id={`field-${spec.key}`}
                        value={fieldValues[spec.key] ?? ""}
                        onChange={(e) => updateField(spec.key, e.target.value)}
                        placeholder={spec.placeholder}
                        rows={spec.key === "payment_terms" ? 5 : 4}
                        className="w-full rounded-lg border border-[var(--color-surface2)] bg-[var(--color-base)] px-3 py-2 text-sm text-ink outline-none focus:border-patina"
                      />
                    ) : (
                      <input
                        id={`field-${spec.key}`}
                        type={spec.kind === "date" ? "date" : "text"}
                        value={fieldValues[spec.key] ?? ""}
                        onChange={(e) => updateField(spec.key, e.target.value)}
                        placeholder={spec.placeholder}
                        className="w-full rounded-lg border border-[var(--color-surface2)] bg-[var(--color-base)] px-3 py-2 text-sm text-ink outline-none focus:border-patina"
                      />
                    )}
                    {spec.helper && (
                      <p className="mt-1 text-xs text-ink-muted">
                        {spec.helper}
                      </p>
                    )}
                  </div>
                ))}
              </div>
            )}
          </div>

          <div>
            <h2 className="text-sm font-semibold text-ink">Preview</h2>
            <p className="mt-0.5 text-xs text-ink-muted">
              This is what the customer will see when they open the signing
              link.
            </p>
            <div
              className="prose prose-sm mt-4 h-[600px] max-w-none overflow-auto rounded-lg border border-[var(--color-surface2)] bg-white p-6 text-[#0f172a]"
              dangerouslySetInnerHTML={{ __html: previewHtml }}
            />
          </div>
        </div>
      )}

      {ready && (
        <div className="mt-8 flex gap-3">
          <button
            type="button"
            onClick={handleSend}
            disabled={saving}
            className="btn-patina gap-2"
          >
            <Send className="h-4 w-4" />
            {saving ? "Sending..." : "Send for Signing"}
          </button>
        </div>
      )}
    </div>
  );
}
