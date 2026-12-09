// src/index.tsx
var ConsentDropClient = class {
  constructor(config) {
    this.siteKey = config.siteKey;
    this.endpoint = config.endpoint ?? "https://afnlmsygvgzyonshnxey.supabase.co/functions/v1/log-consent";
  }
  async logConsent(input) {
    const res = await fetch(this.endpoint, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({
        site_key: this.siteKey,
        subject_hash: input.subjectHash,
        purposes: input.purposes,
        language: input.language ?? "English",
        action: input.action ?? "grant",
        notice_version: input.noticeVersion ?? 1
      })
    });
    const data = await res.json().catch(() => ({}));
    if (!res.ok) {
      return { ok: false, error: data.error || `HTTP ${res.status}` };
    }
    return { ok: true };
  }
  async withdrawConsent(subjectHash, purposes) {
    return this.logConsent({
      subjectHash,
      purposes,
      action: "withdraw"
    });
  }
};
export {
  ConsentDropClient
};
