import Link from "next/link";
import { redirect } from "next/navigation";
import { createClient } from "@/lib/supabase/server";
import { formatDate } from "@/lib/utils";
import type { CustomerRow, DocumentRow } from "@/types/database";

export const metadata = {
  title: "Documents",
};

const typeLabels: Record<string, string> = {
  msa: "MSA",
  installation: "Installation",
  monitoring: "Monitoring",
};

const statusStyles: Record<string, string> = {
  draft: "bg-[var(--color-surface2)] text-ink-muted",
  sent: "bg-[var(--color-surface2)] text-patina",
  viewed: "bg-amber-500/15 text-amber-400",
  partially_signed: "bg-amber-500/15 text-amber-400",
  signed: "bg-green-500/15 text-green-400",
};

const statusLabels: Record<string, string> = {
  draft: "Draft",
  sent: "Sent",
  viewed: "Viewed",
  partially_signed: "Partially Signed",
  signed: "Signed",
};

const typeStyles: Record<string, string> = {
  msa: "bg-[var(--color-surface2)] text-patina",
  installation: "bg-[var(--color-surface2)] text-patina",
  monitoring: "bg-[var(--color-surface2)] text-patina",
};

export default async function DocumentsPage() {
  const supabase = await createClient();
  const {
    data: { user },
  } = await supabase.auth.getUser();

  if (!user) redirect("/login");

  const { data: customer } = await supabase
    .from("customers")
    .select("*")
    .eq("auth_user_id", user.id)
    .single<CustomerRow>();

  if (!customer) redirect("/portal");

  const { data: documents } = await supabase
    .from("documents")
    .select("*")
    .eq("customer_id", customer.id)
    .order("created_at", { ascending: false })
    .returns<DocumentRow[]>();

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-2xl font-bold text-ink">Documents</h1>
        <p className="mt-1 text-ink-muted">
          Review and sign your documents from Shielded Solutions.
        </p>
      </div>

      <div className="bcn-card overflow-hidden">
        {!documents?.length ? (
          <p className="p-8 text-center text-sm text-ink-muted">
            No documents yet.
          </p>
        ) : (
          <div className="overflow-x-auto">
            <table className="w-full text-left text-sm">
              <thead>
                <tr className="border-b border-[var(--color-surface2)] bg-[var(--color-surface2)]">
                  <th className="px-4 py-3 font-medium text-ink-muted">
                    Title
                  </th>
                  <th className="px-4 py-3 font-medium text-ink-muted">Type</th>
                  <th className="px-4 py-3 font-medium text-ink-muted">
                    Status
                  </th>
                  <th className="px-4 py-3 font-medium text-ink-muted">Date</th>
                  <th className="px-4 py-3 font-medium text-ink-muted" />
                </tr>
              </thead>
              <tbody className="divide-y divide-[var(--color-surface2)]">
                {documents.map((doc) => (
                  <tr key={doc.id} className="hover:bg-[var(--color-surface2)]">
                    <td className="px-4 py-3 font-medium text-ink">
                      {doc.title}
                    </td>
                    <td className="px-4 py-3">
                      <span
                        className={`inline-block rounded-full px-2.5 py-0.5 text-xs font-medium ${typeStyles[doc.type] || "bg-gray-100 text-gray-700"}`}
                      >
                        {typeLabels[doc.type] || doc.type}
                      </span>
                    </td>
                    <td className="px-4 py-3">
                      <span
                        className={`inline-block rounded-full px-2.5 py-0.5 text-xs font-medium ${statusStyles[doc.status] || "bg-gray-100 text-gray-700"}`}
                      >
                        {statusLabels[doc.status] || doc.status}
                      </span>
                    </td>
                    <td className="px-4 py-3 text-ink-muted">
                      {formatDate(doc.created_at)}
                    </td>
                    <td className="px-4 py-3 text-right">
                      {(() => {
                        const isActionable =
                          doc.status === "sent" ||
                          doc.status === "viewed" ||
                          doc.status === "partially_signed";
                        const label = isActionable ? "Sign" : "View";
                        const className = isActionable
                          ? "btn-patina inline-block px-3 py-1.5 text-xs"
                          : "btn-ghost inline-block px-3 py-1.5 text-xs";
                        return (
                          <Link
                            href={`/portal/documents/sign/${doc.access_token}`}
                            className={className}
                          >
                            {label}
                          </Link>
                        );
                      })()}
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}
      </div>
    </div>
  );
}
