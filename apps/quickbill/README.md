# QuickBill India

An offline-first **GST Invoice & Expense Tracker** for Indian freelancers, solo tradespeople, and small businesses — with zero ads, zero login, and zero unnecessary permissions.

## Overview

Most billing apps on Android lock PDF exports behind pricey subscriptions, spam users with personal loan ads, or demand SMS permissions. **QuickBill India** keeps everything simple, fast, and 100% on your phone. Create GST-compliant invoices, share PDFs and scannable UPI QR codes on WhatsApp, and track business expenses with receipt photos — even without internet.

## Key Features

- **100% Offline & Private:** All invoices, clients, expenses, and receipt photos stay in a local Room SQLite database on your device. No account, no cloud tracking, no loan spam.
- **Native Indian GST Billing:** Auto-calculates **CGST + SGST** (intra-state) or **IGST** (inter-state) at `0%`, `5%`, `12%`, `18%`, or `28%` with optional **HSN/SAC** codes.
- **Instant A4 PDF with Embedded UPI QR:** Generate clean A4 PDF invoices (complete with a scannable UPI QR code) and share directly to your client on WhatsApp or via any share app.
- **UPI QR Share & Payment Links:** Show a full-screen scannable UPI QR code, share the UPI QR + payment details straight to WhatsApp, copy your UPI ID, or open installed UPI apps (`GPay`, `PhonePe`, `Paytm`, `BHIM`).
- **Expense & Receipt Tracker:** Log expenses across categories (`Materials`, `Travel`, `Food`, `Tools`, `Rent`, `Software`, `Phone/Internet`, `Other`) and attach receipt photos from Camera or Gallery.
- **Monthly P&L & GST Reports:** Track monthly paid revenue, total expenses, net profit, GST collected, outstanding receivables, and category-wise spend.
- **One-Tap JSON Backup:** Export all your business data as a portable `.json` file anytime from Settings.

## What's New in v1.0.1

- Added in-app **UPI QR Code Viewer** and **Share UPI QR** via WhatsApp / Share Sheet.
- Embedded scannable **UPI QR codes** directly inside generated A4 PDF invoices.
- Fixed Android 11+ UPI & WhatsApp package visibility (`<queries>`) and UPI chooser handling.

## How to Install the APK on Android

1. Tap the **Download APK** button above to download `QuickBill-v1.0.1.apk`.
2. Open the downloaded `.apk` file from your notification shade or **Files** app.
3. If Android asks *"Allow from this source?"*, open **Settings**, enable **Allow from this source**, and go back to tap **Install**.
4. Open **QuickBill**, enter your business name and UPI ID, and start billing in seconds.

> Note: Since this is a direct APK release outside the Google Play Store, Android displays the standard unknown-source install prompt once. A Play Store `.aab` release bundle (`3.3 MB` R8-minified) is also built by CI.

## Technical Details

- **Package ID:** `com.quickbill.india`
- **Version:** `1.0.1`
- **Minimum Android:** Android 8.0 Oreo (API 26)
- **Target SDK:** Android 16 (API 36)
- **Stack:** Kotlin, Jetpack Compose, Material 3, Room Database, ZXing QR, Android PdfDocument API
- **Permissions:** Zero dangerous permissions (uses system Camera/Gallery intents via `FileProvider` for optional receipt photos)
- **APK Size:** `16.8 MB` (Debug APK) / `3.3 MB` (Play Store AAB)
