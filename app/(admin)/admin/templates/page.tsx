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
    msa: "bg-purple-100 text-purple-700",
    installation: "bg-blue-100 text-blue-700",
    monitoring: "bg-orange-100 text-orange-700",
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
        <div className="h-8 w-8 animate-spin rounded-full border-2 border-brand-500 border-t-transparent" />
      </div>
    );
  }

  return (
    <div>
      <h1 className="text-2xl font-bold text-charcoal">Templates</h1>
      <p className="mt-1 text-gray-500">
        Manage document templates used for agreements and contracts.
      </p>

      <div className="mt-6">
        <DataTable
          columns={columns}
          data={templates as unknown as Record<string, unknown>[]}
          onRowClick={(row) =>
            router.push(
              `/admin/templates/${(row as unknown as DocumentTemplateRow).id}`
            )
          }
          emptyMessage="No templates found."
        />
      </div>
    </div>
  );
}
