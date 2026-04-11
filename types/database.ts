export type CustomerRow = {
  id: string;
  email: string;
  name: string;
  company: string | null;
  phone: string | null;
  address: string | null;
  stripe_customer_id: string | null;
  auth_user_id: string | null;
  created_at: string;
};

export type InvoiceStatus = "draft" | "sent" | "paid" | "void";

export type InvoiceRow = {
  id: string;
  customer_id: string;
  stripe_invoice_id: string;
  amount: number;
  status: InvoiceStatus;
  description: string;
  line_items: LineItem[];
  due_date: string;
  paid_at: string | null;
  created_at: string;
};

export type LineItem = {
  description: string;
  quantity: number;
  unit_amount: number;
};

export type DocumentType = "msa" | "installation" | "monitoring";
export type DocumentSource = "template" | "upload";
export type DocumentStatus =
  | "draft"
  | "sent"
  | "viewed"
  | "partially_signed"
  | "signed";

export type DocumentRow = {
  id: string;
  customer_id: string;
  type: DocumentType;
  title: string;
  source: DocumentSource;
  content_html: string | null;
  file_path: string | null;
  status: DocumentStatus;
  access_token: string;
  sent_at: string | null;
  viewed_at: string | null;
  signed_at: string | null;
  provider_signed_at: string | null;
  content_hash: string | null;
  created_at: string;
};

export type SignerRole = "provider" | "client";

export type SignatureRow = {
  id: string;
  document_id: string;
  role: SignerRole;
  signer_name: string;
  signer_email: string | null;
  signer_title: string | null;
  signature_data: string | null;
  ip_address: string | null;
  user_agent: string | null;
  signed_at: string;
};

export type DocumentTemplateRow = {
  id: string;
  type: DocumentType;
  name: string;
  content_html: string;
  version: number;
  created_at: string;
  updated_at: string;
};
