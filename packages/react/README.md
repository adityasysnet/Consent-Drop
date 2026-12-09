# @consentdrop/react

[[https://img.shields.io/npm/v/@consentdrop/react.svg]](https://www.npmjs.com/package/@consentdrop/react)
[[https://img.shields.io/npm/l/@consentdrop/react.svg]](https://github.com/adityasysnet/Consent-Drop/blob/main/packages/react/LICENSE)

Official React & Next.js SDK for **[ConsentDrop](https://consentdrop.gstmaker.com)** — a lightweight (`<10 KB` gzipped) consent management and data-rights kit built for India's **DPDP Act, 2023 & DPDP Rules, 2025**.

- **Get your `siteKey`:** [consentdrop.gstmaker.com](https://consentdrop.gstmaker.com) (Free tier: 2,000 consent logs/month)
- **Full Documentation:** [consentdrop.gstmaker.com/docs](https://consentdrop.gstmaker.com/docs)
- **Free DPDP Website Scanner:** [consentdrop.gstmaker.com/dpdp-scanner](https://consentdrop.gstmaker.com/dpdp-scanner)

## Installation

```bash
npm install @consentdrop/react

Official React & Next.js SDK for **ConsentDrop** — India DPDP Act, 2023 & DPDP Rules, 2025 Consent Management.

## Install

```bash
npm install @consentdrop/react
```

## Usage (Next.js App Router / React)

```tsx
import { ConsentDropWidget } from "@consentdrop/react";

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <body>
        {children}
        <ConsentDropWidget siteKey="cd_live_your_site_key" />
      </body>
    </html>
  );
}
```

## Hook: `useConsentDrop()`

Listen to real-time consent updates in your React components:

```tsx
"use client";
import { useConsentDrop } from "@consentdrop/react";

export function AnalyticsLoader() {
  const consent = useConsentDrop();
  if (!consent?.purposes.includes("Analytics")) return null;
  return null;
}
```
