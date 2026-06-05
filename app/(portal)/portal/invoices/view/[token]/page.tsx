import Link from "next/link";
import { notFound } from "next/navigation";
import { createServiceClient } from "@/lib/supabase/server";
import { formatCurrency, formatDate } from "@/lib/utils";
import { ExternalLink, Shield } from "lucide-react";
import type { InvoiceRow, LineItem } from "@/types/database";

export default async function InvoiceViewPage({
  params,
}: {
  params: Promise<{ token: string }>;
}) {
  const { token } = await params;

  const supabase = await createServiceClient();
  const { data: invoice } = await supabase
    .from("invoices")
    .select("*, customers(name, email, company)")
    .eq("id", token)
    .single<InvoiceRow & { customers: { name: string; email: string; company: string | null } }>();

  if (!invoice) notFound();

  const statusStyles: Record<string, string> = {
    draft: "bg-[var(--color-surface2)] text-ink-muted",
    sent: "bg-[var(--color-surface2)] text-patina",
    paid: "bg-green-500/15 text-green-400",
    void: "bg-red-500/15 text-red-400",
  };

  return (
    <div className="bcn min-h-screen bg-[var(--color-base)]">
      <div className="mx-auto max-w-2xl px-4 py-12">
        <div className="bcn-card p-6 sm:p-8">
          {/* Header */}
          <div className="mb-6 flex items-start justify-between">
            <div>
              <div className="mb-3 flex items-center gap-2">
                <Shield className="h-6 w-6 text-patina" />
                <span className="text-sm font-bold tracking-tight text-ink">
                  SHIELDED <span className="text-patina">SOLUTIONS</span>
                </span>
              </div>
              <h1 className="text-xl font-bold text-ink">Invoice</h1>
            </div>
            <span
              className={`rounded-full px-3 py-1 text-xs font-medium ${statusStyles[invoice.status]}`}
            >
              {invoice.status}
            </span>
          </div>

          {/* Details */}
          <div className="mb-6 grid gap-4 sm:grid-cols-2">
            <div>
              <p className="text-xs font-medium text-ink-muted">Amount Due</p>
              <p className="text-2xl font-bold text-ink">
                {formatCurrency(invoice.amount)}
              </p>
            </div>
            <div>
              <p className="text-xs font-medium text-ink-muted">Due Date</p>
              <p className="text-sm font-medium text-ink">
                {formatDate(invoice.due_date)}
              </p>
            </div>
          </div>

          <div className="mb-6">
            <p className="text-xs font-medium text-ink-muted">Description</p>
            <p className="mt-1 text-sm text-ink">{invoice.description}</p>
          </div>

          {/* Line Items */}
          {invoice.line_items?.length > 0 && (
            <div className="mb-6">
              <p className="mb-2 text-xs font-medium text-ink-muted">
                Line Items
              </p>
              <div className="overflow-hidden rounded-lg border border-[var(--color-surface2)]">
                <table className="w-full text-sm">
                  <thead>
                    <tr className="bg-[var(--color-surface2)] text-left">
                      <th className="px-3 py-2 text-xs font-medium text-ink-muted">
                        Item
                      </th>
                      <th className="px-3 py-2 text-right text-xs font-medium text-ink-muted">
                        Qty
                      </th>
                      <th className="px-3 py-2 text-right text-xs font-medium text-ink-muted">
                        Unit Price
                      </th>
                      <th className="px-3 py-2 text-right text-xs font-medium text-ink-muted">
                        Total
                      </th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-[var(--color-surface2)]">
                    {invoice.line_items.map((item: LineItem, i: number) => (
                      <tr key={i}>
                        <td className="px-3 py-2 text-ink">
                          {item.description}
                        </td>
                        <td className="px-3 py-2 text-right text-ink-muted">
                          {item.quantity}
                        </td>
                        <td className="px-3 py-2 text-right text-ink-muted">
                          {formatCurrency(item.unit_amount)}
                        </td>
                        <td className="px-3 py-2 text-right font-medium text-ink">
                          {formatCurrency(item.quantity * item.unit_amount)}
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </div>
          )}

          {/* Pay Button */}
          {invoice.status === "sent" && invoice.stripe_invoice_id && (
            <a
              href={`https://invoice.stripe.com/i/${invoice.stripe_invoice_id}`}
              target="_blank"
              rel="noopener noreferrer"
              className="btn-patina flex w-full items-center justify-center gap-2 text-sm"
            >
              Pay Now
              <ExternalLink className="h-4 w-4" />
            </a>
          )}

          {invoice.status === "paid" && (
            <div className="rounded-lg bg-green-500/15 px-4 py-3 text-center text-sm font-medium text-green-400">
              This invoice has been paid. Thank you!
            </div>
          )}
        </div>

        {/* CTA Banner */}
        <div className="mt-6 rounded-xl border border-[var(--color-surface2)] bg-[var(--color-surface2)] p-5 text-center">
          <p className="text-sm text-ink">
            Want to see all your invoices in one place?
          </p>
          <Link
            href="/login"
            className="mt-2 inline-block text-sm font-semibold text-patina hover:text-patina-hot"
          >
            Sign in to your portal &rarr;
          </Link>
        </div>
      </div>
    </div>
  );
}
