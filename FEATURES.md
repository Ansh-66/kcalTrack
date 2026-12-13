# KcalTrack — Feature Documentation

A mobile-first Progressive Web App for calorie tracking, built around an India-first
food database, science-based calorie targets, and full offline support. This document
describes the complete feature set as implemented in the codebase.

**Stack:** React 18 · TypeScript · Vite · Tailwind CSS · Firebase (Auth + Firestore) ·
Recharts · ExcelJS · Zustand · `vite-plugin-pwa`

---

## 1. Authentication

- **Google OAuth only** — single "Continue with Google" button, no email/password.
- Auth state is observed globally (`onAuthStateChanged`); the app reacts to sign-in and
  sign-out automatically.
- **Route guards** enforce access:
  - `AuthGuard` — unauthenticated users are redirected to `/auth`.
  - `OnboardingGuard` — signed-in users who haven't finished onboarding are redirected
    to `/onboarding` before they can reach the main app.
- Sign-out clears the local profile and cached logs and returns the user to the auth page.

---

## 2. Onboarding — 4-Step Guided Setup

A one-time wizard (with animated step transitions and a progress bar) that builds the
user's profile and calorie plan.

**Step 1 — About You**
Name, age, gender, height (cm), current weight (kg).

**Step 2 — Your Goal**
- Target weight (kg).
- Activity level: Sedentary / Light / Moderate / Active (each with a description).
- Goal pace: **Gradual** (0.5 kg/week, ~550 kcal deficit), **Aggressive**
  (1.0 kg/week, ~1100 kcal deficit), or **Custom** (user-set kg/week).

**Step 3 — Calorie Target**
Three selectable methods, with a live-updating daily target and BMR/TDEE readout:
- **BMR** — basal rate minus deficit.
- **TDEE** — activity-adjusted (recommended).
- **Custom** — user enters their own daily kcal.

**Step 4 — Notifications**
Opt-in daily reminder with a configurable time; requests browser notification permission
on finish.

On completion, the full profile is written to Firestore and the daily log is initialized.

### Calorie Science (implemented formulas)

- **BMR** — Mifflin-St Jeor equation:
  `10·weight + 6.25·height − 5·age (+5 male / −161 female)`.
- **TDEE** — BMR × activity multiplier
  (sedentary 1.2, light 1.375, moderate 1.55, very_active 1.725).
- **Daily goal** — TDEE minus daily deficit, where weekly deficit = pace × 7700 kcal/kg.
  A **safety floor of 1200 kcal/day** is always enforced.

---

## 3. Home — Daily Logging

The primary screen for logging what you eat today.

- **Calorie ring** — animated progress ring of consumed vs. goal kcal, with a count-up
  total and progress bar.
- **Dual deficit readout:**
  - **Deficit (BMR)** — how far below your basal rate you are.
  - **Deficit (Goal)** — how far below your daily target you are (green when in deficit,
    red when over).
- **Six meal slots:** Coffee ☕ · Breakfast 🍳 · Lunch 🍽️ · Snacks 🧃 · Dinner 🍛 · Others 🔣.
  Each slot shows its running total; tapping opens the food-entry modal. Items can be
  added and removed, with a brief "flash" animation on add.
- **Time-aware greeting** ("Good morning/afternoon/evening, {name}") and today's date.
- **Quick weight logging** — a scale button opens a sheet to record today's weight without
  leaving the page.
- **Sticky daily summary bar** pinned at the bottom with total and deficits.

---

## 4. Food Search (3-Layer, No Paid API)

Search runs across layers and merges results, de-duplicated by normalized name with a
source-priority ranking. Custom foods and the built-in DB return **instantly**; the
network layer is debounced by 500 ms.

1. **My Foods** (`custom`) — user-saved foods from Firestore. Highest priority. Instant.
2. **Built-in Indian food DB** (`ifct`) — **229 entries** sourced exclusively from
   **IFCT 2017** (Indian Food Composition Tables) and **NIN 2016**. Instant, most
   accurate for Indian meals. Covers coffee/beverages, breakfast, lunch, dinner, snacks,
   and others (e.g. filter coffee, idli, dosa, sambar, lassi).
3. **Open Food Facts** (`openfoodfacts`) — free, open, no API key. Used for packaged/
   branded foods. Fetched from `world.openfoodfacts.org` with an 8-second timeout;
   energy is normalized to kcal per 100 g (kJ auto-converted).

> **Source badges** are shown on every result: ✅ IFCT Verified (green), 🌍 Open Food
> Facts (blue), 📝 My Food (orange).

> **Note:** a `nutritionix` source and a 4th search tier exist in the type system, but
> `nutritionixService` is currently a **no-op stub** (returns no results). The app runs
> fully on the three free layers above, with no paid API in the active path.

### Manual Entry & My Foods

- Any meal modal supports **manual entry** (name + kcal) when a food isn't found.
- A **"Save to My Foods"** toggle persists the entry as a reusable custom food (scoped to
  the meal category) so it appears instantly in future searches.

---

## 5. Dashboard — Trends & Analytics

A last-30-days overview with three summary stats and five charts (all responsive via
Recharts `ResponsiveContainer`).

**Summary stats:** Average daily kcal · Estimated weight lost (derived from cumulative
BMR deficit ÷ 7700) · Current weight (latest logged).

**Charts:**
1. **Weight Over Time** — weight trend line with a target-weight reference.
2. **Daily Calories** — daily intake against the goal line.
3. **Cumulative Deficit** — running kcal below BMR, against the target deficit needed to
   reach goal weight.
4. **Today's Meal Breakdown** — per-meal split for the current day (empty state when
   nothing is logged).
5. **Weekly Pattern** — average kcal by day of week.

---

## 6. History — Review Past Days

- **Two view modes** via a segmented toggle:
  - **Calendar view** — month grid, color-coded per day by intake vs. goal.
  - **List view** — chronological list of logged days.
- Selecting a day opens a **Day Detail** panel showing the full per-meal breakdown,
  total, and deficits. On desktop it appears inline (sticky side panel); on mobile it
  opens as a bottom sheet.
- Covers the last 30 days of logs.

---

## 7. Weight Tracking

- Log weight from the Home screen (quick sheet) at any time.
- Stored per-date in Firestore (`weight_logs`), one entry per day.
- Feeds the Weight Over Time chart, the "Current Weight" stat, and Excel export.

---

## 8. Excel Export

One-click export (from Settings) to a formatted `.xlsx` workbook via ExcelJS, saved as
`calorie_tracker_export_<date>.xlsx`. Three sheets:

1. **Daily Calorie** — per-day meal columns, total, BMR deficit and max deficit; styled
   header, zebra rows, color-coded deficits, plus a summary block (total/target deficit,
   kg equivalents) and per-meal averages.
2. **Weight Log** — date and weight history.
3. **Summary** — profile snapshot (BMR, TDEE, goal, weights), progress (days tracked,
   total deficit, kg lost, target remaining), and average daily intake.

---

## 9. Notifications

- Opt-in **daily reminder** at a user-chosen time, configurable in Settings and during
  onboarding.
- Uses the browser Notification permission flow; gracefully handles a blocked/denied
  permission (toggle won't switch on).
- Service worker for push is present (`public/sw-push.js`).

---

## 10. Settings

Sectioned settings page (with a sticky section-nav on desktop):

- **Profile** — view/edit name, current & target weight, height, and activity level
  (recalculates targets).
- **Notifications** — enable/disable daily reminder and set the reminder time.
- **Export** — Export-to-Excel action.
- **Appearance** — light/dark theme toggle.
- **Account** — user identity (avatar initial, name, email) and Sign Out.

---

## 11. Theming

- **Light / dark mode** toggle, driven by CSS custom properties and a `themechange`
  event; the whole UI (including charts) adapts to theme tokens.

---

## 12. Responsive, Mobile-First Design

- Fully responsive across **mobile / tablet / desktop** via a `useViewport` hook.
- **Mobile:** bottom navigation bar, mobile headers, bottom sheets for modals.
- **Desktop:** page headers, multi-column grids, sticky side panels, wider layouts.
- App shell adapts navigation and spacing per breakpoint.

---

## 13. Offline Support & PWA

- **Firestore offline persistence** enabled (`enableIndexedDbPersistence`) — users can
  log meals without a connection; data syncs when back online. Handles the
  multi-tab and unsupported-browser cases gracefully.
- **Installable PWA** via `vite-plugin-pwa` with `registerType: 'autoUpdate'` and a web
  app manifest.

---

## 14. Data Model (Firestore)

Per-user document tree under `users/{uid}`:

| Collection / Doc | Contents |
|---|---|
| `users/{uid}` | `UserProfile` — identity, body metrics, goal, activity, calorie method, BMR/TDEE, daily goal, notification prefs, onboarding flag |
| `users/{uid}/logs/{date}` | `DailyLog` — per-meal kcal, total, `deficitBMR`, `deficitMax`, `updatedAt` |
| `users/{uid}/weight_logs/{date}` | `WeightLog` — date, weight (kg) |
| `users/{uid}/custom_foods/{id}` | `CustomFood` — user-saved food (name, kcal, serving, category) |

**Client state** is managed with three Zustand stores: `authStore`, `profileStore`,
`logStore`.

---

## 15. Feature Summary

| Area | Highlights |
|---|---|
| Auth | Google OAuth, route guards |
| Onboarding | 4-step wizard, BMR/TDEE/custom calorie plan |
| Logging | 6 meal slots, calorie ring, dual deficit, quick weight log |
| Food search | 3 free layers: My Foods → Indian DB (229 IFCT/NIN entries) → Open Food Facts |
| My Foods | Save manual entries as reusable custom foods |
| Dashboard | 3 stats + 5 responsive charts (30-day) |
| History | Calendar & list views, day detail |
| Weight | Per-day logging, trend chart |
| Export | 3-sheet formatted Excel workbook |
| Notifications | Opt-in daily reminder at chosen time |
| Settings | Profile, notifications, export, theme, account |
| Theming | Light / dark mode |
| Responsive | Mobile / tablet / desktop layouts |
| Offline / PWA | Firestore persistence + installable PWA |
