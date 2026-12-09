interface ConsentDropWidgetProps {
    siteKey: string;
    cdnUrl?: string;
    endpoint?: string;
    widgetUrl?: string;
}
interface ConsentState {
    purposes: string[];
    noticeVersion: number;
    action?: string;
}
declare function ConsentDropWidget({ siteKey, cdnUrl, endpoint, widgetUrl, }: ConsentDropWidgetProps): null;
declare function useConsentDrop(): ConsentState | null;

export { ConsentDropWidget, type ConsentDropWidgetProps, type ConsentState, useConsentDrop };
