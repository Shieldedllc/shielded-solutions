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
    draft: "bg-gray-100 text-gray-700",
    sent: "bg-blue-50 text-blue-700",
    paid: "bg-green-50 text-green-700",
    void: "bg-red-50 text-red-700",
  };

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-2xl font-bold text-charcoal">Invoices</h1>
        <p className="mt-1 text-gray-500">
          View and pay your invoices from Shielded Solutions.
        </p>
      </div>

      <div className="overflow-hidden rounded-xl border border-gray-200 bg-white">
        {!invoices?.length ? (
          <p className="p-8 text-center text-sm text-gray-500">
            No invoices yet.
          </p>
        ) : (
          <div className="overflow-x-auto">
            <table className="w-full text-left text-sm">
              <thead>
                <tr className="border-b border-gray-100 bg-gray-50">
                  <th className="px-4 py-3 font-medium text-gray-500">
                    Description
                  </th>
                  <th className="px-4 py-3 font-medium text-gray-500">
                    Amount
                  </th>
                  <th className="px-4 py-3 font-medium text-gray-500">
                    Status
                  </th>
                  <th className="px-4 py-3 font-medium text-gray-500">
                    Due Date
                  </th>
                  <th className="px-4 py-3 font-medium text-gray-500" />
                </tr>
              </thead>
              <tbody className="divide-y divide-gray-100">
                {invoices.map((inv) => (
                  <tr key={inv.id} className="hover:bg-gray-50">
                    <td className="px-4 py-3 font-medium text-charcoal">
                      {inv.description}
                    </td>
                    <td className="px-4 py-3 text-charcoal">
                      {formatCurrency(inv.amount)}
                    </td>
                    <td className="px-4 py-3">
                      <span
                        className={`inline-block rounded-full px-2.5 py-0.5 text-xs font-medium ${statusStyles[inv.status] || "bg-gray-100 text-gray-700"}`}
                      >
                        {inv.status}
                      </span>
                    </td>
                    <td className="px-4 py-3 text-gray-500">
                      {formatDate(inv.due_date)}
                    </td>
                    <td className="px-4 py-3 text-right">
                      {inv.status === "sent" && inv.stripe_invoice_id && (
                        <a
                          href={`https://invoice.stripe.com/i/${inv.stripe_invoice_id}`}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="btn-primary inline-flex items-center gap-1.5 px-3 py-1.5 text-xs"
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
