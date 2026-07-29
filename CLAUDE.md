# KcalTrack — Calorie Tracker

## Stack
React 18 + Vite + TypeScript + Tailwind CSS + Firebase + Recharts + ExcelJS

## Key Rules
- Fully responsive: mobile / tablet / desktop (see Section 18B in spec)
- Never use max-w-md on page wrappers — use max-w-7xl
- Google OAuth only — no email/password auth
- South Indian food DB entries must come from IFCT2017 / NIN2016 only
- All Recharts charts must use ResponsiveContainer width="100%"
- Firestore offline persistence must stay enabled

## Food Search (3-layer, no paid API)
1. My Foods (Firestore, user-saved)         → instant
2. Built-in South Indian DB (IFCT/NIN)      → instant, most accurate
3. Open Food Facts (free, no API key)       → packaged/branded foods
   URL: https://world.openfoodfacts.org/cgi/search.pl
   No headers or auth tokens required — completely open
   Service file: src/services/openFoodFactsService.ts

## Source Badges (show on every food result)
✅ IFCT Verified  → green   (NIN/ICMR sourced, highest trust)
🌍 Open Food Facts → blue   (packaged foods, user-contributed)
📝 My Food        → orange  (user-defined)

## Structure
src/pages/        → AuthPage, OnboardingPage, HomePage, DashboardPage,
                    HistoryPage, SettingsPage
src/components/   → layout / auth / onboarding / log / charts / history / ui
src/store/        → authStore, profileStore, logStore (Zustand)
src/services/     → firestoreService.ts, openFoodFactsService.ts
src/utils/        → bmr.ts, deficit.ts, exportExcel.ts, dateHelpers.ts
src/data/         → southIndianFoods.ts (94 IFCT/NIN verified entries)

## Environment Variables (Firebase only — no food API key needed)
VITE_FIREBASE_API_KEY
VITE_FIREBASE_AUTH_DOMAIN
VITE_FIREBASE_PROJECT_ID
VITE_FIREBASE_STORAGE_BUCKET
VITE_FIREBASE_MESSAGING_SENDER_ID
VITE_FIREBASE_APP_ID
VITE_FIREBASE_VAPID_KEY

## Commands
npm run dev      → start dev server
npm run build    → production build
firebase deploy  → deploy to Firebase Hosting

## Full Spec
Complete build specification is in calorie-tracker-spec.md.
Read it when working on a feature that needs detailed reference.
