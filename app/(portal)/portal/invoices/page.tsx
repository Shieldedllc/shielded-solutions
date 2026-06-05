import { redirect } from "next/navigation";
import { createClient } from "@/lib/supabase/server";
import { formatCurrency, formatDate } from "@/lib/utils";
import { ExternalLink } from "lucide-react";
import type { CustomerRow, InvoiceRow } from "@/types/database";

export const metadata = {
  title: "Invoices",
};

export default async function InvoicesPage() {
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

  const { data: invoices } = await supabase
    .from("invoices")
    .select("*")
    .eq("customer_id", customer.id)
    .order("created_at", { ascending: false })
    .returns<InvoiceRow[]>();

  const statusStyles: Record<string, string> = {
    draft: "bg-[var(--color-surface2)] text-ink-muted",
    sent: "bg-[var(--color-surface2)] text-patina",
    paid: "bg-green-500/15 text-green-400",
    void: "bg-red-500/15 text-red-400",
  };

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-2xl font-bold text-ink">Invoices</h1>
        <p className="mt-1 text-ink-muted">
          View and pay your invoices from Shielded Solutions.
        </p>
      </div>

      <div className="bcn-card overflow-hidden">
        {!invoices?.length ? (
          <p className="p-8 text-center text-sm text-ink-muted">
            No invoices yet.
          </p>
        ) : (
          <div className="overflow-x-auto">
            <table className="w-full text-left text-sm">
              <thead>
                <tr className="border-b border-[var(--color-surface2)] bg-[var(--color-surface2)]">
                  <th className="px-4 py-3 font-medium text-ink-muted">
                    Description
                  </th>
                  <th className="px-4 py-3 font-medium text-ink-muted">
                    Amount
                  </th>
                  <th className="px-4 py-3 font-medium text-ink-muted">
                    Status
                  </th>
                  <th className="px-4 py-3 font-medium text-ink-muted">
                    Due Date
                  </th>
                  <th className="px-4 py-3 font-medium text-ink-muted" />
                </tr>
              </thead>
              <tbody className="divide-y divide-[var(--color-surface2)]">
                {invoices.map((inv) => (
                  <tr key={inv.id} className="hover:bg-[var(--color-surface2)]">
                    <td className="px-4 py-3 font-medium text-ink">
                      {inv.description}
                    </td>
                    <td className="px-4 py-3 text-ink">
                      {formatCurrency(inv.amount)}
                    </td>
                    <td className="px-4 py-3">
                      <span
                        className={`inline-block rounded-full px-2.5 py-0.5 text-xs font-medium ${statusStyles[inv.status] || "bg-gray-100 text-gray-700"}`}
                      >
                        {inv.status}
                      </span>
                    </td>
                    <td className="px-4 py-3 text-ink-muted">
                      {formatDate(inv.due_date)}
                    </td>
                    <td className="px-4 py-3 text-right">
                      {inv.status === "sent" && inv.stripe_invoice_id && (
                        <a
                          href={`https://invoice.stripe.com/i/${inv.stripe_invoice_id}`}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="btn-patina inline-flex items-center gap-1.5 px-3 py-1.5 text-xs"
                        >
                          Pay Now
                          <ExternalLink className="h-3 w-3" />
                        </a>
                      )}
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
