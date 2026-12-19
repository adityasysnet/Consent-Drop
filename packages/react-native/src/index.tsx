export interface ConsentDropConfig {
  siteKey: string;
  appId?: string;
  endpoint?: string;
}

export interface LogConsentInput {
  subjectHash: string;
  purposes: string[];
  language?: string;
  action?: "granted" | "withdrawn" | "grant" | "withdraw";
  noticeVersion?: number;
}

export class ConsentDropClient {
  private siteKey: string;
  private appId?: string;
  private endpoint: string;

  constructor(config: ConsentDropConfig) {
    this.siteKey = config.siteKey;
    this.appId = config.appId;
    this.endpoint =
      config.endpoint ??
      "https://afnlmsygvgzyonshnxey.supabase.co/functions/v1/log-consent";
  }

  async logConsent(input: LogConsentInput): Promise<{ ok: boolean; error?: string }> {
    const headers: Record<string, string> = { "Content-Type": "application/json" };
    if (this.appId) headers["X-App-Id"] = this.appId;

    const normalizedAction =
      input.action === "withdraw" || input.action === "withdrawn"
        ? "withdrawn"
        : "granted";

    try {
      const res = await fetch(this.endpoint, {
        method: "POST",
        headers,
        body: JSON.stringify({
          site_key: this.siteKey,
          subject_hash: input.subjectHash,
          purposes: input.purposes,
          language: input.language ?? "English",
          action: normalizedAction,
          notice_version: input.noticeVersion ?? 1,
        }),
      });
      const data = (await res.json().catch(() => ({}))) as { error?: string };
      if (!res.ok) {
        return { ok: false, error: data.error || `HTTP ${res.status}` };
      }
      return { ok: true };
    } catch {
      return { ok: false, error: "Network error. Please try again." };
    }
  }

  async withdrawConsent(subjectHash: string, purposes: string[]) {
    return this.logConsent({
      subjectHash,
      purposes,
      action: "withdrawn",
    });
  }
}

export { ConsentDropSheet, type ConsentDropSheetProps } from "./ConsentDropSheet";
