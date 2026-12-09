"use client";

import { useEffect, useState } from "react";

export interface ConsentDropWidgetProps {
  siteKey: string;
  cdnUrl?: string;
  endpoint?: string;
  widgetUrl?: string;
}

export interface ConsentState {
  purposes: string[];
  noticeVersion: number;
  action?: string;
}

export function ConsentDropWidget({
  siteKey,
  cdnUrl,
  endpoint,
  widgetUrl = "https://consentdrop.gstmaker.com/widget.js",
}: ConsentDropWidgetProps) {
  useEffect(() => {
    if (!siteKey || typeof document === "undefined") return;

    const existing = document.querySelector(
      `script[data-site-key="${siteKey}"]`
    );
    if (existing) return;

    const script = document.createElement("script");
    script.src = widgetUrl;
    script.defer = true;
    script.setAttribute("data-site-key", siteKey);
    if (cdnUrl) script.setAttribute("data-cdn-url", cdnUrl);
    if (endpoint) script.setAttribute("data-endpoint", endpoint);
    document.body.appendChild(script);
  }, [siteKey, cdnUrl, endpoint, widgetUrl]);

  return null;
}

export function useConsentDrop(): ConsentState | null {
  const [state, setState] = useState<ConsentState | null>(null);

  useEffect(() => {
    function onUpdate(e: Event) {
      const detail = (e as CustomEvent<ConsentState>).detail;
      if (detail) setState(detail);
    }
    window.addEventListener("consentdrop:updated", onUpdate);
    return () => window.removeEventListener("consentdrop:updated", onUpdate);
  }, []);

  return state;
}
