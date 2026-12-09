import 'package:consentdrop/consentdrop.dart';

Future<void> main() async {
  final client = const ConsentDropClient(siteKey: 'cd_live_your_site_key');

  final logged = await client.logConsent(
    subjectHash: 'user_sha256_hash',
    purposes: ['Order Fulfillment', 'Analytics'],
    language: 'English',
    noticeVersion: 1,
  );

  print('Consent logged: $logged');
}
