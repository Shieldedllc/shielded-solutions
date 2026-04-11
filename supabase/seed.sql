-- Seed: Document Templates for Shielded Solutions
-- All templates use {{placeholder}} syntax for mail-merge

-- =============================================================================
-- 1. Master Service Agreement (MSA)
-- =============================================================================
insert into public.document_templates (type, name, content_html, version) values (
  'msa',
  'Master Service Agreement',
  '<h1>Master Service Agreement</h1>
<p>This Master Service Agreement ("Agreement") is entered into as of {{effective_date}} by and between <strong>Shielded Solutions</strong> ("Provider") and <strong>{{customer_name}}</strong> ("Client"), located at {{customer_address}}.</p>

<h2>1. Services</h2>
<p>Provider agrees to furnish security system services including design, installation, maintenance, and monitoring of {{system_type}} systems at the Client''s premises. The specific scope of each engagement will be detailed in individual work orders or statements of work referencing this Agreement.</p>

<h2>2. Term</h2>
<p>This Agreement is effective as of {{effective_date}} and will remain in force for a period of twelve (12) months, after which it will automatically renew for successive twelve-month periods unless either party provides written notice of non-renewal at least thirty (30) days prior to the end of the then-current term.</p>

<h2>3. Payment Terms</h2>
<p>{{payment_terms}}</p>

<h2>4. Warranties</h2>
<p>Provider warrants that all equipment installed will be free from defects in materials and workmanship for a period of {{warranty_period}} from the date of installation. Provider will repair or replace any defective equipment at no additional charge during the warranty period. This warranty does not cover damage caused by misuse, power surges, or unauthorized modifications.</p>

<h2>5. Limitation of Liability</h2>
<p>Provider''s total liability under this Agreement will not exceed the total amount paid by Client during the twelve (12) months preceding the claim. Provider is not an insurer. Security systems reduce risk but cannot eliminate it entirely. Client acknowledges that Provider is not responsible for losses, damages, or injuries resulting from criminal acts, system limitations, or circumstances beyond Provider''s reasonable control.</p>

<h2>6. Insurance</h2>
<p>Provider maintains general liability insurance, professional liability insurance, and workers'' compensation coverage as required by applicable law. Certificates of insurance are available upon request.</p>

<h2>7. Governing Law</h2>
<p>This Agreement is governed by and construed in accordance with the laws of the Commonwealth of Pennsylvania. Any disputes arising under this Agreement will be resolved in the courts of competent jurisdiction within the Commonwealth of Pennsylvania.</p>

<h2>8. Entire Agreement</h2>
<p>This Agreement, together with any work orders or statements of work executed hereunder, constitutes the entire agreement between the parties and supersedes all prior negotiations, representations, and agreements relating to the subject matter hereof.</p>

<h2>9. Acceptance</h2>
<p>By signing below, each party acknowledges that it has read, understood, and agrees to be bound by all terms and conditions of this Agreement. This document constitutes a legally binding agreement between the parties.</p>
<p class="esign-notice">Electronic signatures on this document are valid and enforceable under the Electronic Signatures in Global and National Commerce Act (ESIGN Act, 15 U.S.C. &sect;7001 et seq.) and the Uniform Electronic Transactions Act (UETA). Each signatory represents that they have the authority to bind their respective organization.</p>
{{signature_grid}}',
  1
);

-- =============================================================================
-- 2. Installation Agreement
-- =============================================================================
insert into public.document_templates (type, name, content_html, version) values (
  'installation',
  'Installation Agreement',
  '<h1>Installation Agreement</h1>
<p>This Installation Agreement ("Agreement") is entered into as of {{effective_date}} by and between <strong>Shielded Solutions</strong> ("Provider") and <strong>{{customer_name}}</strong> ("Client").</p>
<p><strong>Client Address:</strong> {{customer_address}}</p>
<p><strong>Client Contact:</strong> {{customer_email}} | {{customer_phone}}</p>

<h2>1. Scope of Work</h2>
<p>Provider will install the following {{system_type}} security system at the Client''s premises:</p>
<p>{{equipment_list}}</p>
<p>Installation is scheduled to begin on {{installation_date}}. Provider will make reasonable efforts to complete installation within the agreed timeline and will communicate any anticipated delays promptly.</p>

<h2>2. Equipment</h2>
<p>All equipment listed above will be new, manufacturer-certified, and covered by a {{warranty_period}} warranty from the date of installation. Equipment remains the property of Provider until full payment has been received. Upon full payment, ownership transfers to Client.</p>

<h2>3. Pricing and Payment</h2>
<p>{{payment_terms}}</p>

<h2>4. Liability and Disclaimer</h2>
<p>Provider will exercise professional care during installation to minimize disruption and avoid damage to Client''s property. In the event of accidental damage during installation, Provider will repair or compensate Client for the damage at Provider''s expense. Provider is not liable for pre-existing conditions, concealed wiring issues, or structural deficiencies discovered during installation.</p>

<h2>5. Client Responsibilities</h2>
<p>Client agrees to provide reasonable access to the premises on the scheduled installation date. Client is responsible for ensuring that electrical power and network connectivity are available at the installation site. Client will designate an on-site contact who can make decisions regarding equipment placement.</p>

<h2>6. Acceptance</h2>
<p>Upon completion of installation, Provider will conduct a walkthrough and system test with Client. Client''s signature below confirms acceptance of the completed installation and acknowledgment that the system is operational.</p>

<h2>7. Acceptance</h2>
<p>By signing below, each party acknowledges that it has read, understood, and agrees to be bound by all terms and conditions of this Installation Agreement. This document constitutes a legally binding agreement between the parties.</p>
<p class="esign-notice">Electronic signatures on this document are valid and enforceable under the Electronic Signatures in Global and National Commerce Act (ESIGN Act, 15 U.S.C. &sect;7001 et seq.) and the Uniform Electronic Transactions Act (UETA). Each signatory represents that they have the authority to bind their respective organization.</p>
{{signature_grid}}',
  1
);

-- =============================================================================
-- 3. Monitoring Service Agreement
-- =============================================================================
insert into public.document_templates (type, name, content_html, version) values (
  'monitoring',
  'Monitoring Service Agreement',
  '<h1>Monitoring Service Agreement</h1>
<p>This Monitoring Service Agreement ("Agreement") is entered into as of {{effective_date}} by and between <strong>Shielded Solutions</strong> ("Provider") and <strong>{{customer_name}}</strong> ("Client").</p>
<p><strong>Monitored Premises:</strong> {{customer_address}}</p>

<h2>1. Monitoring Services</h2>
<p>Provider will provide 24/7 professional monitoring of the Client''s {{system_type}} security system. Monitoring includes signal reception, event logging, and dispatch notification in accordance with the response protocol agreed upon by both parties. Monitoring is performed through a UL-listed central monitoring station.</p>

<h2>2. Term and Billing</h2>
<p>This monitoring agreement begins on {{effective_date}} and continues on a month-to-month basis at a rate of {{monthly_rate}} per month. Billing occurs on the first of each month. Either party may cancel with thirty (30) days written notice. Annual prepayment is available at a discounted rate upon request.</p>

<h2>3. Limitations</h2>
<p>Monitoring services depend on reliable communication between the Client''s security system and the central monitoring station. Provider is not responsible for service interruptions caused by power outages, telephone or internet service failures, equipment tampering, or other conditions outside Provider''s control. Provider does not guarantee the response time of emergency services once dispatched. Client should maintain appropriate insurance coverage for their property and assets.</p>

<h2>4. Emergency Contacts</h2>
<p>Client will provide and maintain current emergency contact information. Provider will follow the designated contact list when responding to alarm events. It is the Client''s responsibility to update emergency contacts by notifying Provider in writing. The following contacts are on file:</p>
<ul>
  <li><strong>Primary:</strong> {{customer_name}} | {{customer_phone}} | {{customer_email}}</li>
  <li><strong>Secondary:</strong> (to be provided by Client)</li>
</ul>

<h2>5. False Alarms</h2>
<p>Client is responsible for any fines or penalties assessed by local authorities due to repeated false alarms. Provider will work with Client to identify and resolve the source of false alarms, including system adjustments and user training at no additional charge for the first occurrence.</p>

<h2>6. System Maintenance</h2>
<p>For optimal performance, Provider recommends an annual system inspection. Maintenance visits can be scheduled separately and are not included in the monthly monitoring fee unless a maintenance plan has been purchased.</p>

<h2>7. Acceptance</h2>
<p>By signing below, each party acknowledges that it has read, understood, and agrees to be bound by all terms and conditions of this Monitoring Service Agreement. This document constitutes a legally binding agreement between the parties.</p>
<p class="esign-notice">Electronic signatures on this document are valid and enforceable under the Electronic Signatures in Global and National Commerce Act (ESIGN Act, 15 U.S.C. &sect;7001 et seq.) and the Uniform Electronic Transactions Act (UETA). Each signatory represents that they have the authority to bind their respective organization.</p>
{{signature_grid}}',
  1
);
