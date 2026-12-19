import 'dart:convert';
import 'package:http/http.dart' as http;

/// Client for logging and withdrawing DPDP consent records via ConsentDrop.
class ConsentDropClient {
  /// Your ConsentDrop site key from https://consentdrop.gstmaker.com.
  final String siteKey;

  /// Optional mobile bundle ID / package name (e.g. com.mybrand.app).
  final String? appId;

  /// Consent logging API endpoint.
  final String endpoint;

  /// Creates a new [ConsentDropClient] instance.
  const ConsentDropClient({
    required this.siteKey,
    this.appId,
    this.endpoint =
        'https://afnlmsygvgzyonshnxey.supabase.co/functions/v1/log-consent',
  });

  /// Logs a user's consent decision (grant or withdraw) using a SHA-256 [subjectHash].
  Future<bool> logConsent({
    required String subjectHash,
    required List<String> purposes,
    String language = 'English',
    String action = 'granted',
    int noticeVersion = 1,
  }) async {
    final normalizedAction =
        (action == 'withdraw' || action == 'withdrawn') ? 'withdrawn' : 'granted';
    final headers = <String, String>{'Content-Type': 'application/json'};
    if (appId != null && appId!.isNotEmpty) {
      headers['X-App-Id'] = appId!;
    }
    try {
      final res = await http.post(
        Uri.parse(endpoint),
        headers: headers,
        body: jsonEncode({
          'site_key': siteKey,
          'subject_hash': subjectHash,
          'purposes': purposes,
          'language': language,
          'action': normalizedAction,
          'notice_version': noticeVersion,
        }),
      );
      return res.statusCode >= 200 && res.statusCode < 300;
    } catch (_) {
      return false;
    }
  }

  /// Withdraws previously granted consent for the specified [purposes].
  Future<bool> withdrawConsent({
    required String subjectHash,
    required List<String> purposes,
  }) {
    return logConsent(
      subjectHash: subjectHash,
      purposes: purposes,
      action: 'withdrawn',
    );
  }
}
