"use client";

import { useEffect, useState } from "react";
import { useRouter } from "next/navigation";
import { createClient } from "@/lib/supabase/client";
import { DataTable } from "@/components/admin/data-table";
import { formatDate } from "@/lib/utils";
import type { DocumentTemplateRow, DocumentType } from "@/types/database";

export default function TemplatesPage() {
  const [templates, setTemplates] = useState<DocumentTemplateRow[]>([]);
  const [loading, setLoading] = useState(true);
  const router = useRouter();
  const supabase = createClient();

  useEffect(() => {
    async function load() {
      const { data } = await supabase
        .from("document_templates")
        .select("*")
        .order("type");
      setTemplates(data ?? []);
      setLoading(false);
    }
    load();
  }, []);

  const typeStyles: Record<DocumentType, string> = {
    msa: "bg-purple-500/15 text-purple-300",
    installation: "bg-blue-500/15 text-blue-300",
    monitoring: "bg-orange-500/15 text-orange-300",
  };

  const columns = [
    { key: "name", label: "Name" },
    {
      key: "type",
      label: "Type",
      render: (row: DocumentTemplateRow) => (
        <span
          className={`inline-flex rounded-full px-2.5 py-0.5 text-xs font-medium uppercase ${typeStyles[row.type]}`}
        >
          {row.type}
        </span>
      ),
    },
    {
      key: "version",
      label: "Version",
      render: (row: DocumentTemplateRow) => `v${row.version}`,
    },
    {
      key: "updated_at",
      label: "Last Updated",
      render: (row: DocumentTemplateRow) => formatDate(row.updated_at),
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
      <h1 className="text-2xl font-bold text-ink">Templates</h1>
      <p className="mt-1 text-ink-muted">
        Manage document templates used for agreements and contracts.
      </p>

      <div className="mt-6">
        <DataTable
          columns={columns}
          data={templates}
          onRowClick={(row) =>
            router.push(
              `/admin/templates/${row.id}`
            )
          }
          emptyMessage="No templates found."
        />
      </div>
    </div>
  );
}
