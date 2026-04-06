# Shielded Solutions: Getting Started Guide

This guide walks you through everything you need to take ownership of your new website. Follow these steps in order and you will be up and running in about an hour.

## What You Have

Your new website includes:

- A professional marketing site with pages for your services, about your team, reviews, contact, and online booking
- A customer portal where clients can view invoices, pay bills, and see signed documents
- An admin dashboard where you manage customers, create invoices, and send documents for signing
- Built-in document signing for your Master Service Agreement, Installation Agreement, and Monitoring Agreement
- Automatic email notifications when you send invoices or documents, and when customers sign

Everything runs on free services. You only pay Stripe's transaction fee (2.9% + $0.30) when a customer actually pays an invoice.

## Step 1: Create Your Supabase Account (Database)

Supabase stores your customer data, invoices, and documents.

1. Go to **supabase.com** and click "Start your project"
2. Sign up with your email (or use GitHub/Google sign-in)
3. Click "New Project"
4. Name it **shielded-solutions**
5. Set a strong database password and save it somewhere safe
6. Choose the region closest to you (US East is fine)
7. Click "Create new project" and wait about 2 minutes

Once your project is created:

1. Click **Project Settings** in the left sidebar (the gear icon)
2. Click **API** in the settings menu
3. Copy these three values and save them:
   - **Project URL** (looks like https://xxxxx.supabase.co)
   - **anon public key** (starts with "eyJ...")
   - **service_role key** (starts with "eyJ..." but different from the anon key)

### Run the Database Setup

1. In your Supabase dashboard, click **SQL Editor** in the left sidebar
2. Click "New query"
3. Open the file `supabase/migrations/001_schema.sql` from the project code
4. Copy and paste the entire contents into the SQL editor
5. Click "Run" (the green play button)
6. Repeat for the file `supabase/seed.sql` (this adds your document templates)

## Step 2: Create Your Stripe Account (Payments)

Stripe handles invoicing and payment collection.

1. Go to **stripe.com** and click "Start now"
2. Create your account with your business email
3. Complete the business verification (they will ask for your business name, address, and bank details for payouts)
4. Once verified, go to **Developers** in the top menu
5. Click **API keys**
6. Copy your **Publishable key** (starts with "pk_live_") and **Secret key** (starts with "sk_live_")

### Set Up the Webhook

Webhooks let your website know when a customer pays an invoice.

1. In Stripe, go to **Developers** then **Webhooks**
2. Click "Add endpoint"
3. Enter your website URL followed by `/api/webhooks/stripe` (for example: `https://shielded.solutions/api/webhooks/stripe`)
4. Under "Events to send," select these three:
   - `invoice.paid`
   - `invoice.sent`
   - `invoice.voided`
5. Click "Add endpoint"
6. On the webhook page, click "Reveal" under Signing secret
7. Copy the signing secret (starts with "whsec_")

## Step 3: Create Your Resend Account (Email)

Resend sends emails to your customers when you create invoices or send documents.

1. Go to **resend.com** and sign up
2. Click **Domains** in the sidebar
3. Click "Add Domain"
4. Enter **shielded.solutions**
5. Resend will show you DNS records to add (see Step 6 for DNS setup)
6. Go to **API Keys** in the sidebar
7. Click "Create API Key", name it "Shielded Solutions"
8. Copy the API key (starts with "re_")

The free plan gives you 3,000 emails per month, which is plenty for a small business.

## Step 4: Create Your Vercel Account (Hosting)

Vercel hosts your website and makes it available on the internet.

1. Go to **vercel.com** and sign up with GitHub
2. Click "Add New Project"
3. Import the **shielded-solutions** repository from GitHub
4. Before clicking Deploy, click **Environment Variables**
5. Add each of these variables with the values you saved earlier:

| Variable Name | Value |
|---|---|
| NEXT_PUBLIC_SUPABASE_URL | Your Supabase project URL |
| NEXT_PUBLIC_SUPABASE_ANON_KEY | Your Supabase anon key |
| SUPABASE_SERVICE_ROLE_KEY | Your Supabase service role key |
| STRIPE_SECRET_KEY | Your Stripe secret key |
| NEXT_PUBLIC_STRIPE_PUBLISHABLE_KEY | Your Stripe publishable key |
| STRIPE_WEBHOOK_SECRET | Your Stripe webhook signing secret |
| RESEND_API_KEY | Your Resend API key |
| RESEND_FROM_EMAIL | noreply@shielded.solutions |
| ADMIN_EMAIL | Your email address |
| NEXT_PUBLIC_CALCOM_LINK | Your Cal.com booking link |

6. Click "Deploy" and wait a few minutes

## Step 5: Set Up Cal.com (Booking)

Cal.com lets customers book free assessments directly on your website.

1. Go to **cal.com** and create a free account
2. Connect your calendar (Google Calendar, Outlook, or Apple Calendar)
3. Click "Event Types" and create a new event called **Free Security Assessment**
4. Set the duration to 30 minutes
5. Set your availability (for example, Monday through Friday, 9am to 5pm)
6. Copy your booking link (looks like `https://cal.com/your-name/free-security-assessment`)
7. Update the `NEXT_PUBLIC_CALCOM_LINK` variable in Vercel with this link

## Step 6: Point Your Domain

To make shielded.solutions show your new website instead of the old one:

1. Log in to wherever you bought shielded.solutions (GoDaddy, Namecheap, Google Domains, etc.)
2. Go to the DNS settings for shielded.solutions
3. Delete or update the existing records pointing to Square
4. Add the records that Vercel gives you:
   - In Vercel, go to your project then **Settings** then **Domains**
   - Click "Add Domain" and type **shielded.solutions**
   - Vercel will show you the DNS records to add (usually a CNAME record pointing to `cname.vercel-dns.com`)
5. Also add the DNS records from Resend (Step 3) so your emails work
6. DNS changes can take up to 48 hours to fully work, but usually happen within an hour

## Step 7: Create Your Admin Account

1. Go to your website and click "Sign In"
2. Enter your email and create a password
3. Go back to Supabase dashboard
4. Click **Authentication** in the left sidebar
5. Find your user in the list and click on it
6. Under "User metadata", click edit and add: `{"role": "admin"}`
7. Click Save
8. Sign out and sign back in on your website
9. You should now see the admin dashboard

## Day-to-Day Operations

### Creating an Invoice

1. Sign in and go to the admin dashboard
2. Click **Invoices** then **New Invoice**
3. Select the customer (or create a new one first under Customers)
4. Add line items (description, quantity, price)
5. Set the due date
6. Click "Create & Send" to email it to the customer immediately

### Sending a Document for Signing

1. Go to **Documents** then **New Document**
2. Select the customer
3. Choose the template type (Master Service Agreement, Installation, or Monitoring)
4. The system fills in the customer's information automatically
5. Review the document and make any edits
6. Click "Send for Signing"
7. The customer receives an email with a link to review and sign

You can also upload an existing PDF under **Documents** then **Upload Document**.

### Managing Customers

Go to **Customers** to add, edit, or view customer records. Each customer page shows their invoice history and signed documents.

### Editing Document Templates

Go to **Templates** to update the wording of your three agreement templates. The text uses placeholders like {{customer_name}} that get automatically replaced with real information when you create a document.

## Updating Website Content

The website text is in the code files under the `app/(marketing)/` folder. To make text changes:

1. Open the GitHub repository
2. Navigate to the file you want to edit (for example, `app/(marketing)/page.tsx` is the homepage)
3. Click the pencil icon to edit
4. Make your changes
5. Click "Commit changes"
6. Vercel will automatically rebuild and deploy your updated site within a few minutes

Key files:
- Homepage: `app/(marketing)/page.tsx`
- Services page: `app/(marketing)/services/page.tsx`
- About page: `app/(marketing)/about/page.tsx`
- Reviews: `app/(marketing)/reviews/page.tsx`
- Contact: `app/(marketing)/contact/page.tsx`

## Getting Help

If something goes wrong or you need changes:

- **Website bugs or feature requests:** Contact Sean
- **Billing/payment issues:** Contact Stripe support at support.stripe.com
- **Email delivery issues:** Contact Resend support at resend.com/support
- **Hosting issues:** Contact Vercel support at vercel.com/support
- **Database issues:** Contact Supabase support at supabase.com/support

## Monthly Costs

| Service | Cost |
|---|---|
| Website hosting (Vercel) | Free |
| Database (Supabase) | Free |
| Email (Resend) | Free (up to 3,000/month) |
| Booking (Cal.com) | Free |
| Payments (Stripe) | 2.9% + $0.30 per transaction |
| **Total fixed cost** | **$0 per month** |
