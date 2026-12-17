# Rhumb ID Privacy Policy

Version 2026-12-22. Planned effective date December 22, 2026.

Rhumb Labs SpA, Chilean tax ID (RUT) 78.415.842-K, based in Santiago, Metropolitan Region, Chile, is responsible for the personal data it manages in operating Rhumb ID. You can reach us at [support@rhumblabs.com](mailto:support@rhumblabs.com).

In Chile, [Law No. 19,628](https://www.bcn.cl/leychile/navegar?idNorma=141599) applies. The changes introduced by Law No. 21,719 are due to take effect on October 15, 2027, under [Law No. 21,855](https://www.diariooficial.interior.gob.cl/publicaciones/2026/11/23/44606/01/2907953.pdf). Law No. 19,496 applies to consumer relationships within its scope.

## Account and authentication

Firebase Authentication processes your email address, account identifier, and the credentials or tokens needed to create your account, sign in, and recover access. If you choose to sign in with Google or Apple, where available, the provider may share your name and email address, including a relay address if you choose to hide your email with Apple.

We keep a private record in Firestore under your account with the document version, your acceptance of the Terms of Use, your privacy acknowledgment, and the date. Your diagnostics choices are stored separately on the device or browser for each account.

## Data on your device and private backup

- **On your device or browser.** Rhumb ID stores your in-app profile, card drafts and details, saved contacts and their notes, and preferences such as language and appearance. Card details can include a name, job title, company, bio, email address, phone number, a location or address you enter, photos, and links. Rhumb ID uses the contacts you save in the app. The app does not automatically read your device's address book.
- **Photos.** You can take a profile or card photo with your camera or choose one from your photo library, where available. Rhumb ID stores a smaller copy without the original file's metadata. Profile and card photos stay out of public cards and temporary links. When you scan a QR code, the app processes the camera images on your device.
- **Private backup.** If you save a manual backup or turn on sync, Cloud Firestore stores a copy of your cards, including drafts and photos, saved contacts and their notes, and your profile photo under your account. You can restore the backup with the same account. If you already have a backup and a device has no profile photo, the app may retrieve it at sign-in while continuous sync is off. Turning off sync stops syncing on that installation and the last backup remains available in the service.

## Public cards, temporary links, and other ways to share

When you publish a card, Rhumb ID stores a copy separate from the draft. Anyone with the link can open it without signing in. The page shows the card name, your display name, job title, company, HTTPS website, and enabled HTTPS links you added, depending on what you entered. It also applies the card's visual theme. The URL contains technical account and card identifiers. Email, phone, address or location, bio, and photos are excluded as separate fields. Check for those details if you entered them in a name, link label, or another field shown on the page. You can preview the visitor view before publishing, update the publication, or withdraw it.

A temporary link shows a copy of the card and display names, job title, company, and theme, plus the website or links you choose. Anyone who gets the link can open it for the 1, 3, or 7 days you choose, unless you revoke it sooner. The occasion title you enter, the shared copy of the card, and the creation, expiry, or revocation dates are stored in your account's private history. If you withdraw the main card, manage any temporary links you created from it separately.

A public card's QR code and an NFC tag may contain its link. An offline contact QR code contains your name and, if selected, your email address and phone number. When you export a contact file or share details with another app, the receiving app or recipient gets the details included in the file or message. Recipients may keep or forward the information. Those copies and the contents of physical tags may still exist after you withdraw a card, revoke a link, or delete your account.

You can add links to LinkedIn, a portfolio, or other sites. Rhumb ID stores the label and URL you enter and displays them if you publish them. Adding a link does not connect your Rhumb ID and LinkedIn accounts or import LinkedIn contacts. When someone opens the link, the destination may receive information about the visit and applies its own terms and privacy policy.

## Reports, blocking, and support

If you report a card or temporary link, we store the publication and owner references, the selected reason, the date, and the status so we can review the report. The moderation record does not store the reporter's name or account identifier. The infrastructure that receives the request may process technical data such as the IP address.

If you are signed in, you can block an author to hide their cards and temporary links while browsing with your account. We store the author's identifier and display name in a private list that you can manage under **Settings → Blocked users**. If you contact us, we use your email address and the content you send to respond to your inquiry or request.

## Optional diagnostics

Firebase Analytics usage statistics and Firebase Crashlytics crash reports have separate switches. Both start off for each account on a new device or browser. Usage statistics are available on iOS, Android, and the web where enabled. They can include usage events such as screen views, device or browser details, app versions, technical identifiers, and approximate location that Google can derive from the IP address. Crash reports are available on iOS and Android and can include error types, stack traces, system and app details, and technical installation identifiers.

We use this data to understand usage and performance and fix problems. You can change each choice under **Settings → Diagnostics and privacy** on the device or browser where you enabled it. Turning it off stops future collection for that feature. Rhumb ID does not use these diagnostics to personalize ads.

## Providers, purposes, and authorization

We use Google Firebase services for authentication, storage and sync, hosting card pages, account operations, reporting, and authorized diagnostics. Firebase Remote Config uses an installation identifier and may process technical data such as the country code from the device's region setting, language, time zone, and system versions to deliver app configuration. This operation is independent of optional usage statistics. Google and Apple take part in authentication when you choose their sign-in services.

On mobile versions configured to check subscriptions, opening **Plan** sends your account identifier to RevenueCat, Inc. to check for Pro access, even if you make no purchase. If you buy or restore a subscription, RevenueCat processes transaction information to validate the product, subscription status, and dates. The App Store or Google Play processes payment. On the web, Rhumb ID checks the subscription status available for your account through Firebase.

Depending on the service and provider, data may be processed outside Chile. Rhumb ID does not sell personal data. We process data to deliver the features you request, manage accounts and subscriptions, keep records of acceptance, investigate reports, respond to requests, and meet legal obligations. We ask for express authorization where the law requires it. Each optional diagnostics feature requires its own authorization.

## Retention and account deletion

We keep your account data while the account is open, the latest backup until you replace it or delete the account, and public cards until you withdraw them or they are removed. When a temporary link expires, public access ends. Its private history remains available in your account. Support, moderation, diagnostic, subscription, and technical records may be subject to separate retention periods based on their purpose, the provider, or an applicable legal obligation.

To delete your account, go to **Settings → Account → Delete account** or open the [account deletion page](https://rhumb-id.web.app/delete-account). We will ask you to confirm the request and verify your identity by signing in again. If you use Sign in with Apple, the deletion flow revokes Rhumb ID's authorization with Apple before completing deletion. When deletion completes, we delete the authentication account, remove published cards and temporary links, and delete the private backup, private history, block list, and acceptance record for that account. The app signs you out and clears the local workspace on the installation where you complete the process. Copies may remain on other devices or with recipients. Some moderation, support, diagnostic, or transaction records are handled separately.

## Your rights and how to contact us

You can email [support@rhumblabs.com](mailto:support@rhumblabs.com) to request access, correction, deletion, or blocking of your data, exercise other rights under applicable law, or ask about or withdraw an authorization. We may ask for information proportionate to what is needed to verify your identity. Withdrawal applies going forward and may affect the availability of features that rely on the data.
