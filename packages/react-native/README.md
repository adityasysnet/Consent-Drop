# @consentdrop/react-native

[[https://img.shields.io/npm/v/@consentdrop/react-native.svg]](https://www.npmjs.com/package/@consentdrop/react-native)
[[https://img.shields.io/npm/l/@consentdrop/react-native.svg]](https://github.com/adityasysnet/Consent-Drop/blob/main/packages/react-native/LICENSE)

Official React Native & Expo SDK for **[ConsentDrop](https://consentdrop.gstmaker.com)** — lightweight consent logging and withdrawal APIs built for India's **DPDP Act, 2023 & DPDP Rules, 2025**.

- **Get your `siteKey`:** [consentdrop.gstmaker.com](https://consentdrop.gstmaker.com) (Free tier: 2,000 consent logs/month)
- **Full Documentation:** [consentdrop.gstmaker.com/docs](https://consentdrop.gstmaker.com/docs)

## Installation

```bash
npm install @consentdrop/react-native
```
Official React Native & Expo SDK for **ConsentDrop** — India DPDP Act, 2023 Consent Management.


## Usage

```ts
import { ConsentDropClient } from "@consentdrop/react-native";

const consent = new ConsentDropClient({ siteKey: "cd_live_your_site_key" });

await consent.logConsent({
  subjectHash: "user_sha256_hash",
  purposes: ["Order Fulfillment", "Analytics"],
  language: "English",
});
```

# Quick Start
# Log Consent

```import { ConsentDropClient } from "@consentdrop/react-native";

const consent = new ConsentDropClient({
  siteKey: "cd_live_your_site_key",
});

const result = await consent.logConsent({
  subjectHash: "user_sha256_hash", // Hash user ID/email on-device; never send raw PII
  purposes: ["Order Fulfillment", "Analytics"],
  language: "English",
  noticeVersion: 1,
});

if (!result.ok) {
  console.error("ConsentDrop error:", result.error);
}
```

# Withdraw Consent

```
const result = await consent.withdrawConsent("user_sha256_hash", [
  "Analytics",
]);
```