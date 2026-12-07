<p align="center">
  <a href="https://consentdrop.gstmaker.com">
    <img src="https://github.com/adityasysnet/Consent-Drop/blob/main/icon.gif?raw=true" alt="ConsentDrop Logo" width="120" />
  </a>
</p>

<h1 align="center">ConsentDrop</h1>

<p align="center">
  <strong>1-Line DPDP Act, 2023 &amp; DPDP Rules, 2025 Consent &amp; Data-Rights Kit for Indian Websites, D2C Stores &amp; Agencies.</strong>
</p>

<p align="center">
  <a href="https://consentdrop.gstmaker.com">🌐 Live App</a> •
  <a href="https://consentdrop.gstmaker.com/docs">📚 Docs</a> •
  <a href="https://consentdrop.gstmaker.com/free-tools">🛠️ Free Tools</a> •
  <a href="https://consentdrop.gstmaker.com/dpdp-scanner">🔍 Free DPDP Scanner</a> •
  <a href="https://consentdrop.gstmaker.com/roadmap">🗺️ Roadmap</a>
</p>

---

## Why ConsentDrop?

India's **Digital Personal Data Protection (DPDP) Act, 2023** requires websites collecting personal data to show standalone **Rule 3** consent notices in Indian languages, block optional trackers before opt-in (**Section 6**), keep verifiable proof of consent (**Section 6(10)**), and offer easy consent withdrawal &amp; erasure (**Rule 9**).

ConsentDrop gives Indian businesses and agencies a complete, lightweight compliance layer in **under 5 minutes**—starting at **₹0/month**.

---

## Key Features

- **1-Line Widget (`widget.js`):** `<10 KB` gzipped script served via Cloudflare R2 CDN (`defer`, zero origin load).
- **12 Indian Languages:** Built-in support for English, Hindi, Kannada, Marathi, Tamil, Telugu, Bengali, Gujarati, Malayalam, Punjabi, Odia, and Urdu.
- **Automatic Script Blocking:** Block GA4, GTM, and Meta Pixel before consent using `type="text/plain" data-consent-category="..."`.
- **4-Corner Draggable Preferences Pill:** Visitors can re-open preferences, drag the pill to any corner, hide for the session, or download a JSON consent receipt (`UTC` + `IST`).
- **Under-18 Age-Gate (Section 9):** Per-site opt-in Age-Gate with zero-tracking mode and SHA-256 hashed guardian affirmation.
- **Tamper-Evident Audit Vault:** Append-only PostgreSQL consent logs with server-side `SHA-256` payload hashes and CSV/JSON export.
- **Hosted Data-Rights Portal (`/privacy/[domain]`):** Supports **Withdraw**, **Erase**, **Access**, and **Correction** requests with Grievance Officer email alerts.
- **DPDP Compliance Kit (`/compliance-kit`):** RoPA CSV generator, 72-hour DPBI &amp; user breach templates, and Section 5(2) backfill notices.
- **Strict Domain Origin Lock:** `site_key` logging is strictly locked to your registered domain.

---

## Quick Start

Paste this 1-line `<script>` inside `<head>` or before `</body>`:

```html
<script
  src="https://consentdrop-cdn.gstmaker.com/widget.js"
  data-site-key="cd_live_your_site_key"
  defer
></script>
```

Link your hosted Data-Rights Portal in your website footer:

```html
<a href="https://consentdrop.gstmaker.com/privacy/yourdomain.com">
  Manage My Data
</a>
```

---

## Pricing (INR)

| Plan | Price | Limits |
|---|---|---|
| **Free Forever** | **₹0 / month** | 1 domain, 2,000 logs/month, English notice |
| **Business** | **₹499 / month** *(₹4,999/yr)* | 3 domains, 25,000 logs/month, 12 languages, 3-yr export |
| **Agency** | **₹1,999 / month** *(₹19,999/yr)* | 15 client domains, 100,000 logs/month, white-label portal |
| **Done-For-You Setup** | **₹4,999 one-time** | Complete 24-hour technical installation &amp; script-blocking |

---

## Disclaimer

ConsentDrop is a technical consent-logging and data-rights workflow tool—not formal legal advice, and not a DPBI-registered "Consent Manager" under Rule 4.

---

## Support & Links

- **Website:** [https://consentdrop.gstmaker.com](https://consentdrop.gstmaker.com)
- **Support Email:** `support@gstmaker.com`
- **YouTube:** [GST Maker (@gstmaker)](https://www.youtube.com/@gstmaker)
