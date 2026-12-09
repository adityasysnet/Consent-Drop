"use strict";
"use client";
var __defProp = Object.defineProperty;
var __getOwnPropDesc = Object.getOwnPropertyDescriptor;
var __getOwnPropNames = Object.getOwnPropertyNames;
var __hasOwnProp = Object.prototype.hasOwnProperty;
var __export = (target, all) => {
  for (var name in all)
    __defProp(target, name, { get: all[name], enumerable: true });
};
var __copyProps = (to, from, except, desc) => {
  if (from && typeof from === "object" || typeof from === "function") {
    for (let key of __getOwnPropNames(from))
      if (!__hasOwnProp.call(to, key) && key !== except)
        __defProp(to, key, { get: () => from[key], enumerable: !(desc = __getOwnPropDesc(from, key)) || desc.enumerable });
  }
  return to;
};
var __toCommonJS = (mod) => __copyProps(__defProp({}, "__esModule", { value: true }), mod);

// src/index.tsx
var index_exports = {};
__export(index_exports, {
  ConsentDropWidget: () => ConsentDropWidget,
  useConsentDrop: () => useConsentDrop
});
module.exports = __toCommonJS(index_exports);
var import_react = require("react");
function ConsentDropWidget({
  siteKey,
  cdnUrl,
  endpoint,
  widgetUrl = "https://consentdrop.gstmaker.com/widget.js"
}) {
  (0, import_react.useEffect)(() => {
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
  const [state, setState] = (0, import_react.useState)(null);
  (0, import_react.useEffect)(() => {
    function onUpdate(e) {
      const detail = e.detail;
      if (detail) setState(detail);
    }
    window.addEventListener("consentdrop:updated", onUpdate);
    return () => window.removeEventListener("consentdrop:updated", onUpdate);
  }, []);
  return state;
}
// Annotate the CommonJS export names for ESM import in node:
0 && (module.exports = {
  ConsentDropWidget,
  useConsentDrop
});
