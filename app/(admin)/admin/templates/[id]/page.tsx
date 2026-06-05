"use client";

import { useEffect, useMemo, useRef, useState } from "react";
import { useParams } from "next/navigation";
import { createClient } from "@/lib/supabase/client";
import type { DocumentTemplateRow, DocumentType } from "@/types/database";
import { ArrowLeft, Plus, Save } from "lucide-react";
import Link from "next/link";
import {
  TemplateEditor,
  type TemplateEditorHandle,
} from "@/components/admin/template-editor";
import {
  renderSignedGridHtml,
  substituteSignatureGrid,
} from "@/lib/signing/legal-doc";

// Placeholders the admin can insert via the sidebar. These mirror the set
// the new-document form knows how to auto-fill or ask for.
const PLACEHOLDER_CATALOG: {
  name: string;
  label: string;
  description: string;
  autoFill: boolean;
}[] = [
  {
    name: "customer_name",
    label: "Customer Name",
    description: "Full name of the customer",
    autoFill: true,
  },
  {
    name: "customer_company",
    label: "Customer Company",
    description: "Customer's business or organization name",
    autoFill: true,
  },
  {
    name: "customer_address",
    label: "Customer Address",
    description: "Street address on file",
    autoFill: true,
  },
  {
    name: "customer_email",
    label: "Customer Email",
    description: "Email on file",
    autoFill: true,
  },
  {
    name: "customer_phone",
    label: "Customer Phone",
    description: "Phone number on file",
    autoFill: true,
  },
  {
    name: "date",
    label: "Today's Date",
    description: "Date the document is generated",
    autoFill: true,
  },
  {
    name: "effective_date",
    label: "Effective Date",
    description: "Deal-specific: set at document creation time",
    autoFill: false,
  },
  {
    name: "system_type",
    label: "System Type",
    description: "e.g. access control, surveillance, networking",
    autoFill: false,
  },
  {
    name: "warranty_period",
    label: "Warranty Period",
    description: "e.g. 12 months, 2 years",
    autoFill: false,
  },
  {
    name: "installation_date",
    label: "Installation Date",
    description: "Scheduled install start date",
    autoFill: false,
  },
  {
    name: "equipment_list",
    label: "Equipment List",
    description: "Itemized equipment being installed",
    autoFill: false,
  },
  {
    name: "monthly_rate",
    label: "Monthly Rate",
    description: "For monitoring agreements",
    autoFill: false,
  },
  {
    name: "payment_terms",
    label: "Payment Terms",
    description: "Net terms, deposit, overdue handling",
    autoFill: false,
  },
];

// Mock customer data used to render the live preview so Matt can see what
// the template will look like once it's filled in for a real customer.
const MOCK_SUBSTITUTIONS: Record<string, string> = {
  customer_name: "Ava Rosenfeld",
  customer_company: "Rosenfeld Family Dentistry",
  customer_address: "128 SW Main St, Portland, OR 97204",
  customer_email: "ava@rosenfelddental.com",
  customer_phone: "(610) 555-0188",
  date: new Date().toLocaleDateString("en-US", {
    year: "numeric",
    month: "long",
    day: "numeric",
  }),
  effective_date: new Date().toLocaleDateString("en-US", {
    year: "numeric",
    month: "long",
    day: "numeric",
  }),
  system_type: "access control, surveillance, and networking",
  warranty_period: "12 months",
  installation_date: new Date(
    Date.now() + 7 * 24 * 60 * 60 * 1000
  ).toLocaleDateString("en-US", {
    year: "numeric",
    month: "long",
    day: "numeric",
  }),
  equipment_list:
    "Hikvision 8-channel NVR (1)<br />4MP dome cameras (6)<br />CAT6 cabling and termination",
  monthly_rate: "$125.00",
  payment_terms:
    "Client agrees to pay all invoices within thirty (30) days of the invoice date. Overdue balances will accrue interest at a rate of 1.5% per month. Provider reserves the right to suspend services if payment is more than sixty (60) days past due.",
};

function renderPreview(templateHtml: string): string {
  // Substitute mock values for every {{placeholder}} except signature_grid.
  let html = templateHtml;
  for (const [key, value] of Object.entries(MOCK_SUBSTITUTIONS)) {
    html = html.replace(new RegExp(`\\{\\{${key}\\}\\}`, "g"), value);
  }
  // Render the signature grid as an empty (awaiting) state for the preview.
  const grid = renderSignedGridHtml({
    provider: null,
    client: null,
    clientLabel: MOCK_SUBSTITUTIONS.customer_company,
  });
  return substituteSignatureGrid(html, grid);
}

export default function TemplateEditorPage() {
  const { id } = useParams<{ id: string }>();
  const supabase = createClient();
  const editorRef = useRef<TemplateEditorHandle>(null);

  const [template, setTemplate] = useState<DocumentTemplateRow | null>(null);
  const [html, setHtml] = useState("");
  const [saving, setSaving] = useState(false);
  const [saved, setSaved] = useState(false);
  const [loading, setLoading] = useState(true);

  const typeStyles: Record<DocumentType, string> = {
    msa: "bg-purple-500/15 text-purple-300",
    installation: "bg-blue-500/15 text-blue-300",
    monitoring: "bg-orange-500/15 text-orange-300",
  };

  useEffect(() => {
    async function load() {
      const { data } = await supabase
        .from("document_templates")
        .select("*")
        .eq("id", id)
        .single();
      if (data) {
        setTemplate(data);
        setHtml(data.content_html);
      }
      setLoading(false);
    }
    load();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [id]);

  const previewHtml = useMemo(() => renderPreview(html), [html]);

  async function handleSave() {
    if (!template) return;
    setSaving(true);
    setSaved(false);

    await supabase
      .from("document_templates")
      .update({
        content_html: html,
        version: template.version + 1,
        updated_at: new Date().toISOString(),
      })
      .eq("id", id);

    setTemplate({ ...template, version: template.version + 1 });
    setSaving(false);
    setSaved(true);
    setTimeout(() => setSaved(false), 3000);
  }

  function insertPlaceholder(name: string) {
    editorRef.current?.insertPlaceholder(name);
  }

  if (loading) {
    return (
      <div className="flex items-center justify-center py-20">
        <div className="h-8 w-8 animate-spin rounded-full border-2 border-patina border-t-transparent" />
      </div>
    );
  }

  if (!template) {
    return (
      <div className="py-20 text-center text-ink-faint">
        Template not found.
      </div>
    );
  }

  return (
    <div>
      <Link
        href="/admin/templates"
        className="inline-flex items-center gap-1.5 text-sm text-ink-muted hover:text-ink"
      >
        <ArrowLeft className="h-4 w-4" />
        Back to Templates
      </Link>

      <div className="mt-4 flex items-center justify-between">
        <div className="flex items-center gap-3">
          <h1 className="text-2xl font-bold text-ink">{template.name}</h1>
          <span
            className={`inline-flex rounded-full px-2.5 py-0.5 text-xs font-medium uppercase ${typeStyles[template.type]}`}
          >
            {template.type}
          </span>
          <span className="text-sm text-ink-faint">v{template.version}</span>
        </div>
        <button
          onClick={handleSave}
          disabled={saving}
          className="btn-patina gap-2"
        >
          <Save className="h-4 w-4" />
          {saving ? "Saving..." : saved ? "Saved!" : "Save"}
        </button>
      </div>

      <p className="mt-2 max-w-3xl text-sm text-ink-muted">
        Edit the wording below. Blue pills are placeholders — they&apos;ll be
        filled in with real customer data when you create a document. The live
        preview on the right shows the template with mock customer data.
      </p>

      <div className="mt-6 grid grid-cols-12 gap-6">
        {/* Editor */}
        <div className="col-span-7">
          <div className="mb-2 text-xs font-semibold uppercase tracking-wider text-ink-muted">
            Template
          </div>
          <TemplateEditor
            ref={editorRef}
            initialHtml={template.content_html}
            onChange={setHtml}
          />
        </div>

        {/* Live preview */}
        <div className="col-span-5">
          <div className="mb-2 text-xs font-semibold uppercase tracking-wider text-ink-muted">
            Preview with mock data
          </div>
          <div className="sticky top-8">
            <div
              className="doc-prose max-h-[calc(100vh-8rem)] overflow-auto rounded-xl border border-[var(--color-surface2)] bg-white p-6"
              dangerouslySetInnerHTML={{ __html: previewHtml }}
            />
          </div>
        </div>
      </div>

      {/* Placeholder catalog */}
      <div className="mt-8">
        <div className="mb-2 text-xs font-semibold uppercase tracking-wider text-ink-muted">
          Available placeholders — click to insert
        </div>
        <div className="grid grid-cols-1 gap-3 sm:grid-cols-2 lg:grid-cols-3">
          {PLACEHOLDER_CATALOG.map((p) => (
            <button
              key={p.name}
              type="button"
              onClick={() => insertPlaceholder(p.name)}
              className="group flex items-start justify-between gap-3 rounded-lg border border-[var(--color-surface2)] bg-[var(--color-surface1)] px-4 py-3 text-left transition-colors hover:border-patina hover:bg-[var(--color-surface2)]"
            >
              <div>
                <div className="flex items-center gap-2">
                  <span className="text-sm font-semibold text-ink">
                    {p.label}
                  </span>
                  <span
                    className={`inline-flex rounded-full px-2 py-0.5 text-[10px] font-medium uppercase ${
                      p.autoFill
                        ? "bg-green-500/15 text-green-300"
                        : "bg-amber-500/15 text-amber-300"
                    }`}
                  >
                    {p.autoFill ? "Auto-filled" : "Per document"}
                  </span>
                </div>
                <p className="mt-0.5 text-xs text-ink-muted">{p.description}</p>
              </div>
              <Plus className="h-4 w-4 shrink-0 text-ink-faint group-hover:text-patina" />
            </button>
          ))}
        </div>
      </div>
    </div>
  );
}
