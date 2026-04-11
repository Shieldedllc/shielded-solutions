"use client";

import { useEffect, useState } from "react";
import { useRouter } from "next/navigation";
import { createClient } from "@/lib/supabase/client";
import { DataTable } from "@/components/admin/data-table";
import { formatDate } from "@/lib/utils";
import type {
  DocumentRow,
  DocumentStatus,
  DocumentType,
  CustomerRow,
} from "@/types/database";
import { Plus, Upload } from "lucide-react";
import Link from "next/link";

type DocWithCustomer = DocumentRow & {
  customers: Pick<CustomerRow, "name">;
};

const statusFilters: { label: string; value: DocumentStatus | "all" }[] = [
  { label: "All", value: "all" },
  { label: "Draft", value: "draft" },
  { label: "Sent", value: "sent" },
  { label: "Viewed", value: "viewed" },
  { label: "Partially Signed", value: "partially_signed" },
  { label: "Signed", value: "signed" },
];

const typeFilters: { label: string; value: DocumentType | "all" }[] = [
  { label: "All Types", value: "all" },
  { label: "MSA", value: "msa" },
  { label: "Installation", value: "installation" },
  { label: "Monitoring", value: "monitoring" },
];

export default function DocumentsPage() {
  const [documents, setDocuments] = useState<DocWithCustomer[]>([]);
  const [statusFilter, setStatusFilter] = useState<DocumentStatus | "all">(
    "all"
  );
  const [typeFilter, setTypeFilter] = useState<DocumentType | "all">("all");
  const [loading, setLoading] = useState(true);
  const router = useRouter();
  const supabase = createClient();

  useEffect(() => {
    async function load() {
      const { data } = await supabase
        .from("documents")
        .select("*, customers(name)")
        .order("created_at", { ascending: false });
      setDocuments((data as DocWithCustomer[]) ?? []);
      setLoading(false);
    }
    load();
  }, []);

  const filtered = documents.filter((doc) => {
    if (statusFilter !== "all" && doc.status !== statusFilter) return false;
    if (typeFilter !== "all" && doc.type !== typeFilter) return false;
    return true;
  });

  const typeStyles: Record<DocumentType, string> = {
    msa: "bg-purple-100 text-purple-700",
    installation: "bg-blue-100 text-blue-700",
    monitoring: "bg-orange-100 text-orange-700",
  };

  const statusStyles: Record<DocumentStatus, string> = {
    draft: "bg-gray-100 text-gray-600",
    sent: "bg-blue-100 text-blue-700",
    viewed: "bg-yellow-100 text-yellow-700",
    partially_signed: "bg-amber-100 text-amber-700",
    signed: "bg-green-100 text-green-700",
  };

  const statusLabels: Record<DocumentStatus, string> = {
    draft: "Draft",
    sent: "Sent",
    viewed: "Viewed",
    partially_signed: "Partially Signed",
    signed: "Signed",
  };

  const columns = [
    {
      key: "customer",
      label: "Customer",
      render: (row: DocWithCustomer) => row.customers?.name ?? "Unknown",
    },
    {
      key: "type",
      label: "Type",
      render: (row: DocWithCustomer) => (
        <span
          className={`inline-flex rounded-full px-2.5 py-0.5 text-xs font-medium uppercase ${typeStyles[row.type]}`}
        >
          {row.type}
        </span>
      ),
    },
    { key: "title", label: "Title" },
    {
      key: "status",
      label: "Status",
      render: (row: DocWithCustomer) => (
        <span
          className={`inline-flex rounded-full px-2.5 py-0.5 text-xs font-medium ${statusStyles[row.status]}`}
        >
          {statusLabels[row.status]}
        </span>
      ),
    },
    {
      key: "sent_at",
      label: "Sent",
      render: (row: DocWithCustomer) =>
        row.sent_at ? formatDate(row.sent_at) : "\u2014",
    },
    {
      key: "signed_at",
      label: "Signed",
      render: (row: DocWithCustomer) =>
        row.signed_at ? formatDate(row.signed_at) : "\u2014",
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
          <h1 className="text-2xl font-bold text-charcoal">Documents</h1>
          <p className="mt-1 text-gray-500">
            Manage agreements and contracts.
          </p>
        </div>
        <div className="flex gap-3">
          <Link
            href="/admin/documents/upload"
            className="btn-secondary gap-2"
          >
            <Upload className="h-4 w-4" />
            Upload
          </Link>
          <Link href="/admin/documents/new" className="btn-primary gap-2">
            <Plus className="h-4 w-4" />
            New Document
          </Link>
        </div>
      </div>

      <div className="mt-6 flex items-center gap-4">
        <div className="flex gap-1 rounded-lg bg-gray-100 p-1">
          {statusFilters.map((tab) => (
            <button
              key={tab.value}
              onClick={() => setStatusFilter(tab.value)}
              className={`rounded-md px-4 py-2 text-sm font-medium transition-colors ${
                statusFilter === tab.value
                  ? "bg-white text-charcoal shadow-sm"
                  : "text-gray-500 hover:text-charcoal"
              }`}
            >
              {tab.label}
            </button>
          ))}
        </div>

        <select
          value={typeFilter}
          onChange={(e) =>
            setTypeFilter(e.target.value as DocumentType | "all")
          }
          className="rounded-lg border border-gray-200 px-3 py-2 text-sm outline-none focus:border-brand-500"
        >
          {typeFilters.map((t) => (
            <option key={t.value} value={t.value}>
              {t.label}
            </option>
          ))}
        </select>
      </div>

      <div className="mt-4">
        <DataTable
          columns={columns}
          data={filtered}
          onRowClick={(row) => router.push(`/admin/documents/${row.id}`)}
          emptyMessage="No documents found."
        />
      </div>
    </div>
  );
}
