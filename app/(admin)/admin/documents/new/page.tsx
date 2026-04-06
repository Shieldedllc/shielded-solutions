"use client";

import { Suspense, useEffect, useState } from "react";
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

export default function NewDocumentPage() {
  return (
    <Suspense
      fallback={
        <div className="flex items-center justify-center py-20">
          <div className="h-8 w-8 animate-spin rounded-full border-2 border-brand-500 border-t-transparent" />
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
  const [contentHtml, setContentHtml] = useState("");
  const [previewHtml, setPreviewHtml] = useState("");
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

  useEffect(() => {
    if (!type || !customerId) return;

    const template = templates.find((t) => t.type === type);
    const customer = customers.find((c) => c.id === customerId);

    if (template && customer) {
      let html = template.content_html;
      html = html.replace(/\{\{customer_name\}\}/g, customer.name);
      html = html.replace(/\{\{customer_email\}\}/g, customer.email);
      html = html.replace(
        /\{\{customer_company\}\}/g,
        customer.company ?? ""
      );
      html = html.replace(/\{\{customer_phone\}\}/g, customer.phone ?? "");
      html = html.replace(
        /\{\{customer_address\}\}/g,
        customer.address ?? ""
      );
      html = html.replace(
        /\{\{date\}\}/g,
        new Date().toLocaleDateString("en-US", {
          year: "numeric",
          month: "long",
          day: "numeric",
        })
      );
      setContentHtml(html);
      setPreviewHtml(html);
    }
  }, [type, customerId, templates, customers]);

  function handleContentChange(value: string) {
    setContentHtml(value);
    setPreviewHtml(value);
  }

  async function handleSend() {
    setSaving(true);
    setError("");

    if (!customerId || !type || !contentHtml) {
      setError("Please fill in all required fields.");
      setSaving(false);
      return;
    }

    try {
      const template = templates.find((t) => t.type === type);

      const createRes = await fetch("/api/documents/create", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          customer_id: customerId,
          template_id: template?.id,
          type,
          title: `${docTypes.find((d) => d.value === type)?.label} for ${
            customers.find((c) => c.id === customerId)?.name
          }`,
          content_html: contentHtml,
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

  return (
    <div>
      <Link
        href="/admin/documents"
        className="inline-flex items-center gap-1.5 text-sm text-gray-500 hover:text-charcoal"
      >
        <ArrowLeft className="h-4 w-4" />
        Back to Documents
      </Link>

      <h1 className="mt-4 text-2xl font-bold text-charcoal">New Document</h1>
      <p className="mt-1 text-gray-500">
        Generate a document from a template and send it for signing.
      </p>

      {error && (
        <div className="mt-4 rounded-lg bg-red-50 px-4 py-3 text-sm text-red-700">
          {error}
        </div>
      )}

      <div className="mt-8 grid grid-cols-2 gap-6">
        <div>
          <label className="mb-1.5 block text-sm font-medium text-charcoal">
            Customer <span className="text-red-500">*</span>
          </label>
          <select
            value={customerId}
            onChange={(e) => setCustomerId(e.target.value)}
            className="w-full rounded-lg border border-gray-200 px-4 py-2.5 text-sm outline-none focus:border-brand-500 focus:ring-1 focus:ring-brand-500"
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
          <label className="mb-1.5 block text-sm font-medium text-charcoal">
            Template Type <span className="text-red-500">*</span>
          </label>
          <select
            value={type}
            onChange={(e) => setType(e.target.value as DocumentType)}
            className="w-full rounded-lg border border-gray-200 px-4 py-2.5 text-sm outline-none focus:border-brand-500 focus:ring-1 focus:ring-brand-500"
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

      {contentHtml && (
        <div className="mt-8 grid grid-cols-2 gap-6">
          <div>
            <label className="mb-1.5 block text-sm font-medium text-charcoal">
              Document HTML
            </label>
            <textarea
              value={contentHtml}
              onChange={(e) => handleContentChange(e.target.value)}
              rows={20}
              className="w-full rounded-lg border border-gray-200 px-4 py-3 font-mono text-sm outline-none focus:border-brand-500 focus:ring-1 focus:ring-brand-500"
            />
          </div>

          <div>
            <label className="mb-1.5 block text-sm font-medium text-charcoal">
              Preview
            </label>
            <div
              className="h-[480px] overflow-auto rounded-lg border border-gray-200 bg-white p-6"
              dangerouslySetInnerHTML={{ __html: previewHtml }}
            />
          </div>
        </div>
      )}

      <div className="mt-8 flex gap-3">
        <button
          type="button"
          onClick={handleSend}
          disabled={saving}
          className="btn-primary gap-2"
        >
          <Send className="h-4 w-4" />
          {saving ? "Sending..." : "Send for Signing"}
        </button>
      </div>
    </div>
  );
}
