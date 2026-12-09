# consentdrop

Official Flutter & Dart SDK for **[ConsentDrop](https://consentdrop.gstmaker.com)** — lightweight consent logging and withdrawal APIs built for India's **DPDP Act, 2023 & DPDP Rules, 2025**.

- **Get your `siteKey`:** [consentdrop.gstmaker.com](https://consentdrop.gstmaker.com) (Free tier: 2,000 consent logs/month)
- **Full Documentation:** [consentdrop.gstmaker.com/docs](https://consentdrop.gstmaker.com/docs)

## Installation

```bash
flutter pub add consentdrop
or
dart pub add consentdrop
```
## Usage

```dart
import 'package:consentdrop/consentdrop.dart';

final client = const ConsentDropClient(
  siteKey: 'cd_live_your_site_key',
);

final ok = await client.logConsent(
  subjectHash: 'user_sha256_hash', // Hash user ID/email on-device; never send raw PII
  purposes: ['Order Fulfillment', 'Analytics'],
  language: 'English',
  noticeVersion: 1,
);
```

```dart
final ok = await client.withdrawConsent(
  subjectHash: 'user_sha256_hash',
  purposes: ['Analytics'],
);
```

# Disclaimer
ConsentDrop is a technical consent-logging and data-rights workflow tool. It does not constitute legal advice and is not a Data Protection Board of India (DPBI) registered Consent Manager under Rule 4.
