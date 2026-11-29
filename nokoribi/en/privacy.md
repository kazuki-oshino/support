---
layout: nokoribi-legal
lang: en
section: privacy
title: "Privacy Policy"
heading_id: "privacy-policy"
updated_label: "Last updated: October 8, 2026"
---

<details class="legal-toc" markdown="block">
<summary>Contents</summary>

* TOC
{:toc}

</details>

## Introduction

Nokoribi ("the App") respects your privacy and is committed to protecting your personal information. This Privacy Policy explains what information we collect and how we use it.

## Information We Collect

### Profile Data
The App requires the following profile information:

- Nickname
- Date of birth
- Gender
- Custom target date (if you set one)

This profile data is stored on your device and in Firebase Firestore, including in Solo Mode. A shared profile is also stored while you are linked with a partner.

### Firebase Anonymous Authentication
{: #firebase-anonymous-authentication-1}
The App uses Firebase Anonymous Authentication and does not require you to register an email address or password. An anonymous user identifier is generated and used to store and retrieve your profile, text records, preferences and anniversaries, and to share data while linked with a partner. Storage and recovery depend on the app version and conditions described below. Sign in with Apple is not provided.

### Usage and Analytics Information
The App uses Firebase Analytics to understand usage and improve its features and quality. Firebase Analytics collects the following information:

- Interaction events such as app launches, onboarding completion, feature usage, and purchase-flow results
- Technical information such as the app version, device type, and operating system
- An anonymous identifier generated for each app installation
- Approximate region inferred from the IP address

We do not send nicknames, dates of birth, gender, Firebase UIDs, couple IDs, partner UIDs, invite codes, bucket-list or shared-to-do text, comments, anniversary titles or dates, photos, or any other free-form content to Firebase Analytics. Information collected through Firebase Analytics is not used for ad personalization.

When you delete your account, the App resets the Analytics identifier stored on your device. Previously transmitted information may be retained in accordance with Google's data-retention practices. For more details, please review [Google's Privacy Policy](https://policies.google.com/privacy).

### Bucket List Data
In v1.12 and later, bucket-list and achievement text created in the App is stored on your device and in Firebase Firestore. These records include titles, deadlines, categories, completion dates and comments. In Solo Mode, records are stored in your personal area. While linked with a partner, records are stored in the shared area and shared with your current partner. Memory Line displays completed records from this text. This online text storage does not include achievement photos stored on your device.

In v1.11 and earlier, Solo Mode does not provide online storage of text records in a personal area. While linked with a partner, text records are shared through Firebase Firestore.

### User Preferences
In v1.12 and later, your chosen theme, countdown unit and anniversary-view selection are stored on your device and in your private area in Firebase Firestore. In v1.11 and earlier, these preferences are not saved online in a private area. Pro entitlement is checked with Apple.

### Shared To-Dos
Shared to-do titles, completion status and ordering are stored in Firebase Firestore as a list for your current partnership. A personal backup is not created.

### Home Settings and Home Photos Planned for v1.18
Your home style (Modern or Classic), photo selection, display position and zoom are saved in a dedicated area on your device, separately from your theme color. Your own home photo also stays only on your device; it is not uploaded to Firebase Firestore or Firebase Storage, shared with your partner or synced online. These settings and photos cannot be recovered online. Device-only storage does not guarantee exclusion from OS backups or transfers, and recovery through them is not guaranteed.

Home settings and your own home photo are retained when you unlink and removed from your device when you delete your account. Pro is required to set or change your own photo, but an already applied photo is not deleted solely because Pro expires.

### Anniversary Data
Anniversary titles, dates, and cover-image information created in the App are stored in Firebase Firestore and Firebase Storage for both personal and shared anniversaries. Personal anniversaries are available only to the user who created them, while shared anniversaries are shared with the currently linked partner. This information is used to display, edit, and store anniversaries and to support collaborative editing with a partner.

### Photo Data
Photos attached to achievement records are usually stored only on your device. If you enable online photo sharing, only the achievement photos you choose to share are stored in Firebase Storage, and metadata such as sharing status is stored in Firebase Firestore. Anniversary cover images are stored in Firebase Storage for both personal and shared anniversaries. Shared photos and cover images for shared anniversaries can be viewed online by your current partner.

### Shared Photo Reports
If you report a photo shared by your partner, we store information such as the reported photo ID, bucket list item ID, anonymous user IDs, report date, and report status in Firebase Firestore. This information is used to hide the reported photo from your screen, review inappropriate shared photos, and operate the service safely.

### Advertising Information
The App uses Google AdMob to display advertisements. AdMob may collect the following information for ad personalization:

- Device identifiers
- IP address
- Information about ad impressions and clicks

For more details, please review [Google's Privacy Policy](https://policies.google.com/privacy).

### App Tracking Transparency
{: #app-tracking-transparency-1}
On iOS 14.5 and later, we may request permission for tracking to personalize ads. This permission is optional, and the App will function normally even if you decline.

## How We Use Information

The information collected is used for the following purposes:

- Storing your profile, text records and preferences, and retrieving saved data when authenticated with the same anonymous identifier
- Sharing data with your partner in Couple Mode
- Displaying, editing, and storing anniversaries and supporting collaborative editing with a partner
- Providing online photo sharing, handling reports, and reviewing inappropriate shared photos
- Analyzing app usage and improving features and quality
- Displaying and optimizing advertisements

## Disclosure to Third Parties

The App uses third-party services such as Firebase, Google Analytics, and Google AdMob for authentication, storage and synchronization of data including anniversaries, online photo sharing, usage analytics, and advertising. These services may process information according to their respective privacy policies. The App does not sell your personal information or disclose it to third parties for purposes other than those described above, except as required by law.

## In-App Purchases

The App offers subscriptions and a one-time purchase to access Pro features. Payment information is processed by Apple and is not collected directly by the App.

## Recovery, Unlinking and Account Deletion

The following describes recovery of saved text records and preferences, transfer of text records, and deletion in v1.12 and later.

Online recovery requires authentication with the same anonymous identifier and data already saved to the server. A login for recovering data on a new device is not provided. Unsent changes and achievement photos stored only on your device cannot be recovered online onto an empty device. If an OS transfer preserves both photo files and their matching references, the App retains them; this does not guarantee OS transfer or recovery of authentication.

Unlinking preserves shared bucket-list and achievement text in a read-only state. When each person connects, the App transfers this text to their personal area. Shared to-dos, shared anniversaries and shared covers are subject to deletion, and viewing shared photos stops. Unlinking alone does not delete personal anniversaries, personal covers or achievement photos stored on your device.

Account deletion removes your cloud profile, personal text, preferences, transfer records, personal anniversaries and covers, followed by your authentication account and personal data on the device. Shared text remains for your former partner to inherit, including the original contributor’s anonymous identifier.

A deleted-account record associated with your anonymous identifier is retained to prevent data from being recreated for that account. During deletion, information such as the former sharing destination is retained to allow the process to resume. The minimal record retained after deletion is complete contains no text, preferences or sharing destination.

Interrupted deletion can be retried and is completed only after device cleanup succeeds. Failures while deleting shared data may leave data online. Stopping shared access does not mean physical erasure from every storage location.

## Children's Privacy

The App does not knowingly collect personal information from children under 13.

## Changes to This Policy

This Privacy Policy may be updated as needed. Significant changes will be announced on this page.

## Contact Us

If you have any questions or concerns about privacy, please contact us at the email address below.

📧 **[techgamelife.net@gmail.com](mailto:techgamelife.net@gmail.com)**
