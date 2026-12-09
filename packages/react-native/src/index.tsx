export interface ConsentDropConfig {
  siteKey: string;
  endpoint?: string;
}

export interface LogConsentInput {
  subjectHash: string;
  purposes: string[];
  language?: string;
  action?: "grant" | "withdraw";
  noticeVersion?: number;
}

export class ConsentDropClient {
  private siteKey: string;
  private endpoint: string;

  constructor(config: ConsentDropConfig) {
    this.siteKey = config.siteKey;
    this.endpoint =
      config.endpoint ??
      "https://afnlmsygvgzyonshnxey.supabase.co/functions/v1/log-consent";
  }

  async logConsent(input: LogConsentInput): Promise<{ ok: boolean; error?: string }> {
    const res = await fetch(this.endpoint, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({
        site_key: this.siteKey,
        subject_hash: input.subjectHash,
        purposes: input.purposes,
        language: input.language ?? "English",
        action: input.action ?? "grant",
        notice_version: input.noticeVersion ?? 1,
      }),
    });
    const data = (await res.json().catch(() => ({}))) as { error?: string };
    if (!res.ok) {
      return { ok: false, error: data.error || `HTTP ${res.status}` };
    }
    return { ok: true };
  }

  async withdrawConsent(subjectHash: string, purposes: string[]) {
    return this.logConsent({
      subjectHash,
      purposes,
      action: "withdraw",
    });
  }
}
