# PRIVACY POLICY

Last updated: November 23, 2026

Effective date: December 8, 2026

This Privacy Policy explains how Rhumb Labs, RUT 78.415.842-K, based in Santiago, Chile (the "Company"), collects, uses, stores and protects personal data of users of the mobile application RhumbNav (the "Application") and of the RhumbNav pages of www.rhumblabs.com.

The Company is the controller (*responsable*) of the personal data described here. Contact: support@rhumblabs.com

This Privacy Policy forms part of the Terms of Use. It applies to all Users, wherever they live.

## 1. Applicable law

The Company processes personal data in accordance with:

- Chilean Law 19.628 on the Protection of Private Life (*Ley N° 19.628 sobre Protección de la Vida Privada*) and, from its entry into force, the amendments introduced by Law 21.719, which regulates the protection and processing of personal data and creates the Personal Data Protection Agency (*Agencia de Protección de Datos Personales*). Law 21.719 was scheduled to enter into force on December 1, 2026; a bill postponing that date to October 15, 2027 was approved by Congress in November 2026. The Company applies Law 21.719 from the date on which it enters into force.
- The EU General Data Protection Regulation (GDPR), for Users in the European Economic Area, and the UK GDPR, for Users in the United Kingdom.
- Other data protection laws that apply to Users in their country of residence.

## 2. How RhumbNav works: data stays on the device first

RhumbNav is designed to work **locally**. The world map, aeronautical data, calculations, logbook, aircraft, flight plans, waypoints and pilot profile are stored on the User's device.

Data leaves the device only in the cases described in section 4: to manage the User's account, when the User turns on cloud synchronization, downloads aeronautical data, requests weather, accepts analytics or crash reports, uses the device's geocoding service, contacts the Company, or shares a document.

## 3. Data we process

**3.1 Account.** An account is needed to use the Application. The User can sign in with an email address and password or with Google. The Company processes the email address, the name shown by Google if that option is used, a user identifier (Firebase UID), the sign-in method, and the account's creation and last sign-in dates. Passwords are managed by Firebase Authentication; the Company never sees them.

**3.2 Age confirmation.** Before sign-in, the Application asks the User to confirm that they are at least 16 years old. The answer is stored on the device.

**3.3 Pilot profile and license data (voluntary).** Name, license number and type, ratings, expiration dates and medical certificate dates, if the User enters them. They are used only to show the profile, calculate expirations and generate the pilot QR code and summary PDF when the User asks for them.

**3.4 Flight and operational data.** Logbook entries (dates, aircraft, routes, times and remarks), aircraft and weight-and-balance data, flight plans, custom waypoints, checklists and settings. Logbook entries created automatically by navigation store the route (departure, waypoints and destination) and times, not a continuous GPS track.

**3.5 Location.** With the User's permission, the Application uses the device's precise location **while it is in use** to show the aircraft on the map, calculate distance, bearing, ground speed and times, and suggest nearby airports. Location is processed on the device. It is not sent to the Company or to any map provider. It is stored only as part of what the User saves (for example a waypoint, a flight plan or a logbook entry).

**3.6 Geocoding of custom waypoints.** To show the country of a waypoint created by the User, the Application sends that waypoint's coordinates to the operating system's geocoding service: Google on Android devices and Apple on iOS devices. These providers process the request under their own privacy policies.

**3.7 Aeronautical data and weather requests.** When the User downloads aeronautical coverage, the Application sends the selected country code; when the User requests weather, it sends the airport's ICAO code. Both requests go to the Company's servers (Cloud Functions for Firebase) with the User's identifier and an App Check token. The servers keep a daily usage counter per User (date and number of requests) to apply fair-use limits.

**3.8 Analytics (only with consent).** If the User accepts analytics, Google Analytics for Firebase collects usage events, the app instance identifier, device model, operating system, Application version, language and approximate country. Analytics is off until the User accepts. Advertising storage, advertising user data and ad personalization are always disabled.

**3.9 Crash reports (only with consent).** If the User accepts crash reports, Firebase Crashlytics collects the error trace, device state at the time of the error (model, operating system, memory and disk), Application version and an installation identifier. Crash reporting is off until the User accepts.

**3.10 Application integrity.** Firebase App Check uses Google Play Integrity (Android) or Apple App Attest/DeviceCheck (iOS) to verify that requests to the Company's servers come from a genuine copy of the Application. It processes attestation tokens and device integrity signals.

**3.11 Remote configuration.** If Firebase Remote Config is used to adjust Application parameters, it processes the Firebase installation identifier and technical data such as the Application version and platform.

**3.12 Camera and QR codes.** The camera is used only while the User scans a pilot QR code. Images are processed on the device and are neither stored nor sent. The content of a scanned code is shown on the device.

**3.13 Shared documents and exports.** PDFs, QR codes and CSV exports are created on the device. They are sent to others only when the User shares them using the operating system's share sheet; the recipient and the app used are chosen by the User.

**3.14 Support.** If the User writes to the Company, the Company keeps the message, the email address and any data the User includes.

**3.15 Payments.** The Application currently processes no payments and collects no payment data. If paid plans are introduced, the Company will receive from Google Play or the App Store only the information needed to verify the purchase (product, purchase status, period, expiry and a purchase token) and will update this Policy beforehand.

**3.16 What we do not collect.** The Company does not collect contacts, photos, microphone audio, advertising identifiers or background location.

## 4. Purposes, legal bases and recipients

| Function | Data | Purpose | Legal basis | Recipients | Where stored | Retention |
|---|---|---|---|---|---|---|
| Account | 3.1 | Sign-in and account management | Performance of the contract | Google (Firebase Authentication) | Google servers | Until the account is deleted |
| Cloud synchronization (optional) | 3.3, 3.4, settings | Backup and multi-device sync | Performance of the contract, at the User's request | Google (Cloud Firestore) | Google servers | Until the User disables it and deletes the data, or deletes the account |
| Local use | 3.2–3.5, 3.12, 3.13 | Application functions | Performance of the contract; location also requires the OS permission | Nobody | Device only | Until the User deletes it or uninstalls |
| Waypoint geocoding | Waypoint coordinates | Show the waypoint's country | Legitimate interest in showing useful information; the User can avoid it by not creating custom waypoints | Google (Android) or Apple (iOS) | Provider | Provider's policy |
| Aeronautical data and weather | Country code or ICAO code, UID, App Check token, usage counter | Download data, apply fair-use limits, prevent abuse | Performance of the contract; legitimate interest (security) | Google (Cloud Functions, Firestore); openAIP and CheckWX receive only the country or ICAO code from the Company's servers, not the User's identity or IP address | Google servers | Counter overwritten daily; deleted with the account |
| Analytics | 3.8 | Understand usage and improve the Application | Consent | Google (Analytics for Firebase) | Google servers | Up to 14 months |
| Crash reports | 3.9 | Detect and fix errors | Consent | Google (Crashlytics) | Google servers | Up to 90 days |
| App Check | 3.10 | Security and abuse prevention | Legitimate interest | Google (Firebase App Check, Play Integrity) or Apple (App Attest) | Providers | Providers' policies |
| Support | 3.14 | Answer requests and defend legal claims | Legitimate interest; legal obligation | Email provider | Company mailbox | Up to 3 years after the last message |

The Company does not sell personal data, does not use it for advertising, does not share it with data brokers, does not track Users across other companies' apps or websites, and does not use it to train artificial intelligence models.

## 5. Map: processed on the device

The world base map is made by the Company from **Natural Earth** data (public domain) and is included in the Application. It is drawn on the device by **MapLibre**, an open-source rendering library.

- Showing, moving or zooming the map makes no network request and sends no location or map activity to any map provider. Natural Earth and MapLibre receive no data from the Application.
- The map works without an internet connection.
- Aeronautical layers (airports, navigation aids, airspaces, routes) are drawn from data stored on the device.

## 6. Location permission

- The Application asks for location "while using the app". It does not request background location.
- If the User denies or revokes the permission in the operating system settings, the map, calculations with manually entered positions, logbook and other functions keep working, but the aircraft position, live distance and bearing, and nearby-airport suggestions stop working.
- Revoking the permission does not delete data the User already saved.

## 7. Analytics and crash report consent

During onboarding the User chooses whether to accept analytics and crash reports. Both are disabled until the User accepts. The choice can be changed at any time under Settings → Diagnostics & Privacy; withdrawing consent stops future collection and does not affect earlier processing.

## 8. International transfers

Google LLC (Firebase) may process data in the United States and other countries where it operates data centres. The Company's server functions run in the United States (us-central1). Google offers standard contractual clauses and participates in the EU-U.S. Data Privacy Framework. When required by law, the Company relies on those safeguards and on the providers' data processing terms. CheckWX (United States) and openAIP receive no personal data from the Application. Users may ask support@rhumblabs.com for information about these safeguards.

## 9. Retention and deletion

- **Device data** stays on the device until the User deletes it or uninstalls the Application.
- **Account and synchronized data** is kept while the account exists.
- **Account deletion.** The User can delete the account in the Application (Settings → Account → Delete account) or request it at https://www.rhumblabs.com/rhumbnav/delete-account or support@rhumblabs.com. Deletion from the Application removes, immediately and on the Company's servers, the authentication account and all data under the User's account in Cloud Firestore, including the usage counters. Residual copies in Google's systems are removed according to Google's deletion processes. Requests made by email are completed within 30 days.
- **Analytics and crash reports** are kept for the periods in section 4 and are not linked to the User's name or email.
- **Legal holds.** Data needed to comply with a legal obligation or to establish, exercise or defend legal claims may be kept for as long as required, and no longer than 2 years after the account is deleted unless the law requires otherwise.

## 10. Export and portability

The User can export their logbook in CSV format and generate PDF documents from the Application, without a paid plan. On request to support@rhumblabs.com, the Company will provide a copy of the data stored on its servers in a structured, commonly used, machine-readable format (JSON) within 30 days.

## 11. Security

- Encryption in transit (TLS) between the Application and Google's servers, and encryption at rest by Google.
- Firestore security rules that limit each account to its own data.
- Firebase App Check and per-User request limits on the Company's server functions.
- Account deletion requires a recent sign-in.
- Restricted, need-to-know access by Company personnel.

No system is completely secure. If a security incident creates a risk to Users' rights, the Company will notify affected Users and the competent authority as required by law.

## 12. User rights

Users may request access, rectification, deletion (cancellation), objection, portability and restriction or blocking of their data, withdraw consent at any time, and not be subject to decisions based solely on automated processing. The Company does not make such decisions.

Requests: support@rhumblabs.com, from the email address linked to the account or with information that allows the Company to verify identity. Requests are free and are answered within 30 calendar days, extendable once by up to 30 days with notice and reasons.

Complaints:

- **Chile:** before the Personal Data Protection Agency once Law 21.719 is in force and the Agency is operating, or otherwise before the competent courts under Law 19.628.
- **European Economic Area:** before the supervisory authority of the User's country (https://www.edpb.europa.eu/about-edpb/about-edpb/members_en).
- **United Kingdom:** before the Information Commissioner's Office (https://ico.org.uk).

The Company encourages Users to contact it first so it can resolve the matter.

## 13. Minors

The Application is not intended for persons under 16. The Application asks for age confirmation before sign-in. If the Company learns that a person under 16 has created an account without the authorization of their parent or guardian where required, it will delete the account and its data within 30 days. Parents or guardians may write to support@rhumblabs.com.

## 14. Website

The pages of www.rhumblabs.com that publish these documents and the account deletion page:

- Do not use cookies or analytics or advertising tools.
- Store only the visitor's display theme choice in the browser (localStorage).
- Are hosted by Vercel Inc., which processes technical connection data (such as IP address and browser) in its server logs to deliver and protect the site.
- Load the Inter font from Google Fonts, so the browser connects to Google servers.

## 15. Changes to this Policy

The date of the latest update appears at the top. The Company will notify material changes in the Application and, where the User has an account, by email, at least 15 days before they take effect, unless the law requires a change to apply earlier. Previous versions are available on request at support@rhumblabs.com.

## 16. Contact

Rhumb Labs, RUT 78.415.842-K, Santiago, Chile. support@rhumblabs.com
