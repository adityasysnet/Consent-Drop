interface ConsentDropConfig {
    siteKey: string;
    endpoint?: string;
}
interface LogConsentInput {
    subjectHash: string;
    purposes: string[];
    language?: string;
    action?: "grant" | "withdraw";
    noticeVersion?: number;
}
declare class ConsentDropClient {
    private siteKey;
    private endpoint;
    constructor(config: ConsentDropConfig);
    logConsent(input: LogConsentInput): Promise<{
        ok: boolean;
        error?: string;
    }>;
    withdrawConsent(subjectHash: string, purposes: string[]): Promise<{
        ok: boolean;
        error?: string;
    }>;
}

export { ConsentDropClient, type ConsentDropConfig, type LogConsentInput };
