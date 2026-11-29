# WhatChat — Android App Showcase & Documentation

![WhatChat Header](https://raw.githubusercontent.com/gigknkk-create/whatchat/main/app/src/main/res/drawable/img_e2ee_hero.jpg)

**WhatChat** is an ultra-secure, end-to-end encrypted messaging, voice/video calling, and media sharing app for Android built with Jetpack Compose, Signal Double Ratchet, and WebRTC.

## Specifications

- **App Name:** WhatChat
- **Package ID:** `com.aistudio.securechat.qvkmwz`
- **Version:** `1.0.11`
- **Architecture:** Android Kotlin, Jetpack Compose, WebRTC, Firebase Firestore, Android Keystore E2EE
- **Minimum Android:** Android 7.0+ (API 24)
- **Target Android:** Android 15 / 16 (API 36)
- **Install Size:** 59.3 MB

## Features

1. **Authentic Chatting App Icon:** Signature emerald chat bubble with talk tail and phone receiver across all Android adaptive and mipmap densities.
2. **Double Ratchet + X3DH Encryption:** Every message and media payload is encrypted with ephemeral rotating keys.
3. **Reliable Unread Message Badges:** Accurate, persistent unread message count badges on the chat list and bottom navigation bar that only clear when you enter the conversation.
4. **WhatsApp & Telegram-Grade Background Notifications:** Android native `NotificationCompat.MessagingStyle` with conversation grouping, sender avatars, and multi-message thread stacking.
5. **Direct Inline Reply & Mark Read Actions:** Type replies directly from the notification shade using `RemoteInput`, or tap "Mark as read" instantly.
6. **Disappearing Messages:** Auto-delete timer in 3-dots menu (2 minutes after seen, 24h, 7d) and automatic scroll-up destruction.
7. **Spam-Free Clean Notifications:** Phantom missed call alerts permanently eliminated with verified active ring matching and silent background service.
8. **HD WebRTC Audio & Video Calling:** Encrypted peer-to-peer real-time calls.
9. **Voice Notes with Waveforms:** In-app audio recording and playback.
10. **Instant Guest Access:** One-tap sign in without needing complex OAuth setups.
11. **Saved Notes Vault:** Encrypted personal cloud storage for thoughts and attachments.
12. **Luxury OLED Dark Mode:** Signature WhatsApp/Signal high-contrast UI with cyan read receipts.

## Permissions

- `INTERNET` & `ACCESS_NETWORK_STATE`: Real-time signaling and encrypted data transfer.
- `RECORD_AUDIO`: Voice notes and WebRTC audio calling.
- `CAMERA`: WebRTC video calling and profile picture capture.
- `POST_NOTIFICATIONS`: Encrypted incoming message and call alerts.
- `FOREGROUND_SERVICE_MICROPHONE` / `CAMERA`: Maintains active calls when navigating away.

## Download & Installation

- **Direct APK Download:** [Download WhatChat v1.0.11 APK](https://github.com/gigknkk-create/apps/releases/download/whatchat-v1.0.11/WhatChat-v1.0.11.apk)
- **GitHub Release:** [WhatChat v1.0.11 Release](https://github.com/gigknkk-create/apps/releases/tag/whatchat-v1.0.11)
- **Source Code:** [gigknkk-create/whatchat](https://github.com/gigknkk-create/whatchat)
