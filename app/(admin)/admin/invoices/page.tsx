"use client";

import { useEffect, useState } from "react";
import { useRouter } from "next/navigation";
import { createClient } from "@/lib/supabase/client";
import { DataTable } from "@/components/admin/data-table";
import { formatCurrency, formatDate } from "@/lib/utils";
import type { InvoiceRow, InvoiceStatus, CustomerRow } from "@/types/database";
import { Plus } from "lucide-react";
import Link from "next/link";

type InvoiceWithCustomer = InvoiceRow & {
  customers: Pick<CustomerRow, "name">;
};

const statusTabs: { label: string; value: InvoiceStatus | "all" }[] = [
  { label: "All", value: "all" },
  { label: "Draft", value: "draft" },
  { label: "Sent", value: "sent" },
  { label: "Paid", value: "paid" },
  { label: "Void", value: "void" },
];

export default function InvoicesPage() {
  const [invoices, setInvoices] = useState<InvoiceWithCustomer[]>([]);
  const [filter, setFilter] = useState<InvoiceStatus | "all">("all");
  const [loading, setLoading] = useState(true);
  const router = useRouter();
  const supabase = createClient();

  useEffect(() => {
    async function load() {
      const { data } = await supabase
        .from("invoices")
        .select("*, customers(name)")
        .order("created_at", { ascending: false });
      setInvoices((data as InvoiceWithCustomer[]) ?? []);
      setLoading(false);
    }
    load();
  }, []);

  const filtered =
    filter === "all"
      ? invoices
      : invoices.filter((inv) => inv.status === filter);

  const columns = [
    {
      key: "customer",
      label: "Customer",
      render: (row: InvoiceWithCustomer) => row.customers?.name ?? "Unknown",
    },
    {
      key: "amount",
      label: "Amount",
      render: (row: InvoiceWithCustomer) => (
        <span className="font-semibold">{formatCurrency(row.amount)}</span>
      ),
    },
    {
      key: "status",
      label: "Status",
      render: (row: InvoiceWithCustomer) => <StatusBadge status={row.status} />,
    },
    {
      key: "due_date",
      label: "Due Date",
      render: (row: InvoiceWithCustomer) => formatDate(row.due_date),
    },
    {
      key: "created_at",
      label: "Created",
      render: (row: InvoiceWithCustomer) => formatDate(row.created_at),
    },
  ];

  if (loading) {
    return (
      <div className="flex items-center justify-center py-20">
        <div className="h-8 w-8 animate-spin rounded-full border-2 border-brand-500 border-t-transparent" />
      </div>
    );
  }

  return (
    <div>
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-2xl font-bold text-charcoal">Invoices</h1>
          <p className="mt-1 text-gray-500">
            Create and manage customer invoices.
          </p>
        </div>
        <Link href="/admin/invoices/new" className="btn-primary gap-2">
          <Plus className="h-4 w-4" />
          New Invoice
        </Link>
      </div>

      <div className="mt-6 flex gap-1 rounded-lg bg-gray-100 p-1">
        {statusTabs.map((tab) => (
          <button
            key={tab.value}
            onClick={() => setFilter(tab.value)}
            className={`rounded-md px-4 py-2 text-sm font-medium transition-colors ${
              filter === tab.value
                ? "bg-white text-charcoal shadow-sm"
                : "text-gray-500 hover:text-charcoal"
            }`}
          >
            {tab.label}
          </button>
        ))}
      </div>

      <div className="mt-4">
        <DataTable
          columns={columns}
          data={filtered as unknown as Record<string, unknown>[]}
          emptyMessage="No invoices found."
        />
      </div>
    </div>
  );
}

function StatusBadge({ status }: { status: InvoiceStatus }) {
  const styles: Record<InvoiceStatus, string> = {
    draft: "bg-gray-100 text-gray-600",
    sent: "bg-blue-100 text-blue-700",
    paid: "bg-green-100 text-green-700",
    void: "bg-red-100 text-red-700",
  };
  return (
    <span
      className={`inline-flex rounded-full px-2.5 py-0.5 text-xs font-medium capitalize ${styles[status]}`}
    >
      {status}
    </span>
  );
}
