"use client";

import { useEffect, useState } from "react";
import { useParams, useRouter } from "next/navigation";
import { createClient } from "@/lib/supabase/client";
import { DataTable } from "@/components/admin/data-table";
import { formatCurrency, formatDate } from "@/lib/utils";
import type {
  CustomerRow,
  InvoiceRow,
  DocumentRow,
} from "@/types/database";
import { ArrowLeft, Receipt, FileText } from "lucide-react";
import Link from "next/link";

export default function CustomerDetailPage() {
  const { id } = useParams<{ id: string }>();
  const router = useRouter();
  const supabase = createClient();

  const [customer, setCustomer] = useState<CustomerRow | null>(null);
  const [invoices, setInvoices] = useState<InvoiceRow[]>([]);
  const [documents, setDocuments] = useState<DocumentRow[]>([]);
  const [saving, setSaving] = useState(false);
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    async function load() {
      const [{ data: cust }, { data: invs }, { data: docs }] =
        await Promise.all([
          supabase.from("customers").select("*").eq("id", id).single(),
          supabase
            .from("invoices")
            .select("*")
            .eq("customer_id", id)
            .order("created_at", { ascending: false })
            .limit(10),
          supabase
            .from("documents")
            .select("*")
            .eq("customer_id", id)
            .order("created_at", { ascending: false })
            .limit(10),
        ]);
      setCustomer(cust);
      setInvoices(invs ?? []);
      setDocuments(docs ?? []);
      setLoading(false);
    }
    load();
  }, [id]);

  async function handleSave(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    setSaving(true);
    setError("");

    const form = new FormData(e.currentTarget);
    const payload = {
      name: form.get("name") as string,
      email: form.get("email") as string,
      company: (form.get("company") as string) || null,
      phone: (form.get("phone") as string) || null,
      address: (form.get("address") as string) || null,
    };

    const { error: err } = await supabase
      .from("customers")
      .update(payload)
      .eq("id", id);

    if (err) {
      setError(err.message);
    }
    setSaving(false);
  }

  if (loading) {
    return (
      <div className="flex items-center justify-center py-20">
        <div className="h-8 w-8 animate-spin rounded-full border-2 border-patina border-t-transparent" />
      </div>
    );
  }

  if (!customer) {
    return (
      <div className="py-20 text-center text-ink-faint">
        Customer not found.
      </div>
    );
  }

  const invoiceColumns = [
    {
      key: "status",
      label: "Status",
      render: (row: InvoiceRow) => <StatusBadge status={row.status} />,
    },
    {
      key: "amount",
      label: "Amount",
      render: (row: InvoiceRow) => formatCurrency(row.amount),
    },
    {
      key: "created_at",
      label: "Date",
      render: (row: InvoiceRow) => formatDate(row.created_at),
    },
  ];

  const documentColumns = [
    {
      key: "type",
      label: "Type",
      render: (row: DocumentRow) => (
        <span className="capitalize">{row.type}</span>
      ),
    },
    { key: "title", label: "Title" },
    {
      key: "status",
      label: "Status",
      render: (row: DocumentRow) => <StatusBadge status={row.status} />,
    },
    {
      key: "created_at",
      label: "Date",
      render: (row: DocumentRow) => formatDate(row.created_at),
    },
  ];

  return (
    <div>
      <Link
        href="/admin/customers"
        className="inline-flex items-center gap-1.5 text-sm text-ink-muted hover:text-ink"
      >
        <ArrowLeft className="h-4 w-4" />
        Back to Customers
      </Link>

      <div className="mt-4 flex items-center justify-between">
        <h1 className="text-2xl font-bold text-ink">{customer.name}</h1>
        <div className="flex gap-3">
          <Link
            href={`/admin/invoices/new?customer=${id}`}
            className="btn-patina gap-2"
          >
            <Receipt className="h-4 w-4" />
            Create Invoice
          </Link>
          <Link
            href={`/admin/documents/new?customer=${id}`}
            className="btn-ghost gap-2"
          >
            <FileText className="h-4 w-4" />
            Send Document
          </Link>
        </div>
      </div>

      {error && (
        <div className="mt-4 rounded-lg bg-red-500/15 px-4 py-3 text-sm text-red-300">
          {error}
        </div>
      )}

      <form onSubmit={handleSave} className="mt-8 grid grid-cols-2 gap-6">
        <div>
          <label className="mb-1.5 block text-sm font-medium text-ink">
            Name
          </label>
          <input
            name="name"
            defaultValue={customer.name}
            required
            className="w-full rounded-lg border border-[var(--color-surface2)] bg-[var(--color-base)] px-4 py-2.5 text-sm text-ink outline-none focus:border-patina"
          />
        </div>
        <div>
          <label className="mb-1.5 block text-sm font-medium text-ink">
            Email
          </label>
          <input
            name="email"
            type="email"
            defaultValue={customer.email}
            required
            className="w-full rounded-lg border border-[var(--color-surface2)] bg-[var(--color-base)] px-4 py-2.5 text-sm text-ink outline-none focus:border-patina"
          />
        </div>
        <div>
          <label className="mb-1.5 block text-sm font-medium text-ink">
            Company
          </label>
          <input
            name="company"
            defaultValue={customer.company ?? ""}
            className="w-full rounded-lg border border-[var(--color-surface2)] bg-[var(--color-base)] px-4 py-2.5 text-sm text-ink outline-none focus:border-patina"
          />
        </div>
        <div>
          <label className="mb-1.5 block text-sm font-medium text-ink">
            Phone
          </label>
          <input
            name="phone"
            type="tel"
            defaultValue={customer.phone ?? ""}
            className="w-full rounded-lg border border-[var(--color-surface2)] bg-[var(--color-base)] px-4 py-2.5 text-sm text-ink outline-none focus:border-patina"
          />
        </div>
        <div className="col-span-2">
          <label className="mb-1.5 block text-sm font-medium text-ink">
            Address
          </label>
          <textarea
            name="address"
            rows={3}
            defaultValue={customer.address ?? ""}
            className="w-full rounded-lg border border-[var(--color-surface2)] bg-[var(--color-base)] px-4 py-2.5 text-sm text-ink outline-none focus:border-patina"
          />
        </div>
        <div>
          <button type="submit" disabled={saving} className="btn-patina">
            {saving ? "Saving..." : "Save Changes"}
          </button>
        </div>
      </form>

      <div className="mt-12">
        <h2 className="text-lg font-semibold text-ink">
          Recent Invoices
        </h2>
        <div className="mt-4">
          <DataTable
            columns={invoiceColumns}
            data={invoices}
            emptyMessage="No invoices for this customer."
          />
        </div>
      </div>

      <div className="mt-10">
        <h2 className="text-lg font-semibold text-ink">
          Recent Documents
        </h2>
        <div className="mt-4">
          <DataTable
            columns={documentColumns}
            data={documents}
            emptyMessage="No documents for this customer."
          />
        </div>
      </div>
    </div>
  );
}

function StatusBadge({ status }: { status: string }) {
  const styles: Record<string, string> = {
    draft: "bg-slate-500/15 text-slate-300",
    sent: "bg-blue-500/15 text-blue-300",
    paid: "bg-green-500/15 text-green-300",
    void: "bg-red-500/15 text-red-300",
    viewed: "bg-yellow-500/15 text-yellow-300",
    signed: "bg-green-500/15 text-green-300",
  };
  return (
    <span
      className={`inline-flex rounded-full px-2.5 py-0.5 text-xs font-medium capitalize ${
        styles[status] ?? "bg-slate-500/15 text-slate-300"
      }`}
    >
      {status}
    </span>
  );
}
