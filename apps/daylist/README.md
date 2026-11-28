# Daylist

A quiet, minimal Android To-Do app powered by **Puter.js** cloud sync and offline-first local storage.

## Overview

Daylist is designed to feel calm, fast, and distraction-free — no bloated dashboards, ads, or unnecessary clutter. You can open the app and start adding tasks right away without creating an account, or sign in with **Puter** whenever you want your tasks synced across devices.

## Key Features

- **Minimal, Calm Interface:** Warm paper light mode and matte charcoal dark mode with clean typography and crisp dividers.
- **Works Offline First:** Every task you add, edit, or complete is saved instantly on your device (`localStorage`) with zero loading delay.
- **Puter.js Cloud Sync:** Sign in once with Puter (`puter.auth` + `puter.kv`) to back up and sync your tasks across devices automatically.
- **Simple Everyday Workflow:**
  - Tap the circular checkbox to complete or reopen any task.
  - Tap a task's text to edit it inline.
  - Tap `×` to delete a task, or **Clear completed** at the bottom of the list.
  - Filter cleanly with **All**, **Active**, and **Done** tabs.

## How Cloud Sync Works

1. **Local by default:** Before signing in, all tasks stay privately on your phone.
2. **Sign in anytime:** Tap **Sign in** in the top-right corner to log into your Puter account via the in-app window.
3. **Smart merge:** Local offline edits and Puter cloud tasks (`daylist_tasks_v1`) merge by update timestamp (`updatedAt`) so neither device overwrites newer changes.
4. **Stay in control:** Tap your `@username` pill anytime to **Sync now** or **Sign out** (signing out keeps your tasks safely on your device).

## How to Install the APK on Android

1. Tap the **Download APK** button above to download `Daylist-v1.1.apk`.
2. Open the downloaded `.apk` file from your notification shade or **Files** app.
3. If Android prompts *"For your security, your phone currently isn't allowed to install unknown apps from this source"*, tap **Settings**, turn on **Allow from this source**, and go back to tap **Install**.
4. Open **Daylist** from your home screen or app drawer.

> Note: Since this is a direct APK release outside the Google Play Store, Android shows the standard unknown-source prompt once per browser or file manager.

## Technical Details

- **Package ID:** `com.daylist.app`
- **Version:** `1.1`
- **Minimum Android:** Android 8.0 Oreo (API 26)
- **Target SDK:** Android 16 (API 36)
- **Typography:** Bundled `Plus Jakarta Sans` variable font with Android system font-scale support
- **Permissions:** `INTERNET` and `ACCESS_NETWORK_STATE` (used only for loading Puter.js and syncing your tasks when signed in)
- **APK Size:** `2.6 MB`
