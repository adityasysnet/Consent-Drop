import 'dart:convert';
import 'dart:math';
import 'package:flutter/material.dart';
import 'package:flutter/services.dart';
import 'package:http/http.dart' as http;
import 'consentdrop.dart';

const Map<String, Map<String, String>> _cdTranslations = {
  'English': {
    'title': 'Your Data, Your Choice',
    'subtitle': 'requests your consent for the purposes below. No options are pre-selected.',
    'save': 'Save Preferences',
  },
  'Hindi': {
    'title': 'आपका डेटा, आपकी पसंद',
    'subtitle': 'नीचे दिए उद्देश्यों के लिए आपकी सहमति चाहता है। कोई विकल्प पहले से चुना नहीं गया है।',
    'save': 'सहमति सहेजें',
  },
  'Kannada': {
    'title': 'ನಿಮ್ಮ ಡೇಟಾ, ನಿಮ್ಮ ಆಯ್ಕೆ',
    'subtitle': 'ಕೆಳಗಿನ ಉದ್ದೇಶಗಳಿಗಾಗಿ ನಿಮ್ಮ ಸಮ್ಮತಿಯನ್ನು ಕೋರುತ್ತದೆ. ಯಾವುದೇ ಆಯ್ಕೆಯನ್ನು ಮೊದಲೇ ಗುರುತಿಸಲಾಗಿಲ್ಲ.',
    'save': 'ಆಯ್ಕೆಗಳನ್ನು ಉಳಿಸಿ',
  },
  'Marathi': {
    'title': 'तुमचा डेटा, तुमची निवड',
    'subtitle': 'खालील उद्देशांसाठी तुमची संमती मागत आहे. कोणताही पर्याय आधीपासून निवडलेला नाही.',
    'save': 'प्राधान्ये जतन करा',
  },
  'Tamil': {
    'title': 'உங்கள் தரவு, உங்கள் விருப்பம்',
    'subtitle': 'கீழ்க்கண்ட நோக்கங்களுக்காக உங்கள் சம்மதத்தைக் கோருகிறது. எந்தப் பெட்டியும் முன்பே தேர்ந்தெடுக்கப்படவில்லை.',
    'save': 'விருப்பங்களைச் சேமி',
  },
  'Telugu': {
    'title': 'మీ డేటా, మీ ఎంపిక',
    'subtitle': 'క్రింది ప్రయోజనాల కోసం మీ సమ్మతిని కోరుతోంది. ఏ ఎంపికలు ముందుగా ఎంచుకోబడలేదు.',
    'save': 'ప్రాధాన్యతలను సేవ్ చేయండి',
  },
  'Bengali': {
    'title': 'আপনার ডেটা, আপনার পছন্দ',
    'subtitle': 'নিচের উদ্দেশ্যগুলোর জন্য আপনার সম্মতি চাইছে। কোনো বিকল্প আগে থেকে নির্বাচিত নয়।',
    'save': 'পছন্দ সংরক্ষণ করুন',
  },
  'Gujarati': {
    'title': 'તમારો ડેટા, તમારી પસંદગી',
    'subtitle': 'નીચેના હેતુઓ માટે તમારી સંમતિ માંગે છે. કોઈ વિકલ્પ પહેલેથી પસંદ કરેલ નથી.',
    'save': 'પસંદગીઓ સાચવો',
  },
  'Malayalam': {
    'title': 'നിങ്ങളുടെ ഡാറ്റ, നിങ്ങളുടെ ഇഷ്ടം',
    'subtitle': 'താഴെ പറയുന്ന ആവശ്യങ്ങൾക്കായി നിങ്ങളുടെ സമ്മതം അഭ്യർത്ഥിക്കുന്നു. ഒന്നും മുൻകൂട്ടി തിരഞ്ഞെടുത്തിട്ടില്ല.',
    'save': 'സേവ് ചെയ്യുക',
  },
  'Punjabi': {
    'title': 'ਤੁਹਾਡਾ ਡੇਟਾ, ਤੁਹਾਡੀ ਪਸੰਦ',
    'subtitle': 'ਹੇਠਾਂ ਦਿੱਤੇ ਉਦੇਸ਼ਾਂ ਲਈ ਤੁਹਾਡੀ ਸਹਿਮਤੀ ਮੰਗਦਾ ਹੈ। ਕੋਈ ਵੀ ਵਿਕਲਪ ਪਹਿਲਾਂ ਤੋਂ ਚੁਣਿਆ ਨਹੀਂ ਗਿਆ ਹੈ।',
    'save': 'ਤਰਜੀਹਾਂ ਸੇਵ ਕਰੋ',
  },
  'Odia': {
    'title': 'ଆପଣଙ୍କ ଡାଟା, ଆପଣଙ୍କ ପସନ୍ଦ',
    'subtitle': 'ନିମ୍ନଲିଖିତ ଉଦ୍ଦେଶ୍ୟଗୁଡ଼ିକ ପାଇଁ ଆପଣଙ୍କ ସମ୍ମତି ଅନୁରୋଧ କରୁଛି। କୌଣସି ବିକଳ୍ପ ପୂର୍ବରୁ ଚୟନ କରାଯାଇନାହିଁ।',
    'save': 'ପସନ୍ଦ ସଞ୍ଚୟ କରନ୍ତୁ',
  },
  'Urdu': {
    'title': 'آپ کا ڈیٹا، آپ کی مرضی',
    'subtitle': 'درج ذیل مقاصد کے لیے آپ کی رضامندی چاہتا ہے۔ کوئی بھی خانہ پہلے سے منتخب نہیں ہے۔',
    'save': 'ترجیحات محفوظ کریں',
  },
  'Assamese': {
    'title': 'আপোনাৰ ডেটা, আপোনাৰ পছন্দ',
    'subtitle': 'তলৰ উদ্দেশ্যসমূহৰ বাবে আপোনাৰ সন্মতি বিচাৰিছে। কোনো বিকল্প আগতীয়াকৈ বাছনি কৰা হোৱা নাই।',
    'save': 'পছন্দসমূহ সংৰক্ষণ কৰক',
  },
  'Bodo': {
    'title': "नोंथांनि डेटा, नोंथांनि सायख'नाय",
    'subtitle': "गाहायनि थांखिफोरनि थाखाय नोंथांनि गनायथि बिदों। जेबो सायख'नाय सिगांनिफ्राय सायख'जानाय नङा।",
    'save': "सायख'नायफोरखौ थि खालाम",
  },
  'Dogri': {
    'title': 'तुंदा डेटा, तुंदी पसंद',
    'subtitle': 'हेठ दित्ते गेदे उद्देश्यों लेई तुंदी सहमति मंगदा ऐ। कोई बी विकल्प पैह्लें थमां चुनेआ दा नेईं ऐ।',
    'save': 'पसंद सेव करो',
  },
  'Kashmiri': {
    'title': 'تُہند ڈیٹا، تُہند پسند',
    'subtitle': 'چھُ یِمن مقصدن خٲطرٕ تُہنزِ رضا مندی مَنگان۔ کانٛہہ تہِ متبادل چھُ نہٕ گۄڈٕے ژارنہٕ آمُت۔',
    'save': 'ترجیحات محفوظ کٔرِو',
  },
  'Konkani': {
    'title': 'तुमचो डेटा, तुमची निवड',
    'subtitle': 'सकयल्या हेतूंखातीर तुमची संमती मागता. खंयचोच पर्याय आदींच निवडिल्लो ना.',
    'save': 'पसंती साठयात',
  },
  'Maithili': {
    'title': 'अहाँक डेटा, अहाँक पसंद',
    'subtitle': 'नीचाँ देल गेल उद्देश्यक लेल अहाँक सहमति चाहैत अछि। कोनो विकल्प पहिने सँ चुनल नहि अछि।',
    'save': 'पसंद सहेजू',
  },
  'Manipuri': {
    'title': 'নহাক্কী দেতা, নহাক্কী অপাম্বা',
    'subtitle': 'না মখাগী পান্দমশিং অসিগীদমক নহাক্কী অয়াবা পীনবা হায়জরি। হান্নদগী খনবা অমত্তা য়াওদে।',
    'save': 'অপাম্বশিং সেভ তৌ',
  },
  'Nepali': {
    'title': 'तपाईंको डेटा, तपाईंको छनोट',
    'subtitle': 'ले निम्न उद्देश्यहरूका लागि तपाईंको सहमति अनुरोध गर्दछ। कुनै पनि विकल्प पहिले नै छानिएको छैन।',
    'save': 'प्राथमिकताहरू सुरक्षित गर्नुहोस्',
  },
  'Sanskrit': {
    'title': 'भवतः दत्तांशः, भवतः विकल्पः',
    'subtitle': 'अधोलिखितोद्देश्येभ्यः भवतः सम्मतिं प्रार्थयते। कोऽपि विकल्पः पूर्वं न चितः।',
    'save': 'विकल्पान् रक्षतु',
  },
  'Santali': {
    'title': 'ᱟᱢᱟᱜ ᱰᱮᱴᱟ, ᱟᱢᱟᱜ ᱵᱟᱪᱷᱟᱣ',
    'subtitle': 'ᱞᱟᱛᱟᱨ ᱨᱮ ᱚᱞ ᱟᱠᱟᱱ ᱩᱫᱤᱥᱟᱹ ᱠᱚ ᱞᱟᱹᱜᱤᱫ ᱟᱢᱟᱜ ᱥᱟᱹᱦᱤᱛ ᱮ ᱠᱷᱚᱡᱚᱜ ᱠᱟᱱᱟ᱾ ᱡᱟᱦᱟᱱ ᱵᱟᱪᱷᱟᱣ ᱢᱟᱬᱟᱝ ᱠᱷᱚᱱ ᱵᱟᱝ ᱵᱟᱪᱷᱟᱣ ᱟᱠᱟᱱᱟ᱾',
    'save': 'ᱵᱟᱪᱷᱟᱣ ᱥᱟᱧᱪᱟᱣ ᱢᱮ',
  },
  'Sindhi': {
    'title': 'توهان جو ڊيٽا، توهان جي مرضي',
    'subtitle': 'هيٺين مقصدن لاءِ توهان جي رضامندي گهري ٿو. ڪو به آپشن اڳواٽ چونڊيل ناهي.',
    'save': 'ترجيحات محفوظ ڪريو',
  },
};

Future<void> showConsentDropSheet({
  required BuildContext context,
  required String siteKey,
  String? businessName,
  String? subjectHash,
  String? appId,
  List<String>? purposes,
  List<String>? initialPurposes,
  String language = 'English',
  String cdnUrl = 'https://consentdrop-cdn.gstmaker.com',
  void Function(List<String> selectedPurposes)? onSaved,
}) async {
  var resolvedName = businessName ?? 'This App';
  var resolvedPurposes =
      purposes ?? const ['Order Fulfillment', 'Analytics', 'Marketing'];
  var resolvedLanguages = const ['English'];
  var activeLang = language;
  var noticeVersion = 1;
  var showBranding = true;

  try {
    final res = await http.get(
      Uri.parse('$cdnUrl/configs/${Uri.encodeComponent(siteKey)}.json'),
    );
    if (res.statusCode == 200) {
      final cfg = jsonDecode(res.body) as Map<String, dynamic>;
      if (businessName == null && cfg['businessName'] is String) {
        resolvedName = cfg['businessName'] as String;
      }
      if (purposes == null && cfg['purposes'] is List && (cfg['purposes'] as List).isNotEmpty) {
        resolvedPurposes = List<String>.from(cfg['purposes'] as List);
      }
      if (cfg['languages'] is List && (cfg['languages'] as List).isNotEmpty) {
        resolvedLanguages = List<String>.from(cfg['languages'] as List);
      }
      if (cfg['noticeVersion'] is int) {
        noticeVersion = cfg['noticeVersion'] as int;
      }
      if (cfg['showBranding'] is bool) {
        showBranding = cfg['showBranding'] as bool;
      }
    }
  } catch (_) {}

  // DPDP Rule 3: No boxes pre-ticked by default unless restored from initialPurposes
  final selected = <String, bool>{
    for (final p in resolvedPurposes) p: (initialPurposes ?? const []).contains(p),
  };
  var saving = false;
  Map<String, dynamic>? receipt;

  if (!context.mounted) return;
  await showModalBottomSheet<void>(
    context: context,
    isScrollControlled: true,
    backgroundColor: const Color(0xFF071D16),
    shape: const RoundedRectangleBorder(
      borderRadius: BorderRadius.vertical(top: Radius.circular(24)),
    ),
    builder: (ctx) {
      return StatefulBuilder(
        builder: (ctx, setState) {
          return Padding(
            padding: const EdgeInsets.fromLTRB(20, 16, 20, 28),
            child: Column(
              mainAxisSize: MainAxisSize.min,
              crossAxisAlignment: CrossAxisAlignment.start,
              children: [
                const Text(
                  'DPDP ACT, 2023',
                  style: TextStyle(
                    color: Color(0xFF5EBE97),
                    fontSize: 11,
                    fontWeight: FontWeight.w700,
                    letterSpacing: 0.8,
                  ),
                ),
                const SizedBox(height: 6),
                if (receipt != null) ...[
                  const Text(
                    'Consent Receipt Saved',
                    style: TextStyle(
                      color: Color(0xFFD6F7E8),
                      fontSize: 18,
                      fontWeight: FontWeight.w700,
                    ),
                  ),
                  const SizedBox(height: 8),
                  Text(
                    'ID: ${receipt!['subjectHash']} • ${receipt!['language']} • v${receipt!['noticeVersion']}\nPurposes: ${(receipt!['purposes'] as List).join(', ')}\nTime: ${receipt!['timestamp']}',
                    style: TextStyle(
                      color: const Color(0xFFD6F7E8).withValues(alpha: 0.75),
                      fontSize: 12,
                    ),
                  ),
                  const SizedBox(height: 14),
                  SizedBox(
                    width: double.infinity,
                    child: ElevatedButton(
                      style: ElevatedButton.styleFrom(
                        backgroundColor: const Color(0xFF5EBE97),
                        foregroundColor: const Color(0xFF071D16),
                        padding: const EdgeInsets.symmetric(vertical: 14),
                        shape: RoundedRectangleBorder(
                          borderRadius: BorderRadius.circular(12),
                        ),
                      ),
                      onPressed: () {
                        Clipboard.setData(
                          ClipboardData(text: jsonEncode(receipt)),
                        );
                        if (ctx.mounted) {
                          ScaffoldMessenger.of(ctx).showSnackBar(
                            const SnackBar(
                              content: Text('Consent receipt JSON copied!'),
                            ),
                          );
                        }
                      },
                      child: const Text(
                        'Copy Receipt (JSON)',
                        style: TextStyle(fontWeight: FontWeight.w700),
                      ),
                    ),
                  ),
                  const SizedBox(height: 8),
                  Center(
                    child: TextButton(
                      onPressed: () => Navigator.of(ctx).pop(),
                      child: const Text(
                        'Done',
                        style: TextStyle(color: Color(0xFFD6F7E8)),
                      ),
                    ),
                  ),
                ] else ...[
                  Text(
                    (_cdTranslations[activeLang] ?? _cdTranslations['English']!)['title']!,
                  style: const TextStyle(
                    color: Color(0xFFD6F7E8),
                    fontSize: 18,
                    fontWeight: FontWeight.w700,
                  ),
                ),
                const SizedBox(height: 6),
                Text(
                  '$resolvedName ${(_cdTranslations[activeLang] ?? _cdTranslations['English']!)['subtitle']!}',
                  style: TextStyle(
                    color: const Color(0xFFD6F7E8).withValues(alpha: 0.75),
                    fontSize: 13,
                  ),
                ),
                const SizedBox(height: 10),
                if (resolvedLanguages.length > 1)
                  Container(
                    padding: const EdgeInsets.symmetric(horizontal: 12),
                    decoration: BoxDecoration(
                      color: const Color(0xFF0B2920),
                      borderRadius: BorderRadius.circular(10),
                      border: Border.all(color: const Color(0xFF5EBE97).withValues(alpha: 0.35)),
                    ),
                    child: DropdownButtonHideUnderline(
                      child: DropdownButton<String>(
                        value: resolvedLanguages.contains(activeLang) ? activeLang : resolvedLanguages.first,
                        dropdownColor: const Color(0xFF0B2920),
                        iconEnabledColor: const Color(0xFF5EBE97),
                        style: const TextStyle(color: Color(0xFFD6F7E8), fontSize: 13),
                        isExpanded: true,
                        items: resolvedLanguages
                            .map((lang) => DropdownMenuItem(value: lang, child: Text(lang)))
                            .toList(),
                        onChanged: (val) {
                          if (val != null) setState(() => activeLang = val);
                        },
                      ),
                    ),
                  ),
                const SizedBox(height: 12),
                ...resolvedPurposes.map(
                  (p) => CheckboxListTile(
                    value: selected[p] ?? false,
                    onChanged: (val) => setState(() => selected[p] = val ?? false),
                    title: Text(
                      p,
                      style: const TextStyle(color: Color(0xFFD6F7E8), fontSize: 14),
                    ),
                    activeColor: const Color(0xFF5EBE97),
                    checkColor: const Color(0xFF071D16),
                    contentPadding: EdgeInsets.zero,
                  ),
                ),
                const SizedBox(height: 14),
                SizedBox(
                  width: double.infinity,
                  child: ElevatedButton(
                    style: ElevatedButton.styleFrom(
                      backgroundColor: const Color(0xFF5EBE97),
                      foregroundColor: const Color(0xFF071D16),
                      padding: const EdgeInsets.symmetric(vertical: 14),
                      shape: RoundedRectangleBorder(
                        borderRadius: BorderRadius.circular(12),
                      ),
                    ),
                    onPressed: saving
                        ? null
                        : () async {
                            setState(() => saving = true);
                            final chosen = resolvedPurposes
                                .where((p) => selected[p] == true)
                                .toList();
                            final resolvedSubject = subjectHash ??
                                'anon_${Random().nextInt(999999999)}';
                            final client = ConsentDropClient(
                              siteKey: siteKey,
                              appId: appId,
                            );
                            final ok = await client.logConsent(
                              subjectHash: resolvedSubject,
                              purposes: chosen,
                              language: activeLang,
                              noticeVersion: noticeVersion,
                              action: chosen.isNotEmpty ? 'granted' : 'withdrawn',
                            );
                            if (!ok) {
                              setState(() => saving = false);
                              if (ctx.mounted) {
                                ScaffoldMessenger.of(ctx).showSnackBar(
                                  const SnackBar(
                                    content: Text('Unable to save consent preferences. Please retry.'),
                                  ),
                                );
                              }
                              return;
                            }
                            onSaved?.call(chosen);
                            setState(() {
                              saving = false;
                              final now = DateTime.now();
                              const months = ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec'];
                              final h12 = now.hour % 12 == 0 ? 12 : now.hour % 12;
                              final ampm = now.hour >= 12 ? 'PM' : 'AM';
                              final formattedTime =
                                  '${now.day.toString().padLeft(2, '0')} ${months[now.month - 1]} ${now.year}, '
                                  '${h12.toString().padLeft(2, '0')}:${now.minute.toString().padLeft(2, '0')} $ampm';
                              receipt = {
                                'subjectHash': resolvedSubject,
                                'language': activeLang,
                                'purposes': chosen,
                                'noticeVersion': noticeVersion,
                                'timestamp': formattedTime,
                              };
                            });
                          },
                    child: Text(
                      saving ? 'Saving...' : (_cdTranslations[activeLang] ?? _cdTranslations['English']!)['save']!,
                      style: const TextStyle(fontWeight: FontWeight.w700),
                    ),
                  ),
                ),
                ],
                const SizedBox(height: 12),
                Row(
                  mainAxisAlignment: MainAxisAlignment.spaceBetween,
                  children: [
                    GestureDetector(
                      onTap: () {
                        final url = 'https://consentdrop.gstmaker.com/privacy/${Uri.encodeComponent(appId ?? '')}';
                        Clipboard.setData(ClipboardData(text: url));
                        ScaffoldMessenger.of(context).showSnackBar(
                          const SnackBar(content: Text('Manage Data link copied')),
                        );
                      },
                      child: const Text(
                        'Manage Data',
                        style: TextStyle(
                          color: Color(0xFF5EBE97),
                          fontSize: 12,
                          decoration: TextDecoration.underline,
                          decorationColor: Color(0xFF5EBE97),
                        ),
                      ),
                    ),
                    if (showBranding)
                      Text(
                        'Powered by ConsentDrop',
                        style: TextStyle(
                          color: const Color(0xFFD6F7E8).withValues(alpha: 0.5),
                          fontSize: 11,
                        ),
                      ),
                  ],
                ),
              ],
            ),
          );
        },
      );
    },
  );
}
