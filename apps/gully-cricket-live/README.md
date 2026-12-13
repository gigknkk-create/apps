# Gully Cricket Live — Professional Cricket Scoring & Live Broadcasting Android App

**Gully Cricket Live** (`com.prince.gullycricketlive`) is a production-ready native Android application built with **Kotlin**, **Jetpack Compose (Material 3)**, **Firebase Auth & Cloud Firestore**, and **WebRTC (`io.getstream:stream-webrtc-android`)** combining ball-by-ball cricket scoring, unlimited overs & tournament management, TV-grade broadcast scoreboard overlays, lower-third operator graphics, and real-time HD live video streaming.

---

## Live Links & Downloads (v2.2.0)
- **Prince Apps Store Page:** https://prince-apps.pages.dev
- **Apps Showcase & Download Page:** https://gigknkk-create.github.io/apps/?app=gully-cricket-live
- **Direct Signed APK Download (`44.74 MB`, GitHub Releases CDN):** https://github.com/gigknkk-create/apps/releases/download/gully-cricket-live-v2.2.0/gully-cricket-live-v2.2.0.apk
- **Direct Signed APK Mirror (Google Drive):** https://drive.google.com/open?id=1mYXJmSfpJ5dTm-lIyR1p_3kimclzdwl9
- **Play-Ready AAB Backup (`26.36 MB`):** `gdrive:Prince/APKs/gully-cricket-live/gully-cricket-live-v2.2.0.aab`
- **Firebase Project (Live):** `gully-cricket-c3794` (Guest Anonymous Auth + Cloud Firestore + Hardened Rules + Composite Indexes)
- **Persistent Keystore Vault:** `gdrive:Prince/Keystores/gully-cricket-live/`

## Release Metadata
- **Package ID:** `com.prince.gullycricketlive`
- **Version:** `2.2.0` (`versionCode: 6`)
- **Min SDK / Target SDK / Compile SDK:** `24` (Android 7.0+) / `35` / `35`
- **ABIs Included:** `arm64-v8a`, `armeabi-v7a`, `x86`, `x86_64` (native WebRTC `libjingle_peerconnection_so.so`)
- **APK SHA-256:** `1240dae28e94a2a8d4d6e5873aa6e556687e735206c5de06ae88401cff84ca35`
- **AAB SHA-256:** `9b9642f9ab95c7110bb0c46f0cd6550c2ca9dff668bd22e05af125e01551fa52`
- **In-App Auto-Updater:** Built-in `PrinceAppUpdater` checks `https://prince-apps.pages.dev/apps.json` on launch.

---

## Features & Capabilities

### 1. Home Hub & Modern Material 3 UI
- Stadium Dark & Light themes with automatic system bar legibility, responsive cards, tabular numerals (`tnum`), and bilingual English / Hindi (`हिन्दी`) toggle.
- Dedicated Home filters: **Live**, **Upcoming**, **Completed**, and **My Matches**, plus **Join by 6-Character Match Code**, **Quick Action Hub** (**New Match**, **Live Broadcast**, **My Teams**, **Tournaments**, **My Players**, **Settings**).
- Clean production startup with zero fake/demo live matches.

### 2. Unlimited Overs & Flexible Match Setup
- **No maximum over restriction:** Choose `T20`, `ODI`, `Test`, any custom number of overs (`1+`), or **Unlimited Overs** (match continues until All-Out, Target Chased, or Manually Declared/Ended).
- Pick teams directly from **My Teams**, upload **Team Logos**, customize broadcast team colors, manage **Playing XI & Substitutes**, assign **Captain `(C)` & Wicketkeeper `(WK)`**, set **Venue & Match Date**, schedule as **Upcoming** or start immediately, **Flip Coin** toss, and pick opening batters & bowler.
- Configurable local cricket rules: **Last Man Standing**, **Free Hit on No-Ball**, **Re-bowl Wide/No-Ball**, and configurable **Balls per Over** (`4/5/6/8`).

### 3. Official Event-Sourced Cricket Scoring Engine + DLS
- Pure Kotlin deterministic state reducer (`CricketScoringEngine`) supporting `0, 1, 2, 3, 4, 6`, Wide, No Ball (with off-bat/bye/leg-bye), Bye, Leg Bye, Penalty, all 10 official dismissal types (Bowled, Caught, LBW, Stumped, Run Out, Hit Wicket, Retired Out, Timed Out, Obstructing Field, Hit Ball Twice), **Retired Hurt** (not out, can return), **Undo**, **Edit Previous Ball**, **Mid-Match Late Player**, **Event-Sourced Strike Swap**, **Super Over** (official 2-wicket rule), and **DLS Calculator & Revised Target Adjustment** (`DlsCalculator`).
- Instant automatic computation of Total Score, Overs, CRR, RRR, Target, Extras Breakdown, Fall of Wickets, Partnerships, Batter & Bowler stats, Man of the Match (MVP), and 1-tap WhatsApp Scorecard export.

### 4. Professional Live Video Broadcasting & Video Operator Dashboard
- Real hardware-accelerated **WebRTC** live streaming (`360p` / `480p` / `720p HD` / `1080p FHD`), Front/Back camera switch, **Camera Pause & Resume** (keeps viewers connected), **Mic ON/OFF**, **Camera ON/OFF**, **1-Tap Portrait/Landscape Rotation**, **Clean Full-Screen Preview**, live **Network Quality / Bitrate / FPS / RTT** indicator, and automatic network reconnection.
- **TV-Style Live Scoreboard Overlay** displaying BOTH teams' names & logos, score/wickets, overs (`∞` for unlimited), batters, bowler, last 6 balls, target/RRR, `FREE HIT` & `DLS` badges.
- **Overlay Studio:** Switch between **4 Broadcast Designs** (`Broadcast Pro`, `Stadium Neon`, `Classic TV`, `Minimal Glass`), position, size, opacity, live Team A/B color customization, visibility toggles, and animated **FOUR / SIX / WICKET / FREE HIT / 50 / 100** celebration flashes.
- **Broadcast Lower-Third Graphics (Synced Live to Viewers):** 1-tap **Match Title & Venue**, **Toss Info**, **Team Intro**, **Batter Card**, **Bowler Card**, manual celebration triggers, and **Custom Text Announcements**.
- **Non-Interrupting In-Stream Multi-Panel Drawer:** Score balls, trigger graphics, or inspect **Full Scorecard**, **Both Teams' Playing XI & Full Squads**, and **Match Info** without ever stopping the broadcast.

### 5. Live Commentary (English & Hindi + Voice)
- Automatic ball-by-ball commentary in **English** or **Hindi (हिन्दी)**, **Manual Commentary** entry, **Microphone Voice-to-Text** dictation (`RecognizerIntent`), optional **Text-to-Speech (TTS)** live voice announcer, and filterable history (`All`, `4s & 6s`, `Wickets`, `Manual`).

### 6. Teams, Player Profiles & Tournament Management
- **My Teams & Players:** Unlimited teams, custom logo upload, player photo upload, jersey numbers, roles, Captain/WK defaults, and full career batting & bowling leaderboard (`Most Runs`, `Most Wickets`, `Best SR`, `Most 6s`, `Best Economy`, `50s/100s`, `Best Bowling`).
- **Tournaments:** Create League + Knockout, Group Stage + Knockout, or Direct Knockout tournaments with automatic round-robin fixtures, official ICC **Points Table & Net Run Rate (NRR)**, 1-tap **Semi-Finals & Grand Final** generation, linked fixture match launch, and **Orange Cap / Purple Cap** tournament leaderboard.

### 7. Settings, Security & Backup/Restore
- Instant **Guest Mode** (Firebase Anonymous Auth) + optional **Email/Password Sign-In & Registration**, Profile Management, default Match Privacy, live Camera & Microphone permission controls, notification/audio preferences, and **Full JSON Backup & Restore** of all Matches, Teams, Players, and Tournaments.

---

## Permissions
- `INTERNET` & `ACCESS_NETWORK_STATE`: Cloud Firestore score sync, WebRTC streaming, network reconnect, and Prince Apps update check.
- `CAMERA`: Video Operator pitch preview and live WebRTC video capture (runtime permission with rationale).
- `RECORD_AUDIO` & `MODIFY_AUDIO_SETTINGS`: Live match commentary audio, voice-to-text commentary, and call audio-focus handling (runtime permission with rationale).

---

## Verified Test & Build Evidence (v2.2.0)
- **JVM JUnit Tests (`CricketScoringEngineTest` + `TournamentAndDlsTest`):** `17/17 passed`, `0 failed`, `0 errors`, `0 skipped`. XML reports saved in [`docs/`](./docs/).
- **Release Cloud Build (GitHub Actions):** `:app:testDebugUnitTest`, `:app:bundleRelease`, `:app:assembleRelease` (`minifyReleaseWithR8`, `shrinkReleaseRes`, `lintVitalRelease`) exited `0`.
- **Binary Validation:** `bundletool validate` PASSED, `jarsigner -verify` PASSED on `.aab`, `apksigner verify` (v2, 1 signer) PASSED on `.apk`, `aapt2 dump badging` confirmed `versionCode=6`, `versionName=2.2.0`, `targetSdkVersion=35`.
- **Install Steps:** Download the signed `.apk` on Android 7.0+ and open it (allow "Install unknown apps" if prompted), or upload the signed `.aab` directly to Google Play Console.
