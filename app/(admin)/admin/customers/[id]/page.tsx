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
        <div className="h-8 w-8 animate-spin rounded-full border-2 border-brand-500 border-t-transparent" />
      </div>
    );
  }

  if (!customer) {
    return (
      <div className="py-20 text-center text-gray-400">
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
        className="inline-flex items-center gap-1.5 text-sm text-gray-500 hover:text-charcoal"
      >
        <ArrowLeft className="h-4 w-4" />
        Back to Customers
      </Link>

      <div className="mt-4 flex items-center justify-between">
        <h1 className="text-2xl font-bold text-charcoal">{customer.name}</h1>
        <div className="flex gap-3">
          <Link
            href={`/admin/invoices/new?customer=${id}`}
            className="btn-primary gap-2"
          >
            <Receipt className="h-4 w-4" />
            Create Invoice
          </Link>
          <Link
            href={`/admin/documents/new?customer=${id}`}
            className="btn-secondary gap-2"
          >
            <FileText className="h-4 w-4" />
            Send Document
          </Link>
        </div>
      </div>

      {error && (
        <div className="mt-4 rounded-lg bg-red-50 px-4 py-3 text-sm text-red-700">
          {error}
        </div>
      )}

      <form onSubmit={handleSave} className="mt-8 grid grid-cols-2 gap-6">
        <div>
          <label className="mb-1.5 block text-sm font-medium text-charcoal">
            Name
          </label>
          <input
            name="name"
            defaultValue={customer.name}
            required
            className="w-full rounded-lg border border-gray-200 px-4 py-2.5 text-sm outline-none focus:border-brand-500 focus:ring-1 focus:ring-brand-500"
          />
        </div>
        <div>
          <label className="mb-1.5 block text-sm font-medium text-charcoal">
            Email
          </label>
          <input
            name="email"
            type="email"
            defaultValue={customer.email}
            required
            className="w-full rounded-lg border border-gray-200 px-4 py-2.5 text-sm outline-none focus:border-brand-500 focus:ring-1 focus:ring-brand-500"
          />
        </div>
        <div>
          <label className="mb-1.5 block text-sm font-medium text-charcoal">
            Company
          </label>
          <input
            name="company"
            defaultValue={customer.company ?? ""}
            className="w-full rounded-lg border border-gray-200 px-4 py-2.5 text-sm outline-none focus:border-brand-500 focus:ring-1 focus:ring-brand-500"
          />
        </div>
        <div>
          <label className="mb-1.5 block text-sm font-medium text-charcoal">
            Phone
          </label>
          <input
            name="phone"
            type="tel"
            defaultValue={customer.phone ?? ""}
            className="w-full rounded-lg border border-gray-200 px-4 py-2.5 text-sm outline-none focus:border-brand-500 focus:ring-1 focus:ring-brand-500"
          />
        </div>
        <div className="col-span-2">
          <label className="mb-1.5 block text-sm font-medium text-charcoal">
            Address
          </label>
          <textarea
            name="address"
            rows={3}
            defaultValue={customer.address ?? ""}
            className="w-full rounded-lg border border-gray-200 px-4 py-2.5 text-sm outline-none focus:border-brand-500 focus:ring-1 focus:ring-brand-500"
          />
        </div>
        <div>
          <button type="submit" disabled={saving} className="btn-primary">
            {saving ? "Saving..." : "Save Changes"}
          </button>
        </div>
      </form>

      <div className="mt-12">
        <h2 className="text-lg font-semibold text-charcoal">
          Recent Invoices
        </h2>
        <div className="mt-4">
          <DataTable
            columns={invoiceColumns}
            data={invoices as unknown as Record<string, unknown>[]}
            emptyMessage="No invoices for this customer."
          />
        </div>
      </div>

      <div className="mt-10">
        <h2 className="text-lg font-semibold text-charcoal">
          Recent Documents
        </h2>
        <div className="mt-4">
          <DataTable
            columns={documentColumns}
            data={documents as unknown as Record<string, unknown>[]}
            emptyMessage="No documents for this customer."
          />
        </div>
      </div>
    </div>
  );
}

function StatusBadge({ status }: { status: string }) {
  const styles: Record<string, string> = {
    draft: "bg-gray-100 text-gray-600",
    sent: "bg-blue-100 text-blue-700",
    paid: "bg-green-100 text-green-700",
    void: "bg-red-100 text-red-700",
    viewed: "bg-yellow-100 text-yellow-700",
    signed: "bg-green-100 text-green-700",
  };
  return (
    <span
      className={`inline-flex rounded-full px-2.5 py-0.5 text-xs font-medium capitalize ${
        styles[status] ?? "bg-gray-100 text-gray-600"
      }`}
    >
      {status}
    </span>
  );
}
