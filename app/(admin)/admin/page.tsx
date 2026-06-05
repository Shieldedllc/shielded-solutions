import { createClient } from "@/lib/supabase/server";
import { StatsCard } from "@/components/admin/stats-card";
import { Users, Receipt, FileText, DollarSign } from "lucide-react";
import { formatCurrency, formatDate } from "@/lib/utils";
import type { InvoiceRow, CustomerRow, DocumentRow } from "@/types/database";

export default async function AdminOverview() {
  const supabase = await createClient();

  const [
    { count: customerCount },
    { data: outstandingInvoices },
    { count: pendingSignatures },
    { data: paidThisMonth },
    { data: recentInvoices },
    { data: recentDocuments },
  ] = await Promise.all([
    supabase
      .from("customers")
      .select("*", { count: "exact", head: true }),
    supabase
      .from("invoices")
      .select("*")
      .in("status", ["sent", "draft"]),
    supabase
      .from("documents")
      .select("*", { count: "exact", head: true })
      .eq("status", "sent"),
    supabase
      .from("invoices")
      .select("amount")
      .eq("status", "paid")
      .gte(
        "paid_at",
        new Date(new Date().getFullYear(), new Date().getMonth(), 1).toISOString()
      ),
    supabase
      .from("invoices")
      .select("*, customers(name)")
      .order("created_at", { ascending: false })
      .limit(5),
    supabase
      .from("documents")
      .select("*, customers(name)")
      .order("created_at", { ascending: false })
      .limit(5),
  ]);

  const monthRevenue = (paidThisMonth ?? []).reduce(
    (sum: number, inv: { amount: number }) => sum + inv.amount,
    0
  );

  return (
    <div>
      <h1 className="text-2xl font-bold text-ink">Overview</h1>
      <p className="mt-1 text-ink-muted">Welcome to the admin dashboard.</p>

      <div className="mt-8 grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-4">
        <StatsCard
          label="Total Customers"
          value={customerCount ?? 0}
          icon={Users}
        />
        <StatsCard
          label="Outstanding Invoices"
          value={(outstandingInvoices ?? []).length}
          icon={Receipt}
        />
        <StatsCard
          label="Pending Signatures"
          value={pendingSignatures ?? 0}
          icon={FileText}
        />
        <StatsCard
          label="Revenue This Month"
          value={formatCurrency(monthRevenue)}
          icon={DollarSign}
        />
      </div>

      <div className="mt-10 grid grid-cols-1 gap-8 lg:grid-cols-2">
        <section>
          <h2 className="text-lg font-semibold text-ink">
            Recent Invoices
          </h2>
          <div className="mt-4 space-y-3">
            {(recentInvoices ?? []).length === 0 ? (
              <p className="text-sm text-ink-faint">No invoices yet.</p>
            ) : (
              (recentInvoices ?? []).map(
                (
                  inv: InvoiceRow & { customers: Pick<CustomerRow, "name"> }
                ) => (
                  <div
                    key={inv.id}
                    className="flex items-center justify-between rounded-lg border border-[var(--color-surface2)] bg-[var(--color-surface1)] px-4 py-3"
                  >
                    <div>
                      <p className="text-sm font-medium text-ink">
                        {inv.customers?.name}
                      </p>
                      <p className="text-xs text-ink-faint">
                        {formatDate(inv.created_at)}
                      </p>
                    </div>
                    <div className="flex items-center gap-3">
                      <StatusBadge status={inv.status} />
                      <span className="text-sm font-semibold text-ink">
                        {formatCurrency(inv.amount)}
                      </span>
                    </div>
                  </div>
                )
              )
            )}
          </div>
        </section>

        <section>
          <h2 className="text-lg font-semibold text-ink">
            Recent Documents
          </h2>
          <div className="mt-4 space-y-3">
            {(recentDocuments ?? []).length === 0 ? (
              <p className="text-sm text-ink-faint">No documents yet.</p>
            ) : (
              (recentDocuments ?? []).map(
                (
                  doc: DocumentRow & {
                    customers: Pick<CustomerRow, "name">;
                  }
                ) => (
                  <div
                    key={doc.id}
                    className="flex items-center justify-between rounded-lg border border-[var(--color-surface2)] bg-[var(--color-surface1)] px-4 py-3"
                  >
                    <div>
                      <p className="text-sm font-medium text-ink">
                        {doc.title}
                      </p>
                      <p className="text-xs text-ink-faint">
                        {doc.customers?.name} &middot;{" "}
                        {formatDate(doc.created_at)}
                      </p>
                    </div>
                    <StatusBadge status={doc.status} />
                  </div>
                )
              )
            )}
          </div>
        </section>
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
