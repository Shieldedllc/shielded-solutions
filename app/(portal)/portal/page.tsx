import Link from "next/link";
import { redirect } from "next/navigation";
import { createClient } from "@/lib/supabase/server";
import { formatCurrency, formatDate } from "@/lib/utils";
import { FileText, ScrollText, ArrowRight } from "lucide-react";
import type { CustomerRow, InvoiceRow, DocumentRow } from "@/types/database";

export default async function PortalDashboard() {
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

  if (!customer) {
    return (
      <div className="py-12 text-center">
        <p className="text-gray-500">
          Your account is being set up. Please check back shortly.
        </p>
      </div>
    );
  }

  const { data: invoices } = await supabase
    .from("invoices")
    .select("*")
    .eq("customer_id", customer.id)
    .order("created_at", { ascending: false })
    .limit(5)
    .returns<InvoiceRow[]>();

  const { data: documents } = await supabase
    .from("documents")
    .select("*")
    .eq("customer_id", customer.id)
    .order("created_at", { ascending: false })
    .limit(5)
    .returns<DocumentRow[]>();

  const unpaidCount =
    invoices?.filter((i) => i.status === "sent").length || 0;
  const pendingDocs =
    documents?.filter((d) => d.status !== "signed").length || 0;

  return (
    <div className="space-y-8">
      <div>
        <h1 className="text-2xl font-bold text-charcoal">
          Welcome back, {customer.name.split(" ")[0]}
        </h1>
        <p className="mt-1 text-gray-500">
          Here is a quick overview of your account.
        </p>
      </div>

      {/* Stats */}
      <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
        <div className="rounded-xl border border-gray-200 bg-white p-5">
          <p className="text-sm font-medium text-gray-500">Unpaid Invoices</p>
          <p className="mt-1 text-2xl font-bold text-charcoal">
            {unpaidCount}
          </p>
        </div>
        <div className="rounded-xl border border-gray-200 bg-white p-5">
          <p className="text-sm font-medium text-gray-500">
            Pending Documents
          </p>
          <p className="mt-1 text-2xl font-bold text-charcoal">
            {pendingDocs}
          </p>
        </div>
      </div>

      {/* Quick Actions */}
      <div className="grid gap-4 sm:grid-cols-2">
        <Link
          href="/portal/invoices"
          className="group flex items-center justify-between rounded-xl border border-gray-200 bg-white p-5 transition-colors hover:border-brand-200 hover:bg-brand-50"
        >
          <div className="flex items-center gap-3">
            <div className="flex h-10 w-10 items-center justify-center rounded-lg bg-brand-50 text-brand-500 group-hover:bg-brand-100">
              <FileText className="h-5 w-5" />
            </div>
            <div>
              <p className="font-semibold text-charcoal">View Invoices</p>
              <p className="text-sm text-gray-500">
                Review and pay your invoices
              </p>
            </div>
          </div>
          <ArrowRight className="h-4 w-4 text-gray-400 group-hover:text-brand-500" />
        </Link>

        <Link
          href="/portal/documents"
          className="group flex items-center justify-between rounded-xl border border-gray-200 bg-white p-5 transition-colors hover:border-brand-200 hover:bg-brand-50"
        >
          <div className="flex items-center gap-3">
            <div className="flex h-10 w-10 items-center justify-center rounded-lg bg-brand-50 text-brand-500 group-hover:bg-brand-100">
              <ScrollText className="h-5 w-5" />
            </div>
            <div>
              <p className="font-semibold text-charcoal">View Documents</p>
              <p className="text-sm text-gray-500">
                Review and sign your documents
              </p>
            </div>
          </div>
          <ArrowRight className="h-4 w-4 text-gray-400 group-hover:text-brand-500" />
        </Link>
      </div>

      {/* Recent Activity */}
      <div>
        <h2 className="mb-4 text-lg font-semibold text-charcoal">
          Recent Activity
        </h2>
        <div className="divide-y divide-gray-100 rounded-xl border border-gray-200 bg-white">
          {(!invoices?.length && !documents?.length) && (
            <p className="p-5 text-center text-sm text-gray-500">
              No recent activity yet.
            </p>
          )}
          {invoices?.slice(0, 3).map((inv) => (
            <div
              key={inv.id}
              className="flex items-center justify-between p-4"
            >
              <div className="flex items-center gap-3">
                <FileText className="h-4 w-4 text-gray-400" />
                <div>
                  <p className="text-sm font-medium text-charcoal">
                    {inv.description}
                  </p>
                  <p className="text-xs text-gray-500">
                    Invoice &middot; {formatDate(inv.created_at)}
                  </p>
                </div>
              </div>
              <span className="text-sm font-semibold text-charcoal">
                {formatCurrency(inv.amount)}
              </span>
            </div>
          ))}
          {documents?.slice(0, 3).map((doc) => (
            <div
              key={doc.id}
              className="flex items-center justify-between p-4"
            >
              <div className="flex items-center gap-3">
                <ScrollText className="h-4 w-4 text-gray-400" />
                <div>
                  <p className="text-sm font-medium text-charcoal">
                    {doc.title}
                  </p>
                  <p className="text-xs text-gray-500">
                    Document &middot; {formatDate(doc.created_at)}
                  </p>
                </div>
              </div>
              <StatusBadge status={doc.status} />
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}

function StatusBadge({ status }: { status: string }) {
  const styles: Record<string, string> = {
    draft: "bg-gray-100 text-gray-700",
    sent: "bg-blue-50 text-blue-700",
    viewed: "bg-yellow-50 text-yellow-700",
    signed: "bg-green-50 text-green-700",
  };

  return (
    <span
      className={`rounded-full px-2.5 py-0.5 text-xs font-medium ${styles[status] || "bg-gray-100 text-gray-700"}`}
    >
      {status}
    </span>
  );
}
