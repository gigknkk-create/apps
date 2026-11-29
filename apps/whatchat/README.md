# WhatChat — Android App Showcase & Documentation

![WhatChat Header](https://raw.githubusercontent.com/gigknkk-create/whatchat/main/app/src/main/res/drawable/img_e2ee_hero.jpg)

**WhatChat** is an ultra-secure, end-to-end encrypted messaging, voice/video calling, and media sharing app for Android built with Jetpack Compose, Signal Double Ratchet, and WebRTC.

## Specifications

- **App Name:** WhatChat
- **Package ID:** `com.aistudio.securechat.qvkmwz`
- **Version:** `15.0` (versionCode `15`)
- **Architecture:** Android Kotlin, Jetpack Compose, WebRTC, Firebase Firestore, Android Keystore E2EE
- **Minimum Android:** Android 7.0+ (API 24)
- **Target Android:** Android 15 / 16 (API 36)
- **Install Size:** ~59.3 MB

## Features

1. **Automatic 3-DH Session Migration:** Automatically resets corrupt pre-v14 sessions on first launch while preserving 100% of your decrypted plaintext chat history.
2. **Tap-to-Resync Chat Security:** Interactive in-bubble card and 3-dots top menu option ("Resync encryption keys") allowing 1-tap cryptographic session re-establishment.
3. **Self-Healing E2EE Encryption:** Instant recovery from session key mismatches across fresh installs, app restores, and multi-device setups.
4. **Automatic Public Key Sync:** Device automatically verifies and publishes Identity (`IK`) and Signed PreKey (`SPK`) to Firestore upon sign-in, startup, and reconnect.
5. **Peer Key Rotation Detection:** Senders detect when a recipient has reinstalled or rotated keys, retiring stale ratchet sessions cleanly.
6. **Pure 3-DH Handshake:** Switched to deterministic 3-DH X3DH to eliminate one-time prekey desynchronization across multi-device installs.
7. **Authentic Chatting App Icon:** Signature emerald chat bubble with talk tail and phone receiver across all Android adaptive and mipmap densities.
8. **Reliable Unread Message Badges:** Accurate, persistent unread message count badges on the chat list and bottom navigation bar that only clear when you enter the conversation.
9. **WhatsApp & Telegram-Grade Background Notifications:** Android native `NotificationCompat.MessagingStyle` with conversation grouping, sender avatars, and multi-message thread stacking.
10. **Direct Inline Reply & Mark Read Actions:** Type replies directly from the notification shade using `RemoteInput`, or tap "Mark as read" instantly.
11. **Disappearing Messages:** Auto-delete timer in 3-dots menu (2 minutes after seen, 24h, 7d) and automatic scroll-up destruction.
12. **HD WebRTC Audio & Video Calling:** Encrypted peer-to-peer real-time calls.
13. **Voice Notes with Waveforms:** In-app audio recording and playback.
14. **Instant Guest Access:** One-tap sign in without needing complex OAuth setups.
15. **Saved Notes Vault:** Encrypted personal cloud storage for thoughts and attachments.
16. **Luxury OLED Dark Mode:** Signature WhatsApp/Signal high-contrast UI with cyan read receipts.

## Permissions

- `INTERNET` & `ACCESS_NETWORK_STATE`: Real-time signaling and encrypted data transfer.
- `RECORD_AUDIO`: Voice notes and WebRTC audio calling.
- `CAMERA`: WebRTC video calling and profile picture capture.
- `POST_NOTIFICATIONS`: Encrypted incoming message and call alerts.
- `FOREGROUND_SERVICE_MICROPHONE` / `CAMERA`: Maintains active calls when navigating away.

## Download & Installation

- **Direct APK Download:** [Download WhatChat v15.0 APK](https://github.com/gigknkk-create/apps/releases/download/whatchat-v15.0/WhatChat-v15.0.apk)
- **GitHub Release:** [WhatChat v15.0 Release](https://github.com/gigknkk-create/apps/releases/tag/whatchat-v15.0)
- **Source Code:** [gigknkk-create/whatchat](https://github.com/gigknkk-create/whatchat)
