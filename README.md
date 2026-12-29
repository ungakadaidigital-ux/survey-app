Survey App (Expo / React Native)
Offline-first data collection app for the 38-district community survey. Companion backend: ../survey-backend (Node/Express + Supabase).
Setup
npm install
npx expo start
Requires the Expo Go app on a test device, or a dev client for native modules not present in Expo Go (none currently required — expo-sqlite, netinfo, and the picker all work in Expo Go).
Environment
Copy .env.example to .env and set:
EXPO_PUBLIC_API_BASE_URL=https://your-backend.up.railway.app
Building the APK (no Play Store)
npm install -g eas-cli
eas login
eas build:configure
eas build --platform android --profile preview
This produces a signed, installable .apk (not .aab) — download link is printed at the end of the build, or find it in the EAS dashboard. Distribute directly (e.g. via WhatsApp/Wati to coordinators).
Back up the keystore the first time EAS generates one — losing it means you can't push an update to already-installed devices without a full reinstall.
Project structure
See /mnt/user-data/outputs/survey-app-implementation-plan.md (delivered earlier in this conversation) for the full architecture rationale, SQLite schema reasoning, and sync strategy this code implements.
src/constants/questions.ts — the 30-question option lists, ported 1:1 from the browser prototype. Change wording/options here only.
src/state/skipLogic.ts — every conditional show/hide rule as a pure function. Add new skip rules here, not inline in screens.
src/data/ — SQLite schema + repository. payload_json is the source of truth sent to the backend; the schema is intentionally not over-normalized (see implementation plan §2 for why).
src/sync/SyncManager.ts — batch sync with exponential backoff and idempotent upserts (survey id is the UUID generated on submit, and doubles as the upsert key server-side — retries never create duplicates).
Known TODOs / left as explicit decisions for the dev team
VoiceTextField is a UI stub — no real speech-to-text wired yet.
device_id currently falls back to Device.osBuildId/modelId; for production, persist a stable per-install UUID via expo-secure-store instead, since those platform values aren't guaranteed unique/stable.
No push-based background sync — intentional, see implementation plan §5 (Expo/Android background fetch is unreliable; foreground + manual sync is the deliberate choice, not an oversight).
