<!-- Replace logo URL below if needed -->
<p align="center">
  <a href="https://consentdrop.gstmaker.com">
    <img src="https://github.com/adityasysnet/Consent-Drop/blob/main/icon.gif?raw=true" alt="ConsentDrop Logo" width="120" />
  </a>
</p>

# ConsentDrop

**1-Line DPDP Consent & Data-Rights Kit for Indian Websites, D2C Stores, and Web Agencies.**

🌐 **Live:** [https://consentdrop.gstmaker.com](https://consentdrop.gstmaker.com) &nbsp;|&nbsp; 📚 **Docs:** [/docs](https://consentdrop.gstmaker.com/docs) &nbsp;|&nbsp; 🛠️ **Free Tools:** [/free-tools](https://consentdrop.gstmaker.com/free-tools) &nbsp;|&nbsp; 🗺️ **Roadmap:** [/roadmap](https://consentdrop.gstmaker.com/roadmap) &nbsp;|&nbsp; ✉️ **Support:** `support@gstmaker.com`

ConsentDrop is a lightweight, self-serve privacy engineering tool built specifically for India's **Digital Personal Data Protection (DPDP) Act, 2023** and **DPDP Rules, 2025** (core operational obligations taking effect on **13 May 2027**). Instead of ₹50,000–₹4,00,000 enterprise retainers, ConsentDrop lets small businesses and agencies add itemized multilingual consent notices, tamper-evident consent logs, and a hosted data-erasure portal in under 5 minutes using a single `<script>` tag.

> **Important Regulatory Note:** ConsentDrop is a technical consent-logging and data-rights workflow tool—not legal advice, and **not** a DPBI-registered "Consent Manager" under the DPDP Rules. Businesses remain responsible for their own legal compliance and internal data deletion processes.

---

## Table of Contents

1. [Why ConsentDrop?](#why-consentdrop)
2. [Target Users](#target-users)
3. [Core Features](#core-features)
4. [Freemium Tiers](#freemium-tiers)
5. [Tech Stack](#tech-stack)
6. [End-to-End Application Workflow](#end-to-end-application-workflow)
7. [Security & Privacy Architecture](#security--privacy-architecture)
8. [Suggested Repository Structure](#suggested-repository-structure)
9. [Local Development Setup](#local-development-setup)
10. [Product Roadmap](#product-roadmap)

---

## Why ConsentDrop?

Ahead of the **13 May 2027** DPDP operational deadline, Indian websites collecting personal data (names, phone numbers, emails, leads) must:
- Present clear, itemized consent notices in English and Indian regional languages before collecting personal data (Rule 3).
- Maintain verifiable proof of consent (*who* consented, *when*, *which notice version*, and *for what purpose*).
- Provide an accessible way for users (Data Principals) to withdraw consent or request data erasure (Rule 8) and publish grievance contact details (Rule 9).

Global GDPR cookie tools are dollar-priced and ignore Indian DPDP requirements, while Indian enterprise privacy suites price out small teams. ConsentDrop bridges that gap with INR pricing, zero sales calls, and near-zero setup friction.

---

## Target Users

### Primary Growth Channel (Multipliers)
- **Indian Web Agencies & Freelance Developers (WordPress / Shopify / Webflow):** Manage 10–30+ client websites and need a fast, white-label way to deploy DPDP readiness across clients while charging their own setup fee.

### Direct SMB Buyers
- **D2C & E-Commerce Stores:** Shopify and WooCommerce brands collecting checkout, newsletter, and WhatsApp leads.
- **Bootstrapped SaaS & Startups:** Early-stage tech teams needing clean compliance basics for enterprise/investor due diligence.
- **Lead-Gen Businesses:** Coaching institutes, EdTech portals, diagnostic labs, dental clinics, and real estate portals capturing phone numbers via web forms.

---

## Core Features

### 1. Free DPDP Website Scanner (Lead Magnet)
- Public URL scanner on the landing page requiring no login.
- Performs lightweight HTML & header inspection to detect missing privacy/notice links, unprotected lead forms, missing grievance contact details, and unblocked third-party trackers (Meta Pixel, GTM, etc.).
- Generates a shareable **DPDP Readiness Gap Report** with a direct CTA to fix issues using ConsentDrop.

### 2. 1-Line Multilingual Consent Widget (`widget.js`)
- Ultra-lightweight (<10 KB minified) vanilla JS snippet served via Cloudflare CDN.
- Displays itemized purpose checkboxes (no pre-ticked boxes) and clean notices in **English, Hindi, and major Indian regional languages**.
- Hooks into standard HTML, WordPress, and Shopify forms before submission.

### 3. Tamper-Evident Consent Vault
- Logs every consent event with `site_key`, `notice_version`, `accepted_purposes`, `timestamp`, hashed visitor identifier, and a `SHA-256` payload hash.
- One-click **Audit Trail Export (CSV / PDF)** filtered by date range, domain, or user email/phone hash.

### 4. Hosted Data-Rights & Withdrawal Portal
- Auto-generated hosted page per domain: `https://consentdrop.gstmaker.com/privacy/<domain>` (verified owners exclusively lock their portal & grievance email via DNS TXT or HTML meta tag).
- Visitors can verify their email via server-side OTP and submit **Withdraw**, **Erase Data**, **Access Info**, or **Correction** requests with a 500-char **Request Details** field.
- Automatically sends HTML-escaped email and signed HMAC-SHA256 webhook alerts to the verified business owner with a statutory completion checklist.

### 5. Official SDKs & WordPress Plugin
- **WordPress.org Plugin:** [`consentdrop-dpdp-consent`](https://wordpress.org/plugins/consentdrop-dpdp-consent/)
- **React / Next.js SDK:** `@consentdrop/react` (npm)
- **React Native / Expo SDK:** `@consentdrop/react-native` v1.4.1 (npm)
- **Flutter SDK:** `consentdrop` v1.4.1 (pub.dev)

### 6. Multi-Client Agency Dashboard
- Manage multiple client domains under one login.
- Generate client-facing PDF readiness reports and white-label the footer badge and Data-Rights portal.

---

## Freemium Tiers

| Plan | Price (INR) | Limits & Key Unlocks |
|---|---|---|
| **Free Forever** | ₹0 | 1 domain, 2,000 consent logs/mo, English notice, 30-day log history, *"Powered by ConsentDrop"* badge |
| **Business** | ₹499/mo or ₹4,999/yr | Remove branding, 25,000 logs/mo, 3-year audit export (PDF/CSV), English + 22 Schedule VIII Indian languages, erasure email alerts |
| **Agency** | ₹1,999/mo or ₹19,999/yr | Up to 15 client domains, multi-client workspace, white-label Data-Rights portal, client PDF reports |

---

## Tech Stack

Built as a **100% TypeScript serverless stack** with no separate backend language or traditional server management:

| Layer | Technology | Role |
|---|---|---|
| **Frontend & App Shell** | Next.js (App Router), TypeScript, Tailwind CSS | Landing page, Free Scanner UI, SaaS Dashboard, Hosted Data-Rights Portal |
| **App Hosting** | Cloudflare Workers (via OpenNext) | Commercial-friendly low-cost Next.js deployment |
| **Database & Auth** | Supabase (PostgreSQL + Supabase Auth) | Multi-tenant database, RLS policies, Google OAuth & Magic Link login |
| **Public APIs & Webhooks** | Supabase Edge Functions (Deno / TypeScript) | High-frequency consent ingestion, erasure submissions, Razorpay webhooks |
| **Embeddable Widget** | Vanilla JS (esbuild bundled, <10 KB) | Drop-in consent banner and form interceptor |
| **Widget Hosting** | Cloudflare R2 + Cloudflare CDN | Zero-egress static hosting for `widget.js` and cached domain JSON configs |
| **Transactional Email** | Resend / Brevo | Erasure ticket alerts, OTP verification, onboarding emails |
| **Billing** | Razorpay Subscriptions | INR UPI/Card recurring billing & annual plans |

---

## End-to-End Application Workflow

### 1. Discovery & Landing Page (`/`)
- Visitor lands on the homepage explaining the May 2027 DPDP deadline and 5-minute setup.
- Visitor enters their website URL into the **Free DPDP Scanner** (`/scan`).
- Next.js Route Handler fetches the target URL HTML (with strict timeout & SSRF protection), parses forms/trackers/policy links via `cheerio`, and renders an instant gap score + fix checklist.

### 2. Authentication (`/login` & `/signup`)
- Powered by **Supabase Auth**.
- Supports **1-Click Google OAuth** (primary) and **Email Magic Link**.
- On first login, a Postgres trigger automatically provisions a `profiles` row, a default `workspace` (Free tier), and redirects to `/onboarding`.

### 3. Onboarding Flow (`/onboarding`)
1. **Add Website:** Enter domain name (e.g., `mybrand.in`) and business name.
2. **Configure Notice:** Select data collection purposes (Order Fulfillment, Support, Marketing), pick languages (English/Hindi), and enter Grievance Officer email.
3. **Publish Config:** Dashboard saves notice version (`v1`) to Postgres and pushes a cached public config JSON to Cloudflare R2.
4. **Copy Snippet:** User gets their 1-line script tag:
   ```html
   <script src="https://consentdrop-cdn.gstmaker.com/widget.js" data-site-key="cd_live_xxxxxxxx" defer></script>
   ```

### 4. SaaS Dashboard (`/dashboard`)
- **Overview:** Total consents captured, active domains, monthly quota meter, and pending erasure tickets.
- **Sites & Notices:** Edit notice wording (every edit increments `notice_version` automatically so historical logs preserve exact past text).
- **Consent Vault:** Searchable table of consent records with CSV/PDF audit export.
- **Data-Rights Inbox:** Track open/completed withdrawal and deletion requests with resolution timestamps.
- **Agency Switcher:** Toggle between client domains and manage white-label settings.
- **Billing:** Upgrade/downgrade plans via Razorpay Checkout; Razorpay webhooks sync active plan limits to Postgres.

### 5. Live Visitor Consent Flow (Client Website)
1. Visitor opens `mybrand.in`. Browser loads cached `widget.js` + `v1` notice config from Cloudflare CDN (zero load on Supabase).
2. Visitor interacts with the consent banner or submits a hooked form.
3. `widget.js` sends a `POST /log-consent` request to a **Supabase Edge Function** with `site_key`, `notice_version`, `purposes`, and anonymized/hashed visitor identifier.
4. Edge Function verifies the request `Origin` matches the registered domain, computes a `SHA-256` payload hash, and inserts an immutable row into `consent_logs`.

### 6. Visitor Erasure / Withdrawal Flow (`/privacy/[domain]`)
1. Visitor clicks the *"Manage My Data"* link in the client website's footer.
2. Opens the hosted Next.js portal branded for that client.
3. Visitor verifies their email/phone via OTP and submits a **Withdraw Consent** or **Erase My Data** request.
4. Edge Function logs the timestamped ticket in `erasure_requests` and dispatches an instant email/webhook alert to the business owner.

---

## Security & Privacy Architecture

- **Append-Only Consent Vault (Tamper-Evident):** A PostgreSQL `BEFORE UPDATE OR DELETE` trigger blocks modifications or deletions on `consent_logs`, ensuring audit trails cannot be silently altered.
- **Cryptographic Proof (`SHA-256`):** Each consent log stores a server-computed `SHA-256` hash of `(site_id + subject_hash + notice_version + purposes + timestamp)`.
- **Strict Tenant Isolation (RLS):** Every dashboard table enforces Supabase **Row Level Security (RLS)** policies scoped to `auth.uid()` and `workspace_members`, preventing cross-account data access.
- **Domain Origin Lock & Rate Limiting:** Public Edge Functions validate HTTP `Origin` / `Referer` against the registered domain with strict action validation (`granted` / `withdrawn`), combined with Cloudflare Edge rate limiting.
- **Domain Ownership Verification:** Sites verify ownership via DNS TXT (`_consentdrop.<domain>`) or HTML `<meta name="consentdrop-verify">`, protected by a PostgreSQL partial unique index and anti-spoof trigger so only the verified owner controls `/privacy/[domain]` and receives erasure tickets.
- **Server-Side OTP Verification:** Email OTP challenges for `/privacy/[domain]` and Under-18 Parental Age-Gate store salted HMAC-SHA256 hashes server-side (`otp_challenges`: max 5 attempts, atomic single-use, purpose-bound).
- **Data Minimization & Zero Dashboard Trackers:** ConsentDrop never stores sensitive form values — only consent metadata, notice version, and hashed subject references. Third-party analytics (GA4/Clarity) are excluded from authenticated dashboard, portal, and auth routes.
- **Webhook Integrity & Idempotent Billing:** Razorpay payments and webhooks verify `x-razorpay-signature` using timing-safe HMAC-SHA256, INR amount/currency/status checks, and a unique `billing_payments` replay ledger. Outbound webhooks enforce HTTPS port 443, reject private/loopback/IPv6-mapped hosts, and disable HTTP redirects.
- **SSRF Protection on Free Scanner & Domain Verifier:** Validates DNS/DoH resolution, blocks private/loopback/IPv4-mapped IPv6 ranges (`127.0.0.0/8`, `10.0.0.0/8`, `169.254.169.254`, `100.64.0.0/10`, `::`, `::ffff:*`, etc.), enforces strict timeouts, and caps response body size.

---

## Suggested Repository Structure

```text
consentdrop/
├── apps/
│ ├── web/ # Next.js App Router (Dashboard, Landing, Scanner, Portal)
│ │ ├── app/
│ │ │ ├── (marketing)/ # Landing page, pricing, /scan
│ │ │ ├── (auth)/ # /login, /auth/callback (Google OAuth)
│ │ │ ├── (dashboard)/ # /dashboard, /sites, /logs, /erasure, /billing
│ │ │ ├── privacy/[domain]/ # Hosted Data-Rights & Withdrawal Portal
│ │ │ └── api/ # Scanner route, CSV/PDF export handlers
│ │ └── lib/ # Supabase clients, PDF/CSV builders, scanner parser
│ └── widget/ # Vanilla JS embeddable script (bundled via esbuild -> R2)
├── supabase/
│ ├── migrations/ # Postgres tables, RLS policies, append-only triggers
│ └── functions/
│ ├── log-consent/ # Public consent ingestion Edge Function
│ ├── submit-erasure/ # Erasure/withdrawal ticket + email trigger
│ └── razorpay-webhook/ # Subscription & billing sync
└── README.md
```

---

## Local Development Setup

### Prerequisites
- Node.js 20+
- Supabase CLI (`npm install -g supabase`)
- Cloudflare Wrangler CLI (for widget R2 & Workers deployment)

### 1. Clone & Install
```bash
git clone https://github.com/adityasysnet/Consent-Drop.git
cd Consent-Drop
```

### 2. Configure Environment Variables
Create `apps/web/.env.local`:

```env
# Supabase
NEXT_PUBLIC_SUPABASE_URL=https://your-project.supabase.co
NEXT_PUBLIC_SUPABASE_ANON_KEY=your-anon-key
SUPABASE_SERVICE_ROLE_KEY=your-service-role-key

# App & CDN
NEXT_PUBLIC_APP_URL=http://localhost:3000
NEXT_PUBLIC_WIDGET_CDN_URL=https://consentdrop-cdn.gstmaker.com

# Cloudflare R2 (for publishing cached site configs)
R2_ACCOUNT_ID=your-r2-account-id
R2_ACCESS_KEY_ID=your-r2-key
R2_SECRET_ACCESS_KEY=your-r2-secret
R2_BUCKET_NAME=consentdrop-public

# Email (Resend)
RESEND_API_KEY=re_xxxxxxxxx

# Billing (Razorpay)
NEXT_PUBLIC_RAZORPAY_KEY_ID=rzp_test_xxxxxxxx
RAZORPAY_KEY_SECRET=your-razorpay-secret
RAZORPAY_WEBHOOK_SECRET=your-webhook-secret
```

### 3. Run Database Migrations & Edge Functions
```bash
supabase start
supabase db push
supabase functions serve --env-file ./supabase/.env.local
```

### 4. Start Next.js Dev Server & Widget Watcher
```bash
npm run dev
```

---

## Product Roadmap

- **Phase 1 — Validation & MVP:** Free DPDP Website Scanner, Google Login, 1-line JS widget (English + Hindi), tamper-evident Postgres Consent Vault, CSV export, Hosted Erasure Portal, Razorpay billing.
- **Phase 2 — Marketplace Distribution:** Official **WordPress Plugin** (auto-hooks WPForms, Contact Form 7, WooCommerce) and **Shopify App** (Theme App Extension).
- **Phase 3 — Retention & Expansion:** 8+ Indian regional languages, WhatsApp/SMS marketing opt-in consent logs, scheduled monthly tracker re-scans, and automated vendor deletion reminders.

---

## License

Proprietary — All rights reserved. (Update license if open-sourcing the widget or scanner.)
