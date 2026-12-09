"use strict";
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
  ConsentDropClient: () => ConsentDropClient
});
module.exports = __toCommonJS(index_exports);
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
// Annotate the CommonJS export names for ESM import in node:
0 && (module.exports = {
  ConsentDropClient
});
