# WhatChat — Android App Showcase & Documentation

![WhatChat Header](https://raw.githubusercontent.com/gigknkk-create/whatchat/main/app/src/main/res/drawable/img_e2ee_hero.jpg)

**WhatChat** is an ultra-secure, end-to-end encrypted messaging, voice/video calling, and media sharing app for Android built with Jetpack Compose, Signal Double Ratchet, and WebRTC.

## Specifications

- **App Name:** WhatChat
- **Package ID:** `com.aistudio.securechat.qvkmwz`
- **Version:** `16.2` (versionCode `18`)
- **Architecture:** Android Kotlin, Jetpack Compose, WebRTC, Firebase Firestore, Android Keystore E2EE
- **Minimum Android:** Android 7.0+ (API 24)
- **Target Android:** Android 15 / 16 (API 36)
- **Install Size:** ~36.8 MB (AAB Bundle) / ~59.5 MB (Full APK)

## What's New in v16.2 (Google Play Store AAB & Launch Crash Fix)

1. **Google Play Store AAB Launch Crash Resolved:** Extracted uncompressed native WebRTC JNI libraries (`libjingle_peerconnection_so.so`) directly onto the device upon install (`useLegacyPackaging = true`), completely resolving page-alignment and dynamic split extraction crashes on Android 14/15/16.
2. **Robust Firebase Runtime Fallback:** Added explicit production Firebase initialization fallback with official API credentials, preventing auth/firestore startup exceptions when `FirebaseInitProvider` timing varies across devices.
3. **Lazy WebRTC EGL Context Initialization:** Video render context creation is deferred until an active video call is initiated, guaranteeing clean and instant application cold starts.
4. **Resilient Telecom & Watchdog Services:** Wrapped Android Telecom subsystem bindings in exception-safe guards to eliminate any OEM-specific telephony crashes on MIUI, HyperOS, and vanilla Android.
5. **Full Google Play Console Keystore Parity:** Aligned with the official registered Play Store upload key and `com.aistudio.securechat.qvkmwz` package ID for zero signature or package mismatches.

## Features

1. **Version-Independent Deterministic E2EE Encryption:** Implemented mathematical ECDH Identity Key shared secrets + AES-256-GCM authenticated encryption. Completely independent of future versions, eliminating session key mismatches forever across all updates, reboots, and devices.
2. **Redmi Note 11 Prime 5G & MIUI / HyperOS Notification Reliability:** AlarmManager background service resurrection on task swipe, REQUEST_IGNORE_BATTERY_OPTIMIZATIONS support, and high-priority heads-up notification flags with sound and vibration.
3. **Streamlined UI Without Resync Headaches:** Completely eliminated confusing "Resync encryption keys" menus and in-bubble warning cards.
4. **Server Message Purge with Contact Retention:** Full server cleanup capability while keeping contacts, profiles, and account credentials safe.
5. **Authentic Chatting App Icon:** Signature emerald chat bubble with talk tail and phone receiver across all Android adaptive and mipmap densities.
6. **Reliable Unread Message Badges:** Accurate, persistent unread message count badges on the chat list and bottom navigation bar that only clear when you enter the conversation.
7. **WhatsApp & Telegram-Grade Background Notifications:** Android native `NotificationCompat.MessagingStyle` with conversation grouping, sender avatars, and multi-message thread stacking.
8. **Direct Inline Reply & Mark Read Actions:** Type replies directly from the notification shade using `RemoteInput`, or tap "Mark as read" instantly.
9. **Disappearing Messages:** Auto-delete timer in 3-dots menu (2 minutes after seen, 24h, 7d) and automatic scroll-up destruction.
10. **HD WebRTC Audio & Video Calling:** Encrypted peer-to-peer real-time calls.
11. **Voice Notes with Waveforms:** In-app audio recording and playback.
12. **Instant Guest Access:** One-tap sign in without needing complex OAuth setups.
13. **Saved Notes Vault:** Encrypted personal cloud storage for thoughts and attachments.
14. **Luxury OLED Dark Mode:** Signature WhatsApp/Signal high-contrast UI with cyan read receipts.

## Permissions

- `INTERNET` & `ACCESS_NETWORK_STATE`: Real-time signaling and encrypted data transfer.
- `RECORD_AUDIO`: Voice notes and WebRTC audio calling.
- `CAMERA`: WebRTC video calling and profile picture capture.
- `POST_NOTIFICATIONS`: Encrypted incoming message and call alerts.
- `FOREGROUND_SERVICE_REMOTE_MESSAGING`: Maintains background message listener.
- `REQUEST_IGNORE_BATTERY_OPTIMIZATIONS`: Ensures background notification delivery on MIUI / HyperOS / ColorOS.
- `FOREGROUND_SERVICE_MICROPHONE` / `CAMERA`: Maintains active calls when navigating away.

## Download & Installation

- **Direct APK Download:** [Download WhatChat v16.0 APK](https://github.com/gigknkk-create/apps/releases/download/whatchat-v16.0/WhatChat-v16.0.apk)
- **GitHub Release:** [WhatChat v16.0 Release](https://github.com/gigknkk-create/apps/releases/tag/whatchat-v16.0)
- **Source Code:** [gigknkk-create/whatchat](https://github.com/gigknkk-create/whatchat)
