"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import { createClient } from "@/lib/supabase/client";
import { ArrowLeft } from "lucide-react";
import Link from "next/link";

export default function NewCustomerPage() {
  const router = useRouter();
  const supabase = createClient();
  const [saving, setSaving] = useState(false);
  const [error, setError] = useState("");

  async function handleSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    setSaving(true);
    setError("");

    const form = new FormData(e.currentTarget);
    const payload = {
      name: form.get("name") as string,
      email: form.get("email") as string,
      company: (form.get("company") as string) || null,
      phone: (form.get("phone") as string) || null,
      address: (form.get("address") as string) || null,
    };

    const { data, error: err } = await supabase
      .from("customers")
      .insert(payload)
      .select()
      .single();

    if (err) {
      setError(err.message);
      setSaving(false);
      return;
    }

    router.push(`/admin/customers/${data.id}`);
  }

  return (
    <div className="mx-auto max-w-2xl">
      <Link
        href="/admin/customers"
        className="inline-flex items-center gap-1.5 text-sm text-gray-500 hover:text-charcoal"
      >
        <ArrowLeft className="h-4 w-4" />
        Back to Customers
      </Link>

      <h1 className="mt-4 text-2xl font-bold text-charcoal">New Customer</h1>
      <p className="mt-1 text-gray-500">
        Add a new customer to your account.
      </p>

      {error && (
        <div className="mt-4 rounded-lg bg-red-50 px-4 py-3 text-sm text-red-700">
          {error}
        </div>
      )}

      <form onSubmit={handleSubmit} className="mt-8 space-y-6">
        <div>
          <label className="mb-1.5 block text-sm font-medium text-charcoal">
            Name <span className="text-red-500">*</span>
          </label>
          <input
            name="name"
            required
            className="w-full rounded-lg border border-gray-200 px-4 py-2.5 text-sm outline-none focus:border-brand-500 focus:ring-1 focus:ring-brand-500"
          />
        </div>

        <div>
          <label className="mb-1.5 block text-sm font-medium text-charcoal">
            Email <span className="text-red-500">*</span>
          </label>
          <input
            name="email"
            type="email"
            required
            className="w-full rounded-lg border border-gray-200 px-4 py-2.5 text-sm outline-none focus:border-brand-500 focus:ring-1 focus:ring-brand-500"
          />
        </div>

        <div>
          <label className="mb-1.5 block text-sm font-medium text-charcoal">
            Company
          </label>
          <input
            name="company"
            className="w-full rounded-lg border border-gray-200 px-4 py-2.5 text-sm outline-none focus:border-brand-500 focus:ring-1 focus:ring-brand-500"
          />
        </div>

        <div>
          <label className="mb-1.5 block text-sm font-medium text-charcoal">
            Phone
          </label>
          <input
            name="phone"
            type="tel"
            className="w-full rounded-lg border border-gray-200 px-4 py-2.5 text-sm outline-none focus:border-brand-500 focus:ring-1 focus:ring-brand-500"
          />
        </div>

        <div>
          <label className="mb-1.5 block text-sm font-medium text-charcoal">
            Address
          </label>
          <textarea
            name="address"
            rows={3}
            className="w-full rounded-lg border border-gray-200 px-4 py-2.5 text-sm outline-none focus:border-brand-500 focus:ring-1 focus:ring-brand-500"
          />
        </div>

        <div className="flex gap-3 pt-2">
          <button type="submit" disabled={saving} className="btn-primary">
            {saving ? "Saving..." : "Create Customer"}
          </button>
          <Link href="/admin/customers" className="btn-secondary">
            Cancel
          </Link>
        </div>
      </form>
    </div>
  );
}
