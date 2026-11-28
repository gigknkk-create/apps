# QuickBill India

An offline-first **GST Invoice & Expense Tracker** for Indian freelancers, solo tradespeople, and small businesses — with zero ads, zero login, and zero unnecessary permissions.

## Overview

Most billing apps on Android lock PDF exports behind pricey subscriptions, spam users with personal loan ads, or demand SMS permissions. **QuickBill India** keeps everything simple, fast, and 100% on your phone. Create GST-compliant invoices, share PDFs on WhatsApp, request UPI payments, and track business expenses with receipt photos — even without internet.

## Key Features

- **100% Offline & Private:** All invoices, clients, expenses, and receipt photos stay in a local Room SQLite database on your device. No account, no cloud tracking, no loan spam.
- **Native Indian GST Billing:** Auto-calculates **CGST + SGST** (intra-state) or **IGST** (inter-state) at `0%`, `5%`, `12%`, `18%`, or `28%` with optional **HSN/SAC** codes.
- **Instant A4 PDF & WhatsApp Share:** Generate clean A4 PDF invoices and share directly to your client on WhatsApp or via any share app.
- **One-Tap UPI Payment Links:** Launch `upi://pay` links pre-filled with your UPI ID, business name, invoice number, and total amount.
- **Expense & Receipt Tracker:** Log expenses across categories (`Materials`, `Travel`, `Food`, `Tools`, `Rent`, `Software`, `Phone/Internet`, `Other`) and attach receipt photos from Camera or Gallery.
- **Monthly P&L & GST Reports:** Track monthly paid revenue, total expenses, net profit, GST collected, outstanding receivables, and category-wise spend.
- **One-Tap JSON Backup:** Export all your business data as a portable `.json` file anytime from Settings.

## How to Install the APK on Android

1. Tap the **Download APK** button above to download `QuickBill-v1.0.0.apk`.
2. Open the downloaded `.apk` file from your notification shade or **Files** app.
3. If Android asks *"Allow from this source?"*, open **Settings**, enable **Allow from this source**, and go back to tap **Install**.
4. Open **QuickBill**, enter your business name and UPI ID, and create your first invoice in seconds.

> Note: Since this is a direct APK release outside the Google Play Store, Android displays the standard unknown-source install prompt once. A Play Store `.aab` release bundle (`3.2 MB` R8-minified) is also built by CI.

## Technical Details

- **Package ID:** `com.quickbill.india`
- **Version:** `1.0.0`
- **Minimum Android:** Android 8.0 Oreo (API 26)
- **Target SDK:** Android 16 (API 36)
- **Stack:** Kotlin, Jetpack Compose, Material 3, Room Database, Android PdfDocument API
- **Permissions:** Zero dangerous permissions (uses system Camera/Gallery intents via `FileProvider` for optional receipt photos)
- **APK Size:** `16.5 MB` (Debug APK) / `3.2 MB` (Play Store AAB)
