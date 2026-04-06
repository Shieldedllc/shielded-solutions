"use client";

import { useState } from "react";
import { SignaturePad } from "@/components/signing/signature-pad";
import { CheckCircle, Loader2 } from "lucide-react";

interface SigningFormProps {
  accessToken: string;
  defaultName: string;
  defaultEmail: string;
}

export function SigningForm({
  accessToken,
  defaultName,
  defaultEmail,
}: SigningFormProps) {
  const [name, setName] = useState(defaultName);
  const [email, setEmail] = useState(defaultEmail);
  const [consent, setConsent] = useState(false);
  const [signatureData, setSignatureData] = useState<string | null>(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");
  const [success, setSuccess] = useState(false);

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    if (!signatureData) {
      setError("Please draw your signature above.");
      return;
    }
    if (!consent) {
      setError(
        "Please confirm that you agree to the electronic signature terms."
      );
      return;
    }

    setError("");
    setLoading(true);

    try {
      const res = await fetch("/api/documents/sign", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          access_token: accessToken,
          signer_name: name,
          signer_email: email,
          signature_data: signatureData,
        }),
      });

      const data = await res.json();

      if (!res.ok) {
        setError(data.error || "Failed to submit signature.");
        return;
      }

      setSuccess(true);
    } catch {
      setError("Something went wrong. Please try again.");
    } finally {
      setLoading(false);
    }
  }

  if (success) {
    return (
      <div className="rounded-xl border border-green-200 bg-green-50 p-8 text-center">
        <CheckCircle className="mx-auto mb-3 h-10 w-10 text-green-600" />
        <h2 className="text-xl font-bold text-charcoal">
          Document signed successfully
        </h2>
        <p className="mt-2 text-sm text-gray-600">
          A copy of the signed document will be available in your customer
          portal. If you do not have a portal account, one may be created for
          you so you can access your signed documents at any time.
        </p>
      </div>
    );
  }

  return (
    <form
      onSubmit={handleSubmit}
      className="space-y-6 rounded-xl border border-gray-200 bg-white p-6"
    >
      <h2 className="text-lg font-semibold text-charcoal">
        Sign this document
      </h2>

      {error && (
        <div className="rounded-lg bg-red-50 px-3 py-2 text-sm text-red-700">
          {error}
        </div>
      )}

      <div className="grid gap-4 sm:grid-cols-2">
        <div>
          <label
            htmlFor="signer-name"
            className="mb-1 block text-sm font-medium text-gray-700"
          >
            Full Name
          </label>
          <input
            id="signer-name"
            type="text"
            value={name}
            onChange={(e) => setName(e.target.value)}
            required
            className="w-full rounded-lg border border-gray-300 px-3 py-2 text-sm outline-none focus:border-brand-500 focus:ring-1 focus:ring-brand-500"
          />
        </div>
        <div>
          <label
            htmlFor="signer-email"
            className="mb-1 block text-sm font-medium text-gray-700"
          >
            Email
          </label>
          <input
            id="signer-email"
            type="email"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            required
            className="w-full rounded-lg border border-gray-300 px-3 py-2 text-sm outline-none focus:border-brand-500 focus:ring-1 focus:ring-brand-500"
          />
        </div>
      </div>

      <SignaturePad
        onSign={(data) => setSignatureData(data)}
        disabled={loading}
      />

      {signatureData && (
        <p className="text-sm text-green-600">Signature captured.</p>
      )}

      <label className="flex items-start gap-3">
        <input
          type="checkbox"
          checked={consent}
          onChange={(e) => setConsent(e.target.checked)}
          className="mt-0.5 h-4 w-4 rounded border-gray-300 text-brand-500 focus:ring-brand-500"
        />
        <span className="text-sm text-gray-600">
          I agree that this electronic signature is legally binding and that I am
          authorized to sign this document.
        </span>
      </label>

      <button
        type="submit"
        disabled={loading || !signatureData || !consent}
        className="btn-primary w-full text-sm disabled:opacity-50"
      >
        {loading ? (
          <Loader2 className="h-4 w-4 animate-spin" />
        ) : (
          "Submit Signature"
        )}
      </button>
    </form>
  );
}
