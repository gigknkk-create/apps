# CrispPDF

An ultra-lightweight (`269 KB`), zero-clutter Android PDF reader built for instant opening, full-pixel clarity, and smooth scrolling.

## Overview

CrispPDF keeps the interface completely out of your way — minimal text, clean icon-first controls, and full-screen reading. It renders pages directly at supersampled full physical screen pixels and re-renders zoomed regions at 1:1 device pixels straight from PDF vectors so text stays razor-sharp even at 6× zoom.

## Key Features

- **Minimalist Icon-First UI:** Zero clutter, zero ads, zero unnecessary text labels. Floating controls fade away automatically after 3.5 seconds and toggle on a single tap.
- **Full-Pixel Clarity + 1:1 Vector Zoom:** Renders base pages at 1.5× supersampled full screen resolution (`ARGB_8888`), and re-renders visible zoomed slices directly from PDF vectors at 1:1 physical pixel density.
- **Smooth Dual Reading Modes:**
  - **Scroll Down (Continuous Vertical):** Smooth recycled scrolling with pinch-to-zoom, focal-point anchoring, and diagonal panning.
  - **Page-by-Page Swipe:** Horizontal snap paging with smart edge handoff, double-tap zoom, and smooth fling panning.
- **Night Paper Mode:** One-tap luminance-preserving dark slate inversion for comfortable night reading.
- **Instant Open & Resume:** Open directly from WhatsApp, Files, Gmail, or the built-in recent list with cover thumbnails and automatic page resume.

## How to Install the APK on Android

1. Tap the **Download APK** button above to download `CrispPDF-v1.0.0.apk`.
2. Open the downloaded `.apk` file from your notification shade or **Files** app.
3. If Android prompts *"For your security, your phone currently isn't allowed to install unknown apps from this source"*, tap **Settings**, turn on **Allow from this source**, and go back to tap **Install**.
4. Open **CrispPDF** from your home screen or tap any PDF on your phone to open it directly.

## Technical Details

- **Package ID:** `com.crisppdf.reader`
- **Version:** `1.0.0`
- **Minimum Android:** Android 8.0 Oreo (API 26)
- **Target SDK:** Android 16 (API 36)
- **Engine:** Native `android.graphics.pdf.PdfRenderer` with `LruCache` background prefetching (zero heavy `.so` bloat)
- **Permissions:** None required at install (uses Android Storage Access Framework)
- **APK Size:** `269 KB` (`0.27 MB`)
- **SHA-256:** `a351ec19b655282e938312bb3ccaf17a3fa77104ae4acdf71ce804958d74176d`
