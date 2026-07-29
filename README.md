# KcalTrack — Calorie Tracker

A mobile-first PWA calorie tracker with a South Indian food database, Google authentication, and offline support.

## Setup

### 1. Firebase
1. Create a project at https://console.firebase.google.com
2. Enable **Authentication** → Sign-in methods → Google
3. Create **Firestore Database** (start in production mode)
4. Add **Firestore Security Rules** from `firestore.rules`
5. Enable **Firebase Hosting**
6. Enable **Firebase Cloud Messaging** (for push notifications)
7. Get your VAPID key from Project Settings → Cloud Messaging
8. Copy config values to `.env` (see `.env.example`)

### 2. Nutritionix API
1. Sign up at https://developer.nutritionix.com (free tier: 500 req/day)
2. Get App ID and API Key
3. Add to `.env`

### 3. PWA Icons
Place the following icon files in `public/icons/`:
- `icon-192.png` — 192×192 px PNG
- `icon-512.png` — 512×512 px PNG

### 4. Run Locally
```bash
npm install
npm run dev
```

App runs at http://localhost:5173

### 5. Deploy
```bash
npm run build
firebase deploy
```

## Stack

- **Frontend:** React 18, TypeScript, Vite, Tailwind CSS
- **State:** Zustand with persistence
- **Auth & DB:** Firebase v10 (Google OAuth + Firestore)
- **Charts:** Recharts
- **Export:** ExcelJS + file-saver
- **PWA:** vite-plugin-pwa

## Features

- Google sign-in
- 4-step onboarding (BMR/TDEE calculation)
- Daily calorie logging by meal (coffee, breakfast, lunch, snacks, dinner, others)
- 94-item South Indian food database (IFCT2017 sources)
- Hybrid food search: custom → South Indian DB → Nutritionix
- Manual entry with optional save to My Foods
- Weight tracking
- 5 charts: weight trend, daily calories, cumulative deficit, meal breakdown, weekly pattern
- Calendar and list history views
- Excel export (3 sheets: summary, daily logs, weight logs)
- Daily reminder push notifications
- Full offline support via Firestore persistence
- Installable PWA
