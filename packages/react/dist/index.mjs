"use client";

// src/index.tsx
import { useEffect, useState } from "react";
function ConsentDropWidget({
  siteKey,
  cdnUrl,
  endpoint,
  widgetUrl = "https://consentdrop.gstmaker.com/widget.js"
}) {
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
function useConsentDrop() {
  const [state, setState] = useState(null);
  useEffect(() => {
    function onUpdate(e) {
      const detail = e.detail;
      if (detail) setState(detail);
    }
    window.addEventListener("consentdrop:updated", onUpdate);
    return () => window.removeEventListener("consentdrop:updated", onUpdate);
  }, []);
  return state;
}
export {
  ConsentDropWidget,
  useConsentDrop
};
