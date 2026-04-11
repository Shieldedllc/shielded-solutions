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
  draft: "bg-gray-100 text-gray-700",
  sent: "bg-blue-50 text-blue-700",
  viewed: "bg-yellow-50 text-yellow-700",
  partially_signed: "bg-amber-50 text-amber-700",
  signed: "bg-green-50 text-green-700",
};

const statusLabels: Record<string, string> = {
  draft: "Draft",
  sent: "Sent",
  viewed: "Viewed",
  partially_signed: "Partially Signed",
  signed: "Signed",
};

const typeStyles: Record<string, string> = {
  msa: "bg-purple-50 text-purple-700",
  installation: "bg-orange-50 text-orange-700",
  monitoring: "bg-cyan-50 text-cyan-700",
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
        <h1 className="text-2xl font-bold text-charcoal">Documents</h1>
        <p className="mt-1 text-gray-500">
          Review and sign your documents from Shielded Solutions.
        </p>
      </div>

      <div className="overflow-hidden rounded-xl border border-gray-200 bg-white">
        {!documents?.length ? (
          <p className="p-8 text-center text-sm text-gray-500">
            No documents yet.
          </p>
        ) : (
          <div className="overflow-x-auto">
            <table className="w-full text-left text-sm">
              <thead>
                <tr className="border-b border-gray-100 bg-gray-50">
                  <th className="px-4 py-3 font-medium text-gray-500">
                    Title
                  </th>
                  <th className="px-4 py-3 font-medium text-gray-500">Type</th>
                  <th className="px-4 py-3 font-medium text-gray-500">
                    Status
                  </th>
                  <th className="px-4 py-3 font-medium text-gray-500">Date</th>
                  <th className="px-4 py-3 font-medium text-gray-500" />
                </tr>
              </thead>
              <tbody className="divide-y divide-gray-100">
                {documents.map((doc) => (
                  <tr key={doc.id} className="hover:bg-gray-50">
                    <td className="px-4 py-3 font-medium text-charcoal">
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
                    <td className="px-4 py-3 text-gray-500">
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
                          ? "btn-primary inline-block px-3 py-1.5 text-xs"
                          : "btn-secondary inline-block px-3 py-1.5 text-xs";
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
