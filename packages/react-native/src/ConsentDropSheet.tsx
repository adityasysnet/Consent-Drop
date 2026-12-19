import React, { useEffect, useState } from "react";
import {
  Modal,
  View,
  Text,
  TouchableOpacity,
  Switch,
  ScrollView,
  StyleSheet,
  Share,
  Linking,
} from "react-native";
import { ConsentDropClient } from "./index";

const TRANSLATIONS: Record<
  string,
  { title: string; subtitle: (b: string) => string; save: string; close: string }
> = {
  English: {
    title: "Your Data, Your Choice",
    subtitle: (b) =>
      `${b} requests your consent for the purposes below. No options are pre-selected.`,
    save: "Save Preferences",
    close: "Close",
  },
  Hindi: {
    title: "आपका डेटा, आपकी पसंद",
    subtitle: (b) =>
      `${b} नीचे दिए उद्देश्यों के लिए आपकी सहमति चाहता है। कोई विकल्प पहले से चुना नहीं गया है।`,
    save: "सहमति सहेजें",
    close: "बंद करें",
  },
  Kannada: {
    title: "ನಿಮ್ಮ ಡೇಟಾ, ನಿಮ್ಮ ಆಯ್ಕೆ",
    subtitle: (b) =>
      `${b} ಕೆಳಗಿನ ಉದ್ದೇಶಗಳಿಗಾಗಿ ನಿಮ್ಮ ಸಮ್ಮತಿಯನ್ನು ಕೋರುತ್ತದೆ. ಯಾವುದೇ ಆಯ್ಕೆಯನ್ನು ಮೊದಲೇ ಗುರುತಿಸಲಾಗಿಲ್ಲ.`,
    save: "ಆಯ್ಕೆಗಳನ್ನು ಉಳಿಸಿ",
    close: "ಮುಚ್ಚಿ",
  },
  Marathi: {
    title: "तुमचा डेटा, तुमची निवड",
    subtitle: (b) =>
      `${b} खालील उद्देशांसाठी तुमची संमती मागत आहे. कोणताही पर्याय आधीपासून निवडलेला नाही.`,
    save: "प्राधान्ये जतन करा",
    close: "बंद करा",
  },
  Tamil: {
    title: "உங்கள் தரவு, உங்கள் விருப்பம்",
    subtitle: (b) =>
      `${b} கீழ்க்கண்ட நோக்கங்களுக்காக உங்கள் சம்மதத்தைக் கோருகிறது. எந்தப் பெட்டியும் முன்பே தேர்ந்தெடுக்கப்படவில்லை.`,
    save: "விருப்பங்களைச் சேமி",
    close: "மூடு",
  },
  Telugu: {
    title: "మీ డేటా, మీ ఎంపిక",
    subtitle: (b) =>
      `${b} క్రింది ప్రయోజనాల కోసం మీ సమ్మతిని కోరుతోంది. ఏ ఎంపికలు ముందుగా ఎంచుకోబడలేదు.`,
    save: "ప్రాధాన్యతలను సేవ్ చేయండి",
    close: "మూసివేయండి",
  },
  Bengali: {
    title: "আপনার ডেটা, আপনার পছন্দ",
    subtitle: (b) =>
      `${b} নিচের উদ্দেশ্যগুলোর জন্য আপনার সম্মতি চাইছে। কোনো বিকল্প আগে থেকে নির্বাচিত নয়।`,
    save: "পছন্দ সংরক্ষণ করুন",
    close: "বন্ধ করুন",
  },
  Gujarati: {
    title: "તમારો ડેટા, તમારી પસંદગી",
    subtitle: (b) =>
      `${b} નીચેના હેતુઓ માટે તમારી સંમતિ માંગે છે. કોઈ વિકલ્પ પહેલેથી પસંદ કરેલ નથી.`,
    save: "પસંદગીઓ સાચવો",
    close: "બંદ કરો",
  },
  Malayalam: {
    title: "നിങ്ങളുടെ ഡാറ്റ, നിങ്ങളുടെ ഇഷ്ടം",
    subtitle: (b) =>
      `${b} താഴെ പറയുന്ന ആവശ്യങ്ങൾക്കായി നിങ്ങളുടെ സമ്മതം അഭ്യർത്ഥിക്കുന്നു. ഒന്നും മുൻകൂട്ടി തിരഞ്ഞെടുത്തിട്ടില്ല.`,
    save: "സേവ് ചെയ്യുക",
    close: "അടയ്ക്കുക",
  },
  Punjabi: {
    title: "ਤੁਹਾਡਾ ਡੇਟਾ, ਤੁਹਾਡੀ ਪਸੰਦ",
    subtitle: (b) =>
      `${b} ਹੇਠਾਂ ਦਿੱਤੇ ਉਦੇਸ਼ਾਂ ਲਈ ਤੁਹਾਡੀ ਸਹਿਮਤੀ ਮੰਗਦਾ ਹੈ। ਕੋਈ ਵੀ ਵਿਕਲਪ ਪਹਿਲਾਂ ਤੋਂ ਚੁਣਿਆ ਨਹੀਂ ਗਿਆ ਹੈ।`,
    save: "ਤਰਜੀਹਾਂ ਸੇਵ ਕਰੋ",
    close: "ਬੰਦ ਕਰੋ",
  },
  Odia: {
    title: "ଆପଣଙ୍କ ଡାଟା, ଆପଣଙ୍କ ପସନ୍ଦ",
    subtitle: (b) =>
      `${b} ନିମ୍ନଲିଖିତ ଉଦ୍ଦେଶ୍ୟଗୁଡ଼ିକ ପାଇଁ ଆପଣଙ୍କ ସମ୍ମତି ଅନୁରୋଧ କରୁଛି। କୌଣସି ବିକଳ୍ପ ପୂର୍ବରୁ ଚୟନ କରାଯାଇନାହିଁ।`,
    save: "ପସନ୍ଦ ସଞ୍ଚୟ କରନ୍ତୁ",
    close: "ବନ୍ଦ କରନ୍ତୁ",
  },
  Urdu: {
    title: "آپ کا ڈیٹا، آپ کی مرضی",
    subtitle: (b) =>
      `${b} درج ذیل مقاصد کے لیے آپ کی رضامندی چاہتا ہے۔ کوئی بھی خانہ پہلے سے منتخب نہیں ہے۔`,
    save: "ترجیحات محفوظ کریں",
    close: "بند کریں",
  },
  Assamese: {
    title: "আপোনাৰ ডেটা, আপোনাৰ পছন্দ",
    subtitle: (b) =>
      `${b} তলৰ উদ্দেশ্যসমূহৰ বাবে আপোনাৰ সন্মতি বিচাৰিছে। কোনো বিকল্প আগতীয়াকৈ বাছনি কৰা হোৱা নাই।`,
    save: "পছন্দসমূহ সংৰক্ষণ কৰক",
    close: "বন্ধ কৰক",
  },
  Bodo: {
    title: "नोंथांनि डेटा, नोंथांनि सायख'नाय",
    subtitle: (b) =>
      `${b} गाहायनि थांखिफोरनि थाखाय नोंथांनि गनायथि बिदों। जेबो सायख'नाय सिगांनिफ्राय सायख'जानाय नङा।`,
    save: "सायख'नायफोरखौ थि खालाम",
    close: "बन्द खालाम",
  },
  Dogri: {
    title: "तुंदा डेटा, तुंदी पसंद",
    subtitle: (b) =>
      `${b} हेठ दित्ते गेदे उद्देश्यों लेई तुंदी सहमति मंगदा ऐ। कोई बी विकल्प पैह्लें थमां चुनेआ दा नेईं ऐ।`,
    save: "पसंद सेव करो",
    close: "बंद करो",
  },
  Kashmiri: {
    title: "تُہند ڈیٹا، تُہند پسند",
    subtitle: (b) =>
      `${b} چھُ یِمن مقصدن خٲطرٕ تُہنزِ رضا مندی مَنگان۔ کانٛہہ تہِ متبادل چھُ نہٕ گۄڈٕے ژارنہٕ آمُت۔`,
    save: "ترجیحات محفوظ کٔرِو",
    close: "بند کٔرِو",
  },
  Konkani: {
    title: "तुमचो डेटा, तुमची निवड",
    subtitle: (b) =>
      `${b} सकयल्या हेतूंखातीर तुमची संमती मागता. खंयचोच पर्याय आदींच निवडिल्लो ना.`,
    save: "पसंती साठयात",
    close: "बंद करात",
  },
  Maithili: {
    title: "अहाँक डेटा, अहाँक पसंद",
    subtitle: (b) =>
      `${b} नीचाँ देल गेल उद्देश्यक लेल अहाँक सहमति चाहैत अछि। कोनो विकल्प पहिने सँ चुनल नहि अछि।`,
    save: "पसंद सहेजू",
    close: "बंद करू",
  },
  Manipuri: {
    title: "নহাক্কী দেতা, নহাক্কী অপাম্বা",
    subtitle: (b) =>
      `${b} না মখাগী পান্দমশিং অসিগীদমক নহাক্কী অয়াবা পীনবা হায়জরি। হান্নদগী খনবা অমত্তা য়াওদে।`,
    save: "অপাম্বশিং সেভ তৌ",
    close: "লোইশিল্লো",
  },
  Nepali: {
    title: "तपाईंको डेटा, तपाईंको छनोट",
    subtitle: (b) =>
      `${b} ले निम्न उद्देश्यहरूका लागि तपाईंको सहमति अनुरोध गर्दछ। कुनै पनि विकल्प पहिले नै छानिएको छैन।`,
    save: "प्राथमिकताहरू सुरक्षित गर्नुहोस्",
    close: "बन्द गर्नुहोस्",
  },
  Sanskrit: {
    title: "भवतः दत्तांशः, भवतः विकल्पः",
    subtitle: (b) =>
      `${b} अधोलिखितोद्देश्येभ्यः भवतः सम्मतिं प्रार्थयते। कोऽपि विकल्पः पूर्वं न चितः।`,
    save: "विकल्पान् रक्षतु",
    close: "पिदधातु",
  },
  Santali: {
    title: "ᱟᱢᱟᱜ ᱰᱮᱴᱟ, ᱟᱢᱟᱜ ᱵᱟᱪᱷᱟᱣ",
    subtitle: (b) =>
      `${b} ᱞᱟᱛᱟᱨ ᱨᱮ ᱚᱞ ᱟᱠᱟᱱ ᱩᱫᱤᱥᱟᱹ ᱠᱚ ᱞᱟᱹᱜᱤᱫ ᱟᱢᱟᱜ ᱥᱟᱹᱦᱤᱛ ᱮ ᱠᱷᱚᱡᱚᱜ ᱠᱟᱱᱟ᱾ ᱡᱟᱦᱟᱱ ᱵᱟᱪᱷᱟᱣ ᱢᱟᱬᱟᱝ ᱠᱷᱚᱱ ᱵᱟᱝ ᱵᱟᱪᱷᱟᱣ ᱟᱠᱟᱱᱟ᱾`,
    save: "ᱵᱟᱪᱷᱟᱣ ᱥᱟᱧᱪᱟᱣ ᱢᱮ",
    close: "ᱵᱚᱱᱫᱚᱭ ᱢᱮ",
  },
  Sindhi: {
    title: "توهان جو ڊيٽا، توهان جي مرضي",
    subtitle: (b) =>
      `${b} هيٺين مقصدن لاءِ توهان جي رضامندي گهري ٿو. ڪو به آپشن اڳواٽ چونڊيل ناهي.`,
    save: "ترجيحات محفوظ ڪريو",
    close: "بند ڪريو",
  },
};

export interface ConsentDropSheetProps {
  visible: boolean;
  siteKey: string;
  appId?: string;
  businessName?: string;
  subjectHash?: string;
  purposes?: string[];
  initialPurposes?: string[];
  language?: string;
  cdnUrl?: string;
  onSaved?: (selectedPurposes: string[]) => void;
  onClose?: () => void;
}

export function ConsentDropSheet({
  visible,
  siteKey,
  appId,
  businessName: propBusinessName,
  subjectHash: propSubjectHash,
  purposes: propPurposes,
  initialPurposes,
  language = "English",
  cdnUrl = "https://consentdrop-cdn.gstmaker.com",
  onSaved,
  onClose,
}: ConsentDropSheetProps) {
  const [businessName, setBusinessName] = useState(propBusinessName || "This App");
  const [purposes, setPurposes] = useState<string[]>(
    propPurposes || ["Order Fulfillment", "Analytics", "Marketing"]
  );
  const [languages, setLanguages] = useState<string[]>(["English"]);
  const [activeLang, setActiveLang] = useState<string>(language);
  const [noticeVersion, setNoticeVersion] = useState(1);
  const [showBranding, setShowBranding] = useState(true);
  // DPDP Rule 3: No boxes pre-ticked by default unless restored from initialPurposes
  const [selected, setSelected] = useState<Record<string, boolean>>(() => {
    const init: Record<string, boolean> = {};
    for (const p of initialPurposes ?? []) init[p] = true;
    return init;
  });
  const [saving, setSaving] = useState(false);
  const [saveError, setSaveError] = useState<string | null>(null);
  const [langMenuOpen, setLangMenuOpen] = useState(false);
  const [receipt, setReceipt] = useState<{
    subjectHash: string;
    language: string;
    purposes: string[];
    noticeVersion: number;
    timestamp: string;
  } | null>(null);

  useEffect(() => {
    if (!visible || !siteKey) return;
    let active = true;
    fetch(`${cdnUrl}/configs/${encodeURIComponent(siteKey)}.json`)
      .then((r) => (r.ok ? r.json() : null))
      .then((cfg) => {
        if (!active || !cfg) return;
        if (!propBusinessName && cfg.businessName) setBusinessName(cfg.businessName);
        if (!propPurposes && Array.isArray(cfg.purposes) && cfg.purposes.length > 0) {
          setPurposes(cfg.purposes);
        }
        if (Array.isArray(cfg.languages) && cfg.languages.length > 0) {
          setLanguages(cfg.languages);
        }
        if (typeof cfg.noticeVersion === "number") setNoticeVersion(cfg.noticeVersion);
        if (typeof cfg.showBranding === "boolean") setShowBranding(cfg.showBranding);
      })
      .catch(() => {});
    return () => {
      active = false;
    };
  }, [visible, siteKey, cdnUrl, propBusinessName, propPurposes]);

  function togglePurpose(purpose: string) {
    setSelected((prev) => ({ ...prev, [purpose]: !prev[purpose] }));
  }

  async function handleSave() {
    setSaving(true);
    setSaveError(null);
    try {
      const chosen = purposes.filter((p) => selected[p]);
      const client = new ConsentDropClient({ siteKey, appId });
      const anonId =
        propSubjectHash || `anon_${Math.random().toString(36).slice(2, 12)}`;
      const result = await client.logConsent({
        subjectHash: anonId,
        purposes: chosen,
        language: activeLang,
        noticeVersion,
        action: chosen.length > 0 ? "granted" : "withdrawn",
      });
      if (!result.ok) {
        setSaveError(result.error || "Unable to save consent preferences. Please retry.");
        return;
      }
      onSaved?.(chosen);
      setReceipt({
        subjectHash: anonId,
        language: activeLang,
        purposes: chosen,
        noticeVersion,
        timestamp: new Date().toLocaleString("en-IN", {
          day: "2-digit",
          month: "short",
          year: "numeric",
          hour: "2-digit",
          minute: "2-digit",
          hour12: true,
        }),
      });
    } finally {
      setSaving(false);
    }
  }

  const tr = Object.prototype.hasOwnProperty.call(TRANSLATIONS, activeLang)
    ? TRANSLATIONS[activeLang]
    : TRANSLATIONS.English;

  return (
    <Modal visible={visible} transparent animationType="slide" onRequestClose={onClose}>
      <View style={styles.backdrop}>
        <View style={styles.sheet}>
          <View style={styles.header}>
            <Text style={styles.badge}>DPDP ACT, 2023</Text>
            <View style={{ flexDirection: "row", alignItems: "center", gap: 10 }}>
              {languages.length > 1 && (
                <TouchableOpacity
                  onPress={() => setLangMenuOpen((v) => !v)}
                  style={styles.langPill}
                >
                  <Text style={styles.langText}>{activeLang} ▾</Text>
                </TouchableOpacity>
              )}
              {onClose && (
                <TouchableOpacity onPress={onClose}>
                  <Text style={styles.closeText}>{tr.close}</Text>
                </TouchableOpacity>
              )}
            </View>
          </View>

          {langMenuOpen && languages.length > 1 && (
            <ScrollView style={styles.langDropdown} nestedScrollEnabled>
              {languages.map((lang) => (
                <TouchableOpacity
                  key={lang}
                  onPress={() => {
                    setActiveLang(lang);
                    setLangMenuOpen(false);
                  }}
                  style={[
                    styles.langOption,
                    activeLang === lang && styles.langOptionActive,
                  ]}
                >
                  <Text
                    style={[
                      styles.langText,
                      activeLang === lang && styles.langTextActive,
                    ]}
                  >
                    {lang}
                  </Text>
                </TouchableOpacity>
              ))}
            </ScrollView>
          )}

          {receipt ? (
            <View style={{ marginBottom: 8 }}>
              <Text style={styles.title}>Consent Receipt Saved</Text>
              <Text style={styles.subtitle}>
                ID: {receipt.subjectHash} • {receipt.language} • v{receipt.noticeVersion}
                {"\n"}Purposes: {receipt.purposes.join(", ") || "None (Withdrawn)"}
                {"\n"}Time: {receipt.timestamp}
              </Text>
              <TouchableOpacity
                style={styles.button}
                onPress={() => {
                  void Share.share({
                    message: JSON.stringify(receipt, null, 2),
                    title: "ConsentDrop Receipt",
                  });
                }}
              >
                <Text style={styles.buttonText}>Share / Save Receipt (JSON)</Text>
              </TouchableOpacity>
              {onClose && (
                <TouchableOpacity
                  style={{ marginTop: 10, alignItems: "center", paddingVertical: 8 }}
                  onPress={() => {
                    setReceipt(null);
                    onClose();
                  }}
                >
                  <Text style={styles.closeText}>Done</Text>
                </TouchableOpacity>
              )}
            </View>
          ) : (
            <>
              <Text style={styles.title}>{tr.title}</Text>
          <Text style={styles.subtitle}>
            {tr.subtitle(businessName)}
          </Text>

          <ScrollView style={styles.list}>
            {purposes.map((purpose) => (
              <View key={purpose} style={styles.row}>
                <Text style={styles.purposeText}>{purpose}</Text>
                <Switch
                  value={Boolean(selected[purpose])}
                  onValueChange={() => togglePurpose(purpose)}
                  trackColor={{ false: "#174D38", true: "#5EBE97" }}
                  thumbColor="#D6F7E8"
                />
              </View>
            ))}
          </ScrollView>

          {saveError && (
            <Text style={{ color: "#FCA5A5", fontSize: 12, marginBottom: 10 }}>
              {saveError}
            </Text>
          )}
          <TouchableOpacity
            style={[styles.button, saving && styles.buttonDisabled]}
            onPress={handleSave}
            disabled={saving}
          >
            <Text style={styles.buttonText}>
              {saving ? "Saving..." : tr.save}
            </Text>
          </TouchableOpacity>
          <View style={styles.footerRow}>
            <TouchableOpacity
              onPress={() =>
                Linking.openURL(
                  `https://consentdrop.gstmaker.com/privacy/${encodeURIComponent(
                    appId || ""
                  )}`
                )
              }
            >
              <Text style={styles.manageDataText}>Manage Data</Text>
            </TouchableOpacity>
            {showBranding && (
              <Text style={styles.branding}>Powered by ConsentDrop</Text>
            )}
          </View>
            </>
          )}
        </View>
      </View>
    </Modal>
  );
}

const styles = StyleSheet.create({
  backdrop: {
    flex: 1,
    justifyContent: "flex-end",
    backgroundColor: "rgba(0, 0, 0, 0.6)",
  },
  sheet: {
    backgroundColor: "#071D16",
    borderTopLeftRadius: 24,
    borderTopRightRadius: 24,
    borderWidth: 1,
    borderColor: "rgba(94, 190, 151, 0.3)",
    padding: 20,
    maxHeight: "80%",
  },
  header: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
    marginBottom: 10,
  },
  badge: {
    color: "#5EBE97",
    fontSize: 11,
    fontWeight: "700",
    letterSpacing: 0.8,
  },
  closeText: {
    color: "rgba(214, 247, 232, 0.7)",
    fontSize: 13,
  },
  title: {
    color: "#D6F7E8",
    fontSize: 18,
    fontWeight: "700",
    marginBottom: 6,
  },
  subtitle: {
    color: "rgba(214, 247, 232, 0.75)",
    fontSize: 13,
    lineHeight: 18,
    marginBottom: 14,
  },
  list: {
    marginBottom: 16,
  },
  row: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
    paddingVertical: 10,
    borderBottomWidth: 1,
    borderBottomColor: "rgba(94, 190, 151, 0.15)",
  },
  purposeText: {
    color: "#D6F7E8",
    fontSize: 14,
    fontWeight: "500",
    flex: 1,
    paddingRight: 12,
  },
  button: {
    backgroundColor: "#5EBE97",
    borderRadius: 12,
    paddingVertical: 14,
    alignItems: "center",
  },
  buttonDisabled: {
    opacity: 0.6,
  },
  buttonText: {
    color: "#071D16",
    fontSize: 14,
    fontWeight: "700",
  },
  langRow: {
    flexGrow: 0,
    marginBottom: 12,
  },
  langPill: {
    borderWidth: 1,
    borderColor: "rgba(94, 190, 151, 0.35)",
    borderRadius: 999,
    paddingHorizontal: 12,
    paddingVertical: 5,
    marginRight: 8,
  },
  langPillActive: {
    backgroundColor: "#5EBE97",
    borderColor: "#5EBE97",
  },
  langText: {
    color: "#D6F7E8",
    fontSize: 12,
    fontWeight: "500",
  },
  langTextActive: {
    color: "#071D16",
    fontWeight: "700",
  },
  branding: {
    textAlign: "center",
    color: "rgba(214, 247, 232, 0.5)",
    fontSize: 11,
  },
  footerRow: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
    marginTop: 12,
  },
  manageDataText: {
    color: "#5EBE97",
    fontSize: 12,
    textDecorationLine: "underline",
  },
  langDropdown: {
    maxHeight: 180,
    backgroundColor: "#0B2920",
    borderRadius: 12,
    borderWidth: 1,
    borderColor: "rgba(94, 190, 151, 0.3)",
    marginBottom: 12,
    paddingVertical: 4,
  },
  langOption: {
    paddingHorizontal: 14,
    paddingVertical: 9,
  },
  langOptionActive: {
    backgroundColor: "#5EBE97",
  },
});
