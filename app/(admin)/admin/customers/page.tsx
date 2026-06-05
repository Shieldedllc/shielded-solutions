"use client";

import { useEffect, useState } from "react";
import { useRouter } from "next/navigation";
import { createClient } from "@/lib/supabase/client";
import { DataTable } from "@/components/admin/data-table";
import { formatDate } from "@/lib/utils";
import type { CustomerRow } from "@/types/database";
import { Plus, Search } from "lucide-react";
import Link from "next/link";

export default function CustomersPage() {
  const [customers, setCustomers] = useState<CustomerRow[]>([]);
  const [search, setSearch] = useState("");
  const [loading, setLoading] = useState(true);
  const router = useRouter();
  const supabase = createClient();

  useEffect(() => {
    async function load() {
      const { data } = await supabase
        .from("customers")
        .select("*")
        .order("created_at", { ascending: false });
      setCustomers(data ?? []);
      setLoading(false);
    }
    load();
  }, []);

  const filtered = customers.filter(
    (c) =>
      c.name.toLowerCase().includes(search.toLowerCase()) ||
      c.email.toLowerCase().includes(search.toLowerCase())
  );

  const columns = [
    { key: "name", label: "Name" },
    { key: "email", label: "Email" },
    {
      key: "company",
      label: "Company",
      render: (row: CustomerRow) => row.company || "\u2014",
    },
    {
      key: "phone",
      label: "Phone",
      render: (row: CustomerRow) => row.phone || "\u2014",
    },
    {
      key: "created_at",
      label: "Created",
      render: (row: CustomerRow) => formatDate(row.created_at),
    },
  ];

  if (loading) {
    return (
      <div className="flex items-center justify-center py-20">
        <div className="h-8 w-8 animate-spin rounded-full border-2 border-patina border-t-transparent" />
      </div>
    );
  }

  return (
    <div>
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-2xl font-bold text-ink">Customers</h1>
          <p className="mt-1 text-ink-muted">
            Manage your customer accounts.
          </p>
        </div>
        <Link href="/admin/customers/new" className="btn-patina gap-2">
          <Plus className="h-4 w-4" />
          New Customer
        </Link>
      </div>

      <div className="relative mt-6">
        <Search className="absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-ink-faint" />
        <input
          type="text"
          placeholder="Search by name or email..."
          value={search}
          onChange={(e) => setSearch(e.target.value)}
          className="w-full rounded-lg border border-[var(--color-surface2)] bg-[var(--color-base)] py-2.5 pl-10 pr-4 text-sm text-ink outline-none transition-colors focus:border-patina"
        />
      </div>

      <div className="mt-4">
        <DataTable
          columns={columns}
          data={filtered}
          onRowClick={(row) =>
            router.push(`/admin/customers/${row.id}`)
          }
          emptyMessage="No customers found."
        />
      </div>
    </div>
  );
}
