"use client";

import { useEffect, useState } from "react";
import { ShieldCheck } from "lucide-react";
import {
  PROVIDER_COMPANY,
  type SignatureRecord,
  type SignerRole,
} from "@/lib/signing/legal-doc";

type SignatureGridProps = {
  /**
   * Which side the current viewer is permitted to sign. If null, the viewer
   * is read-only on both sides (e.g., a shared link, or an already-executed
   * document).
   */
  canSignAs: SignerRole | null;
  /**
   * Existing signatures. If both are present, the grid is fully executed.
   */
  provider: SignatureRecord | null;
  client: SignatureRecord | null;
  /**
   * Display label for the client block (usually customer.company || customer.name).
   */
  clientLabel: string;
  /**
   * Called when the user types into their editable block. Parent owns the
   * live input state so the toolbar Sign button can read it.
   */
  onChange: (
    role: SignerRole,
    values: { signer_name: string; signer_title: string }
  ) => void;
  /**
   * Initial values for the editable block (to avoid prop-drilling between
   * the parent's submit state and the inputs here).
   */
  initialValues?: {
    provider?: { signer_name: string; signer_title: string };
    client?: { signer_name: string; signer_title: string };
  };
};

export function SignatureGrid({
  canSignAs,
  provider,
  client,
  clientLabel,
  onChange,
  initialValues,
}: SignatureGridProps) {
  return (
    <div className="sig-grid">
      <SignatureBlock
        companyLabel={PROVIDER_COMPANY}
        role="provider"
        signature={provider}
        editable={canSignAs === "provider"}
        onChange={onChange}
        initialValues={initialValues?.provider}
      />
      <SignatureBlock
        companyLabel={clientLabel}
        role="client"
        signature={client}
        editable={canSignAs === "client"}
        onChange={onChange}
        initialValues={initialValues?.client}
      />
    </div>
  );
}

type BlockProps = {
  companyLabel: string;
  role: SignerRole;
  signature: SignatureRecord | null;
  editable: boolean;
  onChange: SignatureGridProps["onChange"];
  initialValues?: { signer_name: string; signer_title: string };
};

function SignatureBlock({
  companyLabel,
  role,
  signature,
  editable,
  onChange,
  initialValues,
}: BlockProps) {
  const [name, setName] = useState(initialValues?.signer_name ?? "");
  const [title, setTitle] = useState(initialValues?.signer_title ?? "");

  // Lift values whenever they change.
  useEffect(() => {
    onChange(role, { signer_name: name, signer_title: title });
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [name, title]);

  // SIGNED STATE
  if (signature) {
    const when = new Date(signature.signed_at).toLocaleString("en-US", {
      year: "numeric",
      month: "short",
      day: "numeric",
      hour: "numeric",
      minute: "2-digit",
    });
    const dateDisplay = new Date(signature.signed_at).toLocaleDateString(
      "en-US",
      { year: "numeric", month: "long", day: "numeric" }
    );

    return (
      <div className="sig-block sig-block-signed">
        <div className="sig-company">{companyLabel}</div>
        <div className="sig-signed-stamp">
          <ShieldCheck className="inline h-3 w-3 -mt-0.5 mr-1" />
          Signed {when}
          {signature.ip_address ? ` from ${signature.ip_address}` : ""}
        </div>
        <div className="sig-cursive">{signature.signer_name}</div>
        <div className="sig-field-label">Signature</div>
        <div className="sig-field-value">{signature.signer_name}</div>
        <div className="sig-field-label">Printed Name</div>
        <div className="sig-field-value">
          {signature.signer_title || "—"}
        </div>
        <div className="sig-field-label">Title</div>
        <div className="sig-field-value">{dateDisplay}</div>
        <div className="sig-field-label">Date</div>
      </div>
    );
  }

  // EDITABLE STATE
  if (editable) {
    return (
      <div className="sig-block sig-block-editable">
        <div className="sig-editable-hint">Click below to sign</div>
        <div className="sig-company">{companyLabel}</div>
        <div className="sig-cursive">
          {name || <span className="sig-cursive-placeholder">Your name</span>}
        </div>
        <label
          htmlFor={`sig-name-${role}`}
          className="sig-field-label sig-field-label-editable"
        >
          Signature
        </label>
        <input
          id={`sig-name-${role}`}
          type="text"
          value={name}
          onChange={(e) => setName(e.target.value)}
          placeholder="Type your full name to sign"
          className="sig-input"
          autoComplete="name"
        />
        <label
          htmlFor={`sig-title-${role}`}
          className="sig-field-label sig-field-label-editable"
        >
          Printed Name / Title
        </label>
        <input
          id={`sig-title-${role}`}
          type="text"
          value={title}
          onChange={(e) => setTitle(e.target.value)}
          placeholder={
            role === "provider" ? "e.g. Owner, Shielded Solutions" : "e.g. Owner"
          }
          className="sig-input"
        />
        <div className="sig-field-label">Title</div>
        <div className="sig-field-value sig-field-date-hint">
          Date will be captured at signing ({new Date().toLocaleDateString(
            "en-US",
            { year: "numeric", month: "long", day: "numeric" }
          )})
        </div>
        <div className="sig-field-label">Date</div>
      </div>
    );
  }

  // UNSIGNED, READ-ONLY (the other party, not yet signed)
  return (
    <div className="sig-block sig-block-unsigned">
      <div className="sig-company">{companyLabel}</div>
      <div className="sig-empty">Awaiting signature</div>
      <div className="sig-cursive sig-cursive-placeholder">
        Awaiting signature
      </div>
      <div className="sig-field-label">Signature</div>
      <div className="sig-field-value">—</div>
      <div className="sig-field-label">Printed Name</div>
      <div className="sig-field-value">—</div>
      <div className="sig-field-label">Title</div>
      <div className="sig-field-value">—</div>
      <div className="sig-field-label">Date</div>
    </div>
  );
}
