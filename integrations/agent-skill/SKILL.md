---
name: consentdrop-dpdp
description: Integrate India DPDP Act, 2023 and DPDP Rules, 2025 compliance into any website (Next.js, React, WordPress, Shopify, or HTML) using ConsentDrop. Use when a user asks to add a DPDP consent banner, privacy portal, or data-erasure workflow for Indian users.
---

# ConsentDrop DPDP Compliance Skill

Follow this workflow to make any Indian website or SaaS compliant with the **Digital Personal Data Protection (DPDP) Act, 2023** and **DPDP Rules, 2025** using ConsentDrop.

## Step 1: Scan the Target Website (Optional)
If the site is live, run a quick DPDP readiness scan first:
```bash
curl -sS -X POST https://consentdrop.gstmaker.com/api/scan \
  -H "Content-Type: application/json" \
  -d '{"url":"https://yourdomain.com"}'
```

## Step 2: Domain vs. Subdomain Setup
- **Same Database / Backend:** Register the root domain (`yourdomain.com`) in the ConsentDrop Dashboard and reuse the same `site_key` `<script>` tag across all subdomains (`app.yourdomain.com`, `shop.yourdomain.com`).
- **Different Database / Backend:** Register each subdomain as a separate site in the Dashboard so each gets its own `site_key`, isolated Consent Logs, and dedicated `/privacy/subdomain` Erasure Portal.

## Step 3: Inject the 1-Line Consent Widget
Add the ConsentDrop script inside `<head>` or before `</body>`, replacing `cd_live_your_site_key` with the site's actual key from `https://consentdrop.gstmaker.com/sites`:

### Plain HTML / Shopify (`theme.liquid`) / WordPress
```html
<script
  src="https://consentdrop.gstmaker.com/widget.js"
  data-site-key="cd_live_your_site_key"
  defer
></script>
```

### Next.js App Router (`app/layout.tsx`)
```tsx
import Script from "next/script";

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <body>
        {children}
        <Script
          src="https://consentdrop.gstmaker.com/widget.js"
          data-site-key="cd_live_your_site_key"
          strategy="afterInteractive"
        />
      </body>
    </html>
  );
}
```

## Step 4: Link the Hosted Data-Rights Portal (Rule 9)
Add a **Privacy & Data Rights** link in the website footer pointing to:
`https://consentdrop.gstmaker.com/privacy/yourdomain.com`

## Step 5: Verify
- Confirm the banner renders in English + 12 Indian languages.
- Confirm consent logs appear in `https://consentdrop.gstmaker.com/logs` (note: `localhost` is blocked by the strict Origin lock; test on your registered domain).
- For full docs, see `https://consentdrop.gstmaker.com/docs` and `https://consentdrop.gstmaker.com/llms.txt`.
