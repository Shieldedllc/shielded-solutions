"use client";

import { useEffect, useState, useRef } from "react";
import { useRouter } from "next/navigation";
import { createClient } from "@/lib/supabase/client";
import type { CustomerRow, DocumentType } from "@/types/database";
import { ArrowLeft, Upload, Send } from "lucide-react";
import Link from "next/link";

const docTypes: { label: string; value: DocumentType }[] = [
  { label: "Master Service Agreement", value: "msa" },
  { label: "Installation Agreement", value: "installation" },
  { label: "Monitoring Agreement", value: "monitoring" },
];

export default function UploadDocumentPage() {
  const router = useRouter();
  const supabase = createClient();
  const fileRef = useRef<HTMLInputElement>(null);

  const [customers, setCustomers] = useState<CustomerRow[]>([]);
  const [customerId, setCustomerId] = useState("");
  const [type, setType] = useState<DocumentType | "">("");
  const [title, setTitle] = useState("");
  const [file, setFile] = useState<File | null>(null);
  const [saving, setSaving] = useState(false);
  const [error, setError] = useState("");

  useEffect(() => {
    async function load() {
      const { data } = await supabase
        .from("customers")
        .select("*")
        .order("name");
      setCustomers(data ?? []);
    }
    load();
  }, []);

  function handleFileChange(e: React.ChangeEvent<HTMLInputElement>) {
    const selected = e.target.files?.[0];
    if (!selected) return;

    if (selected.type !== "application/pdf") {
      setError("Only PDF files are accepted.");
      return;
    }

    if (selected.size > 10 * 1024 * 1024) {
      setError("File must be under 10MB.");
      return;
    }

    setError("");
    setFile(selected);
  }

  async function handleSubmit(send: boolean) {
    setSaving(true);
    setError("");

    if (!customerId || !type || !title || !file) {
      setError("Please fill in all required fields and select a file.");
      setSaving(false);
      return;
    }

    try {
      const formData = new FormData();
      formData.append("customer_id", customerId);
      formData.append("type", type);
      formData.append("title", title);
      formData.append("file", file);

      const uploadRes = await fetch("/api/documents/upload", {
        method: "POST",
        body: formData,
      });

      if (!uploadRes.ok) {
        const body = await uploadRes.json();
        throw new Error(body.error || "Failed to upload document");
      }

      const doc = await uploadRes.json();

      if (send) {
        await fetch("/api/documents/send", {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({ document_id: doc.id }),
        });
      }

      router.push("/admin/documents");
    } catch (err: unknown) {
      setError(err instanceof Error ? err.message : "Something went wrong");
      setSaving(false);
    }
  }

  return (
    <div className="mx-auto max-w-2xl">
      <Link
        href="/admin/documents"
        className="inline-flex items-center gap-1.5 text-sm text-ink-muted hover:text-ink"
      >
        <ArrowLeft className="h-4 w-4" />
        Back to Documents
      </Link>

      <h1 className="mt-4 text-2xl font-bold text-ink">
        Upload Document
      </h1>
      <p className="mt-1 text-ink-muted">
        Upload a PDF document to send for signing.
      </p>

      {error && (
        <div className="mt-4 rounded-lg bg-red-500/15 px-4 py-3 text-sm text-red-300">
          {error}
        </div>
      )}

      <div className="mt-8 space-y-6">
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
            Document Type <span className="text-red-500">*</span>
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

        <div>
          <label className="mb-1.5 block text-sm font-medium text-ink">
            Title <span className="text-red-500">*</span>
          </label>
          <input
            value={title}
            onChange={(e) => setTitle(e.target.value)}
            className="w-full rounded-lg border border-[var(--color-surface2)] bg-[var(--color-base)] px-4 py-2.5 text-sm text-ink outline-none focus:border-patina"
          />
        </div>

        <div>
          <label className="mb-1.5 block text-sm font-medium text-ink">
            File (PDF, max 10MB) <span className="text-red-500">*</span>
          </label>
          <div
            onClick={() => fileRef.current?.click()}
            className="flex cursor-pointer flex-col items-center justify-center rounded-lg border-2 border-dashed border-[var(--color-surface2)] px-6 py-10 transition-colors hover:border-patina"
          >
            <Upload className="h-10 w-10 text-ink-faint" />
            <p className="mt-2 text-sm text-ink-muted">
              {file ? file.name : "Click to select a PDF file"}
            </p>
            {file && (
              <p className="mt-1 text-xs text-ink-faint">
                {(file.size / 1024 / 1024).toFixed(2)} MB
              </p>
            )}
          </div>
          <input
            ref={fileRef}
            type="file"
            accept=".pdf,application/pdf"
            onChange={handleFileChange}
            className="hidden"
          />
        </div>

        <div className="flex gap-3 pt-2">
          <button
            type="button"
            onClick={() => handleSubmit(false)}
            disabled={saving}
            className="btn-ghost"
          >
            {saving ? "Uploading..." : "Upload Only"}
          </button>
          <button
            type="button"
            onClick={() => handleSubmit(true)}
            disabled={saving}
            className="btn-patina gap-2"
          >
            <Send className="h-4 w-4" />
            {saving ? "Sending..." : "Upload & Send for Signing"}
          </button>
        </div>
      </div>
    </div>
  );
}
