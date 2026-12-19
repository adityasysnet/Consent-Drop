## 1.4.1

* Normalized consent actions to `"granted"` / `"withdrawn"` for accurate withdrawal logging and webhook delivery.
* Prevented `onSaved` and receipt display when `logConsent` fails or returns non-2xx.
* Updated `Manage Data` link to point to the public `/privacy/[domain]` portal.

## 1.4.0

* Added 23-language in-sheet UI translations with a compact language dropdown switcher.
* Added readable local receipt timestamp formatting and `Manage Data` erasure portal link.

## 1.3.1

* Rendered Consent Receipt UI view with 1-tap JSON clipboard copy and cleaned up analyzer warnings.

## 1.3.0

* Added CDN-fetched language switcher pills (defaulting to English) in `ConsentDropSheet`.

## 1.2.0

* Auto-fetch `businessName`, `purposes`, and `noticeVersion` from ConsentDrop CDN.
* Made `subjectHash` optional (auto-generates anonymous `anon_...` ID if omitted).

## 1.1.0

* Added pre-built `showConsentDropSheet` bottom-sheet UI widget (DPDP Rule 3 compliant, no pre-ticked boxes).
* Added `appId` (`X-App-Id`) support for mobile bundle-ID verification.

## 1.0.0

* Initial release of the ConsentDrop Flutter & Dart SDK.
