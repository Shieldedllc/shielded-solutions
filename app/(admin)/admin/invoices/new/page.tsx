"use client";

import { Suspense, useEffect, useState } from "react";
import { useRouter, useSearchParams } from "next/navigation";
import { createClient } from "@/lib/supabase/client";
import { formatCurrency } from "@/lib/utils";
import type { CustomerRow, LineItem } from "@/types/database";
import { ArrowLeft, Plus, Trash2 } from "lucide-react";
import Link from "next/link";

function emptyLineItem(): LineItem {
  return { description: "", quantity: 1, unit_amount: 0 };
}

export default function NewInvoicePage() {
  return (
    <Suspense
      fallback={
        <div className="flex items-center justify-center py-20">
          <div className="h-8 w-8 animate-spin rounded-full border-2 border-patina border-t-transparent" />
        </div>
      }
    >
      <NewInvoiceContent />
    </Suspense>
  );
}

function NewInvoiceContent() {
  const router = useRouter();
  const searchParams = useSearchParams();
  const supabase = createClient();

  const [customers, setCustomers] = useState<CustomerRow[]>([]);
  const [customerId, setCustomerId] = useState(
    searchParams.get("customer") ?? ""
  );
  const [lineItems, setLineItems] = useState<LineItem[]>([emptyLineItem()]);
  const [dueDate, setDueDate] = useState("");
  const [description, setDescription] = useState("");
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

  const total = lineItems.reduce(
    (sum, item) => sum + item.quantity * item.unit_amount,
    0
  );

  function updateLineItem(
    index: number,
    field: keyof LineItem,
    value: string | number
  ) {
    setLineItems((prev) =>
      prev.map((item, i) => (i === index ? { ...item, [field]: value } : item))
    );
  }

  function removeLineItem(index: number) {
    setLineItems((prev) => prev.filter((_, i) => i !== index));
  }

  async function handleSubmit(send: boolean) {
    setSaving(true);
    setError("");

    const validItems = lineItems.filter(
      (item) => item.description && item.quantity > 0 && item.unit_amount > 0
    );

    if (!customerId || validItems.length === 0 || !dueDate) {
      setError("Please fill in all required fields and add at least one line item.");
      setSaving(false);
      return;
    }

    try {
      const res = await fetch("/api/invoices/create", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          customer_id: customerId,
          line_items: validItems,
          due_date: dueDate,
          description,
        }),
      });

      if (!res.ok) {
        const body = await res.json();
        throw new Error(body.error || "Failed to create invoice");
      }

      const invoice = await res.json();

      if (send) {
        await fetch("/api/invoices/send", {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({ invoice_id: invoice.id }),
        });
      }

      router.push("/admin/invoices");
    } catch (err: unknown) {
      setError(err instanceof Error ? err.message : "Something went wrong");
      setSaving(false);
    }
  }

  return (
    <div className="mx-auto max-w-3xl">
      <Link
        href="/admin/invoices"
        className="inline-flex items-center gap-1.5 text-sm text-ink-muted hover:text-ink"
      >
        <ArrowLeft className="h-4 w-4" />
        Back to Invoices
      </Link>

      <h1 className="mt-4 text-2xl font-bold text-ink">New Invoice</h1>
      <p className="mt-1 text-ink-muted">
        Create and optionally send an invoice to a customer.
      </p>

      {error && (
        <div className="mt-4 rounded-lg bg-red-500/15 px-4 py-3 text-sm text-red-300">
          {error}
        </div>
      )}

      <div className="mt-8 space-y-6">
        <div className="grid grid-cols-2 gap-6">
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
              Due Date <span className="text-red-500">*</span>
            </label>
            <input
              type="date"
              value={dueDate}
              onChange={(e) => setDueDate(e.target.value)}
              className="w-full rounded-lg border border-[var(--color-surface2)] bg-[var(--color-base)] px-4 py-2.5 text-sm text-ink outline-none focus:border-patina"
            />
          </div>
        </div>

        <div>
          <label className="mb-1.5 block text-sm font-medium text-ink">
            Description
          </label>
          <textarea
            value={description}
            onChange={(e) => setDescription(e.target.value)}
            rows={3}
            className="w-full rounded-lg border border-[var(--color-surface2)] bg-[var(--color-base)] px-4 py-2.5 text-sm text-ink outline-none focus:border-patina"
          />
        </div>

        <div>
          <div className="mb-3 flex items-center justify-between">
            <label className="text-sm font-medium text-ink">
              Line Items <span className="text-red-500">*</span>
            </label>
            <button
              type="button"
              onClick={() =>
                setLineItems((prev) => [...prev, emptyLineItem()])
              }
              className="inline-flex items-center gap-1 text-sm font-medium text-patina hover:text-[var(--color-patina-hot)]"
            >
              <Plus className="h-4 w-4" />
              Add Item
            </button>
          </div>

          <div className="space-y-3">
            {lineItems.map((item, i) => (
              <div
                key={i}
                className="flex items-start gap-3 rounded-lg border border-[var(--color-surface2)] p-4"
              >
                <div className="flex-1">
                  <input
                    placeholder="Description"
                    value={item.description}
                    onChange={(e) =>
                      updateLineItem(i, "description", e.target.value)
                    }
                    className="w-full rounded border border-[var(--color-surface2)] bg-[var(--color-base)] px-3 py-2 text-sm text-ink outline-none focus:border-patina"
                  />
                </div>
                <div className="w-24">
                  <input
                    type="number"
                    min={1}
                    placeholder="Qty"
                    value={item.quantity}
                    onChange={(e) =>
                      updateLineItem(i, "quantity", parseInt(e.target.value) || 0)
                    }
                    className="w-full rounded border border-[var(--color-surface2)] bg-[var(--color-base)] px-3 py-2 text-sm text-ink outline-none focus:border-patina"
                  />
                </div>
                <div className="w-32">
                  <input
                    type="number"
                    min={0}
                    placeholder="Unit price (cents)"
                    value={item.unit_amount || ""}
                    onChange={(e) =>
                      updateLineItem(
                        i,
                        "unit_amount",
                        parseInt(e.target.value) || 0
                      )
                    }
                    className="w-full rounded border border-[var(--color-surface2)] bg-[var(--color-base)] px-3 py-2 text-sm text-ink outline-none focus:border-patina"
                  />
                </div>
                {lineItems.length > 1 && (
                  <button
                    type="button"
                    onClick={() => removeLineItem(i)}
                    className="mt-1 text-ink-faint hover:text-red-400"
                  >
                    <Trash2 className="h-4 w-4" />
                  </button>
                )}
              </div>
            ))}
          </div>
        </div>

        <div className="flex items-center justify-between rounded-lg bg-[var(--color-surface2)] px-6 py-4">
          <span className="text-sm font-medium text-ink-muted">Total</span>
          <span className="text-2xl font-bold text-ink">
            {formatCurrency(total)}
          </span>
        </div>

        <div className="flex gap-3 pt-2">
          <button
            type="button"
            onClick={() => handleSubmit(false)}
            disabled={saving}
            className="btn-ghost"
          >
            {saving ? "Saving..." : "Save as Draft"}
          </button>
          <button
            type="button"
            onClick={() => handleSubmit(true)}
            disabled={saving}
            className="btn-patina"
          >
            {saving ? "Sending..." : "Create & Send"}
          </button>
        </div>
      </div>
    </div>
  );
}
