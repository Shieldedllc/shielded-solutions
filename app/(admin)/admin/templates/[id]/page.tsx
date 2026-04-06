"use client";

import { useEffect, useState } from "react";
import { useParams } from "next/navigation";
import { createClient } from "@/lib/supabase/client";
import type { DocumentTemplateRow, DocumentType } from "@/types/database";
import { ArrowLeft, Save } from "lucide-react";
import Link from "next/link";

const placeholders = [
  "{{customer_name}}",
  "{{customer_email}}",
  "{{customer_company}}",
  "{{customer_phone}}",
  "{{customer_address}}",
  "{{date}}",
];

export default function TemplateEditorPage() {
  const { id } = useParams<{ id: string }>();
  const supabase = createClient();

  const [template, setTemplate] = useState<DocumentTemplateRow | null>(null);
  const [html, setHtml] = useState("");
  const [saving, setSaving] = useState(false);
  const [saved, setSaved] = useState(false);
  const [loading, setLoading] = useState(true);

  const typeStyles: Record<DocumentType, string> = {
    msa: "bg-purple-100 text-purple-700",
    installation: "bg-blue-100 text-blue-700",
    monitoring: "bg-orange-100 text-orange-700",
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
  }, [id]);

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

  if (loading) {
    return (
      <div className="flex items-center justify-center py-20">
        <div className="h-8 w-8 animate-spin rounded-full border-2 border-brand-500 border-t-transparent" />
      </div>
    );
  }

  if (!template) {
    return (
      <div className="py-20 text-center text-gray-400">
        Template not found.
      </div>
    );
  }

  return (
    <div>
      <Link
        href="/admin/templates"
        className="inline-flex items-center gap-1.5 text-sm text-gray-500 hover:text-charcoal"
      >
        <ArrowLeft className="h-4 w-4" />
        Back to Templates
      </Link>

      <div className="mt-4 flex items-center justify-between">
        <div className="flex items-center gap-3">
          <h1 className="text-2xl font-bold text-charcoal">
            {template.name}
          </h1>
          <span
            className={`inline-flex rounded-full px-2.5 py-0.5 text-xs font-medium uppercase ${typeStyles[template.type]}`}
          >
            {template.type}
          </span>
          <span className="text-sm text-gray-400">v{template.version}</span>
        </div>
        <button
          onClick={handleSave}
          disabled={saving}
          className="btn-primary gap-2"
        >
          <Save className="h-4 w-4" />
          {saving ? "Saving..." : saved ? "Saved!" : "Save"}
        </button>
      </div>

      <div className="mt-8 grid grid-cols-3 gap-6">
        <div className="col-span-2 space-y-4">
          <div>
            <label className="mb-1.5 block text-sm font-medium text-charcoal">
              Template HTML
            </label>
            <textarea
              value={html}
              onChange={(e) => setHtml(e.target.value)}
              rows={28}
              className="w-full rounded-lg border border-gray-200 px-4 py-3 font-mono text-sm outline-none focus:border-brand-500 focus:ring-1 focus:ring-brand-500"
            />
          </div>

          <div>
            <label className="mb-1.5 block text-sm font-medium text-charcoal">
              Preview
            </label>
            <div
              className="rounded-lg border border-gray-200 bg-white p-6"
              dangerouslySetInnerHTML={{ __html: html }}
            />
          </div>
        </div>

        <div>
          <div className="sticky top-8 rounded-xl border border-gray-200 bg-gray-50 p-5">
            <h3 className="text-sm font-semibold text-charcoal">
              Available Placeholders
            </h3>
            <p className="mt-1 text-xs text-gray-500">
              Use these in your template HTML. They will be replaced with
              customer data when generating a document.
            </p>
            <div className="mt-4 space-y-2">
              {placeholders.map((p) => (
                <div
                  key={p}
                  className="rounded-md bg-white px-3 py-2 font-mono text-xs text-brand-600 shadow-sm"
                >
                  {p}
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
