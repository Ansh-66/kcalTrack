# 🍛 Calorie Tracker App — Complete Build Specification
### Document for Claude Code — Build the entire app end to end from this spec.

---

## 0. CRITICAL INSTRUCTIONS FOR CLAUDE CODE

- Build the **complete app in one pass**. Do not stop at scaffolding.
- Every file listed in the folder structure must be created and fully implemented.
- Do **not** use placeholder comments like `// TODO` or `// implement later`.
- Every component must be fully functional with real logic, not stub code.
- After scaffolding, run `npm install` and verify the app compiles with zero errors.
- Use **TypeScript** throughout (`.tsx` / `.ts` files).
- All environment variables go in `.env.example` with placeholder values and a matching `.env` that Claude Code fills in after Firebase setup.

---

## 1. PROJECT OVERVIEW

A mobile-first Progressive Web App (PWA) calorie tracker for a South Indian user named **Jaideep**. He currently tracks calories manually in an Excel sheet. This app replaces and improves on that workflow.

**Core loop:**
1. User logs what they ate across 6 meal slots (Coffee, Breakfast, Lunch, Snacks, Dinner, Others)
2. App calculates daily total and deficit against their personal calorie goal
3. Dashboard shows cumulative deficit, weight progress, and meal pattern charts
4. User can export data to a properly formatted Excel sheet anytime

**Key design principle:** The app must mirror Jaideep's Excel mental model — same categories, same deficit logic, same summary stats — just as an app.

---

## 2. TECH STACK

| Layer | Technology |
|---|---|
| Framework | React 18 + Vite + TypeScript |
| Styling | Tailwind CSS v3 |
| State Management | Zustand |
| Backend / Database | Firebase Firestore |
| Authentication | Firebase Auth — Google OAuth ONLY |
| Offline Support | Firestore offline persistence (enableIndexedDbPersistence) |
| Charts | Recharts |
| Excel Export | ExcelJS |
| Notifications | Web Push API + Service Worker |
| Food Search | Built-in South Indian DB + Nutritionix API |
| Routing | React Router v6 |
| PWA | vite-plugin-pwa |
| Icons | lucide-react |
| Hosting | Firebase Hosting |

---

## 3. FOLDER STRUCTURE

Create every file listed below. No exceptions.

```
calorie-tracker/
├── public/
│   ├── favicon.ico
│   ├── manifest.json
│   └── sw-push.js                       ← Service worker for push notifications
│
├── src/
│   ├── main.tsx                         ← Vite entry point, Firebase init
│   ├── App.tsx                          ← Router + auth guard
│   ├── firebase.ts                      ← Firebase app + Firestore + Auth init
│   │
│   ├── pages/
│   │   ├── AuthPage.tsx                 ← Google sign-in landing page
│   │   ├── OnboardingPage.tsx           ← Multi-step first-time setup
│   │   ├── HomePage.tsx                 ← Today's food log (main screen)
│   │   ├── DashboardPage.tsx            ← Charts + stats
│   │   ├── HistoryPage.tsx              ← Calendar + list view of past days
│   │   └── SettingsPage.tsx             ← Profile, goals, notifications
│   │
│   ├── components/
│   │   ├── layout/
│   │   │   ├── BottomNav.tsx            ← Mobile navigation bar (4 tabs)
│   │   │   ├── PageHeader.tsx           ← Top bar with title + optional action
│   │   │   └── AppShell.tsx             ← Wraps pages with nav + header
│   │   │
│   │   ├── auth/
│   │   │   └── GoogleSignInButton.tsx
│   │   │
│   │   ├── onboarding/
│   │   │   ├── StepBasicInfo.tsx        ← Name, age, gender, height, weight
│   │   │   ├── StepGoalSetup.tsx        ← Target weight, activity, goal pace
│   │   │   ├── StepCalorieGoal.tsx      ← Show BMR/TDEE, let user choose method
│   │   │   └── StepNotification.tsx     ← Optional reminder setup
│   │   │
│   │   ├── log/
│   │   │   ├── MealSlot.tsx             ← Expandable card for each meal
│   │   │   ├── MealEntryModal.tsx       ← Modal: food search + manual entry
│   │   │   ├── FoodSearchInput.tsx      ← Search bar with debounce
│   │   │   ├── FoodSearchResults.tsx    ← Combined results list
│   │   │   ├── FoodResultCard.tsx       ← Single food item result
│   │   │   ├── ManualEntryForm.tsx      ← Simple kcal + name form
│   │   │   ├── DailySummaryBar.tsx      ← Sticky bottom: total + deficit
│   │   │   └── CalorieRing.tsx          ← SVG ring showing % of goal consumed
│   │   │
│   │   ├── charts/
│   │   │   ├── WeightChart.tsx          ← Line chart: weight over time
│   │   │   ├── DailyCalorieChart.tsx    ← Bar chart: daily intake vs goal (30d)
│   │   │   ├── CumulativeDeficitChart.tsx ← Area chart: running deficit over time
│   │   │   ├── MealBreakdownChart.tsx   ← Donut: avg kcal per meal category
│   │   │   └── WeeklyPatternChart.tsx   ← Bar: avg calories by day of week
│   │   │
│   │   ├── history/
│   │   │   ├── CalendarView.tsx         ← Month calendar with color-coded days
│   │   │   ├── ListView.tsx             ← Chronological day cards
│   │   │   └── DayDetailModal.tsx       ← Tap a day → full meal breakdown
│   │   │
│   │   └── ui/
│   │       ├── Button.tsx
│   │       ├── Card.tsx
│   │       ├── Modal.tsx
│   │       ├── ProgressBar.tsx
│   │       ├── Badge.tsx
│   │       ├── Input.tsx
│   │       ├── Select.tsx
│   │       ├── Toggle.tsx
│   │       └── Spinner.tsx
│   │
│   ├── store/
│   │   ├── authStore.ts                 ← Firebase user, loading state
│   │   ├── profileStore.ts              ← User profile + goals (Zustand + Firestore)
│   │   └── logStore.ts                  ← Daily logs + weight entries (Zustand + Firestore)
│   │
│   ├── hooks/
│   │   ├── useAuth.ts                   ← Auth state + Google sign-in/out
│   │   ├── useProfile.ts                ← Profile CRUD
│   │   ├── useDailyLog.ts               ← Today's log CRUD
│   │   ├── useHistory.ts                ← Fetch past N days of logs
│   │   ├── useWeightLog.ts              ← Weight entries CRUD
│   │   ├── useFoodSearch.ts             ← Hybrid food search logic
│   │   └── useNotifications.ts          ← Push notification setup + scheduling
│   │
│   ├── services/
│   │   ├── firestoreService.ts          ← All Firestore read/write functions
│   │   └── nutritionixService.ts        ← Nutritionix API wrapper
│   │
│   ├── data/
│   │   └── southIndianFoods.ts          ← Full curated South Indian food DB
│   │
│   └── utils/
│       ├── bmr.ts                       ← Mifflin-St Jeor BMR + TDEE calculator
│       ├── deficit.ts                   ← Deficit calculation helpers
│       ├── dateHelpers.ts               ← Date formatting utilities
│       └── exportExcel.ts               ← ExcelJS export (mirrors original sheet)
│
├── .env.example
├── .env                                 ← Fill with actual Firebase + Nutritionix keys
├── index.html
├── tailwind.config.ts
├── vite.config.ts
├── tsconfig.json
└── package.json
```

---

## 4. ENVIRONMENT VARIABLES

### `.env.example`
```
VITE_FIREBASE_API_KEY=your_api_key
VITE_FIREBASE_AUTH_DOMAIN=your_project.firebaseapp.com
VITE_FIREBASE_PROJECT_ID=your_project_id
VITE_FIREBASE_STORAGE_BUCKET=your_project.appspot.com
VITE_FIREBASE_MESSAGING_SENDER_ID=your_sender_id
VITE_FIREBASE_APP_ID=your_app_id
VITE_FIREBASE_VAPID_KEY=your_vapid_key_for_push_notifications

VITE_NUTRITIONIX_APP_ID=your_nutritionix_app_id
VITE_NUTRITIONIX_API_KEY=your_nutritionix_api_key
```

---

## 5. FIREBASE SETUP

### `src/firebase.ts`

```typescript
import { initializeApp } from 'firebase/app'
import { getAuth, GoogleAuthProvider } from 'firebase/auth'
import { getFirestore, enableIndexedDbPersistence } from 'firebase/firestore'

const firebaseConfig = {
  apiKey: import.meta.env.VITE_FIREBASE_API_KEY,
  authDomain: import.meta.env.VITE_FIREBASE_AUTH_DOMAIN,
  projectId: import.meta.env.VITE_FIREBASE_PROJECT_ID,
  storageBucket: import.meta.env.VITE_FIREBASE_STORAGE_BUCKET,
  messagingSenderId: import.meta.env.VITE_FIREBASE_MESSAGING_SENDER_ID,
  appId: import.meta.env.VITE_FIREBASE_APP_ID,
}

const app = initializeApp(firebaseConfig)
export const auth = getAuth(app)
export const db = getFirestore(app)
export const googleProvider = new GoogleAuthProvider()

// Enable offline persistence so users can log meals without internet
enableIndexedDbPersistence(db).catch((err) => {
  console.warn('Firestore offline persistence failed:', err.code)
})
```

### Firestore Collections Schema

```
users/
  {userId}/                             ← document: user profile
    name: string
    age: number
    gender: 'male' | 'female'
    heightCm: number
    currentWeightKg: number
    targetWeightKg: number
    activityLevel: 'sedentary' | 'light' | 'moderate' | 'very_active'
    goalPace: 0.5 | 1.0                 ← kg per week
    calorieMethod: 'bmr' | 'tdee' | 'custom'
    dailyGoalKcal: number               ← the final chosen daily calorie limit
    bmrKcal: number                     ← stored for reference
    tdeeKcal: number                    ← stored for reference
    notificationEnabled: boolean
    notificationTime: string | null     ← "20:00" format, null if disabled
    onboardingComplete: boolean
    createdAt: Timestamp

  logs/
    {YYYY-MM-DD}/                       ← document: one per day
      date: string                      ← "YYYY-MM-DD"
      coffee: number
      breakfast: number
      lunch: number
      snacks: number
      dinner: number
      others: number
      total: number                     ← sum of all 6 (computed on write)
      deficitBMR: number                ← bmrKcal - total
      deficitMax: number                ← dailyGoalKcal - total
      updatedAt: Timestamp

  weight_logs/
    {YYYY-MM-DD}/                       ← document: one per weigh-in
      date: string
      weightKg: number
      createdAt: Timestamp

  custom_foods/
    {foodId}/                           ← user-created food items
      name: string
      kcal: number
      serving: string
      category: 'coffee' | 'breakfast' | 'lunch' | 'snacks' | 'dinner' | 'others'
      createdAt: Timestamp
```

### Firestore Security Rules

Create `firestore.rules`:
```
rules_version = '2';
service cloud.firestore {
  match /databases/{database}/documents {
    match /users/{userId}/{document=**} {
      allow read, write: if request.auth != null && request.auth.uid == userId;
    }
  }
}
```

---

## 6. AUTHENTICATION

### Auth Flow
1. App loads → check Firebase auth state
2. If no user → show `AuthPage` (full-screen Google sign-in)
3. If user exists but `onboardingComplete === false` → redirect to `OnboardingPage`
4. If user exists and onboarding done → show `HomePage`

### `AuthPage.tsx`
- Full-screen centered layout
- App name: **"KcalTrack"** 
- Tagline: "Your personal calorie companion"
- Single button: "Continue with Google" with Google logo
- Call `signInWithPopup(auth, googleProvider)`
- After sign-in, check Firestore for existing profile
- If no profile doc exists → create one with `onboardingComplete: false` → redirect to onboarding
- If profile exists → redirect to home

### Auth Guard in `App.tsx`
- Use `onAuthStateChanged` to watch auth state
- Show full-page spinner while auth state is loading
- Route protection: unauthenticated users always land on `/auth`

---

## 7. ONBOARDING

Multi-step form, 4 steps with a progress bar at the top (Step 1 of 4). Only shown once. Data saved to Firestore on final step.

### Step 1 — Basic Info
Fields:
- **Name** (text) — used for personalised greetings
- **Age** (number, 10–100)
- **Gender** (toggle: Male / Female) — needed for Mifflin-St Jeor
- **Height** (number, cm, 100–250)
- **Current Weight** (number, kg, 30–300)

### Step 2 — Goal Setup
Fields:
- **Target Weight** (number, kg) — must be less than current weight
- **Activity Level** (radio):
  - 🪑 Sedentary — Desk job, little movement
  - 🚶 Lightly Active — Light walks, 1–3x exercise/week
  - 🏃 Moderately Active — 3–5x exercise/week
  - 💪 Very Active — Physical job or intense training
- **Goal Pace** (radio):
  - Gradual — Lose 0.5 kg/week
  - Aggressive — Lose 1.0 kg/week (hard floor: never allow goal below 1200 kcal)

### Step 3 — Calorie Goal
Calculate and display BMR + TDEE after Step 2. Show the user:

```
Your Numbers:
  BMR:  1,600 kcal/day  (calories burned at complete rest)
  TDEE: 1,920 kcal/day  (with your activity level)

How would you like to set your daily calorie goal?

○ Use TDEE — 1,920 kcal  [Recommended — most accurate]
○ Use BMR  — 1,600 kcal  [Conservative]
○ Custom   — [____] kcal  [Set your own target]
```

Store the chosen value as `dailyGoalKcal` in the profile.
Also store `bmrKcal` and `tdeeKcal` separately for reference.

### Step 4 — Notifications (Optional)
```
Would you like a daily reminder to log your meals?

○ Yes — Remind me at: [Time picker, default 8:00 PM]
○ No thanks

[If Yes selected:]
  → Request browser notification permission
  → If permission denied by browser → show message:
    "Notifications blocked in browser settings. You can enable 
     them later in Settings."
  → Store notificationEnabled + notificationTime in Firestore
```

**Important:** If user selects "No thanks", set `notificationEnabled: false` and `notificationTime: null`. Never request notification permission if user said no.

Final step saves full profile to Firestore, sets `onboardingComplete: true`, redirects to HomePage.

---

## 8. HOME PAGE — TODAY'S LOG

This is the primary screen. Mobile-first design.

### Layout
```
┌────────────────────────────────┐
│  PageHeader: "Today, Apr 22"   │
│  [Weight Log button top-right] │
├────────────────────────────────┤
│  CalorieRing                   │
│  "1,240 / 1,600 kcal"          │
│  "360 kcal deficit today"      │
├────────────────────────────────┤
│  MealSlot: ☕ Coffee            │
│  MealSlot: 🍳 Breakfast         │
│  MealSlot: 🍽️  Lunch            │
│  MealSlot: 🧃 Snacks            │
│  MealSlot: 🍛 Dinner            │
│  MealSlot: 🔣 Others            │
├────────────────────────────────┤
│  DailySummaryBar (sticky)      │
│  Total: 1,240 | Deficit: +360  │
└────────────────────────────────┘
```

### CalorieRing
- SVG-based circular progress ring
- Shows `total / dailyGoalKcal`
- Color:
  - Green: under 85% of goal
  - Yellow: 85–100%
  - Red: over 100% (ate more than goal)
- Center text: total kcal eaten + "kcal" label
- Below ring: deficit line ("360 kcal deficit" in green, or "200 kcal over" in red)

### MealSlot Component
Each meal slot is an expandable card:

**Collapsed state:**
```
☕ Coffee                    39 kcal  [+]
```

**Expanded state:**
```
☕ Coffee
  [+ Add Food]
  ─────────────────────────────
  Filter Coffee (1 cup)    57 kcal  [×]
  ─────────────────────────────
  Total: 57 kcal
```

Tapping **[+ Add Food]** opens `MealEntryModal`.

### MealEntryModal
Full-screen bottom sheet on mobile. Contains:

**Tab 1: Search**
```
[🔍 Search food...                    ]

Results:
─── My Foods ─────────────────────────
🏠 Amma's Sambar          80 kcal/cup

─── South Indian ──────────────────────  [✅ IFCT Verified]
🍛 Idli (1 piece, ~40g)   58 kcal
🍛 Plain Dosa (1 piece)   133 kcal

─── General ───────────────────────────  [⚠️ Estimate]
   Nutritionix results here
```

Each result card:
- Food name + serving size
- Kcal per serving
- Source badge (✅ IFCT Verified / ⚠️ Estimate / 📝 My Food)
- Quantity adjuster: `[-] 1 [+]`
- [Add] button → adds `quantity × kcal` to the meal slot

**Tab 2: Manual Entry**
```
Food name (optional): [________________]
Calories:             [____] kcal
[Save to My Foods checkbox]
[Add to [MealName]]
```

If "Save to My Foods" is checked, save to `custom_foods` collection in Firestore.

### DailySummaryBar
Sticky bottom bar (above BottomNav):
```
Total: 1,240 kcal  |  Deficit (BMR): +360  |  Deficit (Goal): +360
```
Color code deficits green if positive (ate less than goal), red if negative.

### Weight Log (top-right button on Home)
Tapping opens a small modal:
```
Log Today's Weight
[____] kg
[Save]
```
Saves to `weight_logs/{today}` in Firestore.

### Data Persistence
- On every meal update, write the full day's document to Firestore immediately.
- Load today's log from Firestore on page mount (Firestore offline cache handles no-internet case).
- Use optimistic updates: update local Zustand state immediately, then sync to Firestore.

---

## 9. FOOD SEARCH LOGIC

### `useFoodSearch.ts` — Hybrid Search

```typescript
// Search priority:
// 1. User's custom_foods (from Firestore, cached in Zustand)
// 2. Built-in southIndianFoods (instant, no API)
// 3. Nutritionix API (debounced, 400ms delay, min 2 chars)

// Return shape:
interface FoodResult {
  id: string
  name: string
  kcal: number
  serving: string
  category: string
  source: 'custom' | 'ifct' | 'nutritionix'
}
```

Search is case-insensitive. South Indian DB searched first by substring match on `name`.

### `services/nutritionixService.ts`

```typescript
const BASE_URL = 'https://trackapi.nutritionix.com/v2'

// Natural language endpoint: POST /natural/nutrients
// Instant search endpoint: GET /search/instant?query=...

// Use instant search for autocomplete results
// Use natural/nutrients when user selects a specific food to get exact kcal
```

Headers required:
```
x-app-id: VITE_NUTRITIONIX_APP_ID
x-app-key: VITE_NUTRITIONIX_API_KEY
```

### Source Badges
Always render source badges on every food result:
- `✅ IFCT Verified` — orange background (trust: highest)
- `⚠️ Estimate` — yellow background (trust: medium, from Nutritionix)
- `📝 My Food` — blue background (trust: user-defined)

---

## 10. SOUTH INDIAN FOOD DATABASE

### File: `src/data/southIndianFoods.ts`

**Source:** Indian Food Composition Tables 2017 (IFCT 2017), National Institute of Nutrition (NIN), Hyderabad, ICMR. Secondary: "Nutritive Value of Indian Foods", NIN 2016.

Every entry must use only IFCT/NIN data. No blog estimates. Implement all entries below completely:

```typescript
export interface FoodItem {
  id: string
  name: string
  kcal: number
  serving: string
  category: 'coffee' | 'breakfast' | 'lunch' | 'snacks' | 'dinner' | 'others'
  source: 'IFCT2017' | 'NIN2016'
}

export const southIndianFoods: FoodItem[] = [
  // ── BEVERAGES / COFFEE ──────────────────────────────────────────
  { id: 'si_001', name: 'Filter Coffee with milk and sugar (1 cup, 150ml)', kcal: 57,  serving: '1 cup (150ml)',  category: 'coffee',    source: 'IFCT2017' },
  { id: 'si_002', name: 'Filter Coffee, no sugar (1 cup, 150ml)',           kcal: 30,  serving: '1 cup (150ml)',  category: 'coffee',    source: 'IFCT2017' },
  { id: 'si_003', name: 'Masala Chai with milk and sugar (1 cup)',          kcal: 55,  serving: '1 cup (150ml)',  category: 'coffee',    source: 'NIN2016'  },
  { id: 'si_004', name: 'Buttermilk / Chaas, plain (1 glass, 200ml)',       kcal: 30,  serving: '1 glass (200ml)',category: 'coffee',    source: 'IFCT2017' },
  { id: 'si_005', name: 'Fresh Coconut Water (1 glass, 240ml)',             kcal: 46,  serving: '1 glass (240ml)',category: 'coffee',    source: 'IFCT2017' },
  { id: 'si_006', name: 'Fresh Lime Water, salted (1 glass, 240ml)',        kcal: 15,  serving: '1 glass (240ml)',category: 'coffee',    source: 'NIN2016'  },
  { id: 'si_007', name: 'Fresh Lime Water, sweet (1 glass, 240ml)',         kcal: 60,  serving: '1 glass (240ml)',category: 'coffee',    source: 'NIN2016'  },
  { id: 'si_008', name: 'Mango Lassi (1 glass, 250ml)',                     kcal: 160, serving: '1 glass (250ml)',category: 'coffee',    source: 'NIN2016'  },
  { id: 'si_009', name: 'Plain Lassi / Sweet Lassi (1 glass, 250ml)',       kcal: 118, serving: '1 glass (250ml)',category: 'coffee',    source: 'IFCT2017' },

  // ── BREAKFAST ───────────────────────────────────────────────────
  { id: 'si_010', name: 'Idli (1 piece, ~40g)',                             kcal: 58,  serving: '1 piece (~40g)', category: 'breakfast', source: 'IFCT2017' },
  { id: 'si_011', name: 'Plain Dosa (1 piece, ~80g)',                       kcal: 133, serving: '1 piece (~80g)', category: 'breakfast', source: 'IFCT2017' },
  { id: 'si_012', name: 'Masala Dosa (1 piece, ~130g with filling)',        kcal: 215, serving: '1 piece (~130g)',  category: 'breakfast', source: 'IFCT2017' },
  { id: 'si_013', name: 'Rava Dosa (1 piece, ~80g)',                        kcal: 148, serving: '1 piece (~80g)',  category: 'breakfast', source: 'IFCT2017' },
  { id: 'si_014', name: 'Set Dosa (1 piece, ~70g)',                         kcal: 116, serving: '1 piece (~70g)',  category: 'breakfast', source: 'IFCT2017' },
  { id: 'si_015', name: 'Uttapam (1 piece, ~100g)',                         kcal: 175, serving: '1 piece (~100g)', category: 'breakfast', source: 'IFCT2017' },
  { id: 'si_016', name: 'Upma (1 cup cooked, ~180g)',                       kcal: 220, serving: '1 cup (~180g)',   category: 'breakfast', source: 'IFCT2017' },
  { id: 'si_017', name: 'Ven Pongal / Khara Pongal (1 cup, ~180g)',         kcal: 268, serving: '1 cup (~180g)',   category: 'breakfast', source: 'IFCT2017' },
  { id: 'si_018', name: 'Sweet Pongal / Sakkarai Pongal (1 cup, ~180g)',    kcal: 315, serving: '1 cup (~180g)',   category: 'breakfast', source: 'IFCT2017' },
  { id: 'si_019', name: 'Poha / Aval Upma (1 cup cooked, ~160g)',           kcal: 244, serving: '1 cup (~160g)',   category: 'breakfast', source: 'IFCT2017' },
  { id: 'si_020', name: 'Appam (1 piece, ~60g)',                            kcal: 75,  serving: '1 piece (~60g)',  category: 'breakfast', source: 'IFCT2017' },
  { id: 'si_021', name: 'Puttu (1 serving, ~100g)',                         kcal: 175, serving: '100g',            category: 'breakfast', source: 'IFCT2017' },
  { id: 'si_022', name: 'Pesarattu / Green Moong Dosa (1 piece, ~80g)',     kcal: 95,  serving: '1 piece (~80g)',  category: 'breakfast', source: 'IFCT2017' },
  { id: 'si_023', name: 'Kuzhi Paniyaram / Paddu (1 piece, ~30g)',          kcal: 63,  serving: '1 piece (~30g)',  category: 'breakfast', source: 'NIN2016'  },
  { id: 'si_024', name: 'Idiyappam / String Hoppers (1 piece, ~35g)',       kcal: 65,  serving: '1 piece (~35g)',  category: 'breakfast', source: 'IFCT2017' },
  { id: 'si_025', name: 'Semiya Upma / Vermicelli Upma (1 cup, ~180g)',     kcal: 210, serving: '1 cup (~180g)',   category: 'breakfast', source: 'NIN2016'  },
  { id: 'si_026', name: 'Rava Idli (1 piece, ~45g)',                        kcal: 72,  serving: '1 piece (~45g)',  category: 'breakfast', source: 'NIN2016'  },
  { id: 'si_027', name: 'Egg Dosa / Mutta Dosa (1 piece, ~110g)',           kcal: 198, serving: '1 piece (~110g)', category: 'breakfast', source: 'NIN2016'  },
  { id: 'si_028', name: 'Bread (1 slice, ~30g, white)',                     kcal: 78,  serving: '1 slice (~30g)',  category: 'breakfast', source: 'IFCT2017' },
  { id: 'si_029', name: 'Bread Omelette (2 slices + 2 eggs)',               kcal: 310, serving: '2 slices + 2 eggs',category:'breakfast', source: 'NIN2016'  },
  { id: 'si_030', name: 'Boiled Egg (1 large, ~50g)',                       kcal: 78,  serving: '1 egg (~50g)',    category: 'breakfast', source: 'IFCT2017' },

  // ── LUNCH MAINS ─────────────────────────────────────────────────
  { id: 'si_031', name: 'Steamed White Rice (1 cup cooked, ~200g)',         kcal: 206, serving: '1 cup (~200g)',   category: 'lunch',     source: 'IFCT2017' },
  { id: 'si_032', name: 'Steamed Brown Rice (1 cup cooked, ~195g)',         kcal: 215, serving: '1 cup (~195g)',   category: 'lunch',     source: 'IFCT2017' },
  { id: 'si_033', name: 'Curd Rice (1 cup, ~220g)',                         kcal: 198, serving: '1 cup (~220g)',   category: 'lunch',     source: 'IFCT2017' },
  { id: 'si_034', name: 'Bisibelebath (1 cup, ~220g)',                      kcal: 230, serving: '1 cup (~220g)',   category: 'lunch',     source: 'IFCT2017' },
  { id: 'si_035', name: 'Tamarind Rice / Puliyodarai (1 cup, ~200g)',       kcal: 280, serving: '1 cup (~200g)',   category: 'lunch',     source: 'IFCT2017' },
  { id: 'si_036', name: 'Lemon Rice (1 cup, ~200g)',                        kcal: 260, serving: '1 cup (~200g)',   category: 'lunch',     source: 'IFCT2017' },
  { id: 'si_037', name: 'Tomato Rice (1 cup, ~200g)',                       kcal: 250, serving: '1 cup (~200g)',   category: 'lunch',     source: 'IFCT2017' },
  { id: 'si_038', name: 'Coconut Rice (1 cup, ~200g)',                      kcal: 290, serving: '1 cup (~200g)',   category: 'lunch',     source: 'IFCT2017' },
  { id: 'si_039', name: 'Vangi Bath / Brinjal Rice (1 cup, ~200g)',         kcal: 255, serving: '1 cup (~200g)',   category: 'lunch',     source: 'NIN2016'  },
  { id: 'si_040', name: 'Vegetable Biryani (1 cup, ~220g)',                 kcal: 300, serving: '1 cup (~220g)',   category: 'lunch',     source: 'NIN2016'  },
  { id: 'si_041', name: 'Chicken Biryani (1 cup, ~250g, mid estimate)',     kcal: 390, serving: '1 cup (~250g)',   category: 'lunch',     source: 'NIN2016'  },
  { id: 'si_042', name: 'Mutton Biryani (1 cup, ~250g, mid estimate)',      kcal: 420, serving: '1 cup (~250g)',   category: 'lunch',     source: 'NIN2016'  },
  { id: 'si_043', name: 'Sambar (1 cup, ~240ml)',                           kcal: 93,  serving: '1 cup (240ml)',   category: 'lunch',     source: 'IFCT2017' },
  { id: 'si_044', name: 'Rasam (1 cup, ~240ml)',                            kcal: 35,  serving: '1 cup (240ml)',   category: 'lunch',     source: 'IFCT2017' },
  { id: 'si_045', name: 'Plain Curd / Yogurt (1 cup, ~200g)',               kcal: 98,  serving: '1 cup (~200g)',   category: 'lunch',     source: 'IFCT2017' },
  { id: 'si_046', name: 'Papad / Appalam (1 piece, fried, ~10g)',           kcal: 48,  serving: '1 piece (~10g)',  category: 'lunch',     source: 'IFCT2017' },
  { id: 'si_047', name: 'Mango Pickle / Avakkai (1 tsp, ~10g)',             kcal: 20,  serving: '1 tsp (~10g)',    category: 'lunch',     source: 'NIN2016'  },

  // ── CURRIES & GRAVIES ────────────────────────────────────────────
  { id: 'si_048', name: 'Dal / Parippu (1 cup, ~200g)',                     kcal: 150, serving: '1 cup (~200g)',   category: 'lunch',     source: 'IFCT2017' },
  { id: 'si_049', name: 'Kootu / Vegetable Kootu (1 cup, ~180g)',           kcal: 135, serving: '1 cup (~180g)',   category: 'lunch',     source: 'IFCT2017' },
  { id: 'si_050', name: 'Poriyal / Dry Vegetable Stir Fry (1 cup, ~150g)', kcal: 105, serving: '1 cup (~150g)',   category: 'lunch',     source: 'IFCT2017' },
  { id: 'si_051', name: 'Avial (1 cup, ~180g)',                             kcal: 155, serving: '1 cup (~180g)',   category: 'lunch',     source: 'IFCT2017' },
  { id: 'si_052', name: 'Chicken Curry (1 cup, ~200g)',                     kcal: 240, serving: '1 cup (~200g)',   category: 'dinner',    source: 'IFCT2017' },
  { id: 'si_053', name: 'Mutton Curry (1 cup, ~200g)',                      kcal: 280, serving: '1 cup (~200g)',   category: 'dinner',    source: 'IFCT2017' },
  { id: 'si_054', name: 'Fish Curry (1 cup, ~200g)',                        kcal: 195, serving: '1 cup (~200g)',   category: 'dinner',    source: 'IFCT2017' },
  { id: 'si_055', name: 'Egg Curry (1 cup, ~200g)',                         kcal: 185, serving: '1 cup (~200g)',   category: 'dinner',    source: 'IFCT2017' },
  { id: 'si_056', name: 'Rajma / Kidney Bean Curry (1 cup, ~200g)',         kcal: 170, serving: '1 cup (~200g)',   category: 'dinner',    source: 'IFCT2017' },
  { id: 'si_057', name: 'Chana Masala (1 cup, ~200g)',                      kcal: 195, serving: '1 cup (~200g)',   category: 'dinner',    source: 'IFCT2017' },

  // ── DINNER / BREAD ───────────────────────────────────────────────
  { id: 'si_058', name: 'Chapati / Roti (1 piece, ~40g, no ghee)',          kcal: 104, serving: '1 piece (~40g)',  category: 'dinner',    source: 'IFCT2017' },
  { id: 'si_059', name: 'Chapati with ghee (1 piece, ~45g)',                kcal: 140, serving: '1 piece (~45g)',  category: 'dinner',    source: 'NIN2016'  },
  { id: 'si_060', name: 'Paratha plain (1 piece, ~60g)',                    kcal: 180, serving: '1 piece (~60g)',  category: 'dinner',    source: 'IFCT2017' },
  { id: 'si_061', name: 'Paratha stuffed aloo (1 piece, ~100g)',            kcal: 260, serving: '1 piece (~100g)', category: 'dinner',    source: 'IFCT2017' },
  { id: 'si_062', name: 'Kerala Parotta (1 piece, ~80g)',                   kcal: 260, serving: '1 piece (~80g)',  category: 'dinner',    source: 'NIN2016'  },
  { id: 'si_063', name: 'Naan (1 piece, ~90g)',                             kcal: 270, serving: '1 piece (~90g)',  category: 'dinner',    source: 'IFCT2017' },
  { id: 'si_064', name: 'Puri (1 piece, ~40g, fried)',                      kcal: 155, serving: '1 piece (~40g)',  category: 'dinner',    source: 'IFCT2017' },
  { id: 'si_065', name: 'Bhatura (1 piece, ~80g)',                          kcal: 240, serving: '1 piece (~80g)',  category: 'dinner',    source: 'IFCT2017' },

  // ── SNACKS ───────────────────────────────────────────────────────
  { id: 'si_066', name: 'Medu Vada (1 piece, ~60g)',                        kcal: 97,  serving: '1 piece (~60g)',  category: 'snacks',    source: 'IFCT2017' },
  { id: 'si_067', name: 'Murukku (1 piece, ~15g)',                          kcal: 78,  serving: '1 piece (~15g)',  category: 'snacks',    source: 'IFCT2017' },
  { id: 'si_068', name: 'Bajji / Pakora (1 piece, ~30g)',                   kcal: 75,  serving: '1 piece (~30g)',  category: 'snacks',    source: 'IFCT2017' },
  { id: 'si_069', name: 'Banana Chips (10 chips, ~30g)',                    kcal: 155, serving: '30g',             category: 'snacks',    source: 'IFCT2017' },
  { id: 'si_070', name: 'Ribbon Pakoda (30g)',                              kcal: 148, serving: '30g',             category: 'snacks',    source: 'NIN2016'  },
  { id: 'si_071', name: 'Thattai / Thattu Vadai (1 piece, ~15g)',           kcal: 62,  serving: '1 piece (~15g)',  category: 'snacks',    source: 'NIN2016'  },
  { id: 'si_072', name: 'Mixture / Bombay Mix (30g)',                       kcal: 140, serving: '30g',             category: 'snacks',    source: 'IFCT2017' },
  { id: 'si_073', name: 'Sundal / Boiled Chickpea Snack (1 cup, ~100g)',    kcal: 150, serving: '1 cup (~100g)',   category: 'snacks',    source: 'IFCT2017' },
  { id: 'si_074', name: 'Samosa (1 piece, ~60g)',                           kcal: 155, serving: '1 piece (~60g)',  category: 'snacks',    source: 'IFCT2017' },
  { id: 'si_075', name: 'Bonda (1 piece, ~50g)',                            kcal: 110, serving: '1 piece (~50g)',  category: 'snacks',    source: 'NIN2016'  },
  { id: 'si_076', name: 'Boiled Peanuts (30g)',                             kcal: 99,  serving: '30g',             category: 'snacks',    source: 'IFCT2017' },
  { id: 'si_077', name: 'Roasted Peanuts (30g)',                            kcal: 167, serving: '30g',             category: 'snacks',    source: 'IFCT2017' },
  { id: 'si_078', name: 'Boiled Corn / Makai (1 medium cob, ~90g)',         kcal: 99,  serving: '1 cob (~90g)',    category: 'snacks',    source: 'IFCT2017' },
  { id: 'si_079', name: 'Ripe Banana / Nendran (1 medium, ~120g)',          kcal: 116, serving: '1 banana (~120g)',category: 'snacks',    source: 'IFCT2017' },
  { id: 'si_080', name: 'Mango (1 cup sliced, ~165g)',                      kcal: 107, serving: '1 cup (~165g)',   category: 'snacks',    source: 'IFCT2017' },
  { id: 'si_081', name: 'Guava (1 medium, ~100g)',                          kcal: 68,  serving: '1 medium (~100g)',category: 'snacks',    source: 'IFCT2017' },
  { id: 'si_082', name: 'Watermelon (1 cup cubed, ~150g)',                  kcal: 46,  serving: '1 cup (~150g)',   category: 'snacks',    source: 'IFCT2017' },
  { id: 'si_083', name: 'Jackfruit (1 cup pieces, ~165g)',                  kcal: 157, serving: '1 cup (~165g)',   category: 'snacks',    source: 'IFCT2017' },

  // ── SWEETS / DESSERT ─────────────────────────────────────────────
  { id: 'si_084', name: 'Kheer / Payasam (1 cup, ~200ml)',                  kcal: 215, serving: '1 cup (200ml)',   category: 'others',    source: 'NIN2016'  },
  { id: 'si_085', name: 'Halwa (1 cup, ~150g)',                             kcal: 330, serving: '1 cup (~150g)',   category: 'others',    source: 'IFCT2017' },
  { id: 'si_086', name: 'Ladoo / Besan Ladoo (1 piece, ~40g)',              kcal: 175, serving: '1 piece (~40g)',  category: 'others',    source: 'IFCT2017' },
  { id: 'si_087', name: 'Gulab Jamun (1 piece, ~40g)',                      kcal: 133, serving: '1 piece (~40g)',  category: 'others',    source: 'IFCT2017' },
  { id: 'si_088', name: 'Mysore Pak (1 piece, ~40g)',                       kcal: 180, serving: '1 piece (~40g)',  category: 'others',    source: 'NIN2016'  },
  { id: 'si_089', name: 'Jalebi (2 pieces, ~40g)',                          kcal: 149, serving: '2 pieces (~40g)', category: 'others',    source: 'IFCT2017' },

  // ── COMMON EVERYDAY OTHERS ───────────────────────────────────────
  { id: 'si_090', name: 'Ghee (1 tsp, ~5g)',                                kcal: 45,  serving: '1 tsp (~5g)',     category: 'others',    source: 'IFCT2017' },
  { id: 'si_091', name: 'Coconut Chutney (2 tbsp, ~30g)',                   kcal: 60,  serving: '2 tbsp (~30g)',   category: 'others',    source: 'NIN2016'  },
  { id: 'si_092', name: 'Tomato Chutney (2 tbsp, ~30g)',                    kcal: 35,  serving: '2 tbsp (~30g)',   category: 'others',    source: 'NIN2016'  },
  { id: 'si_093', name: 'Pickle / Achar (1 tsp, ~10g)',                     kcal: 20,  serving: '1 tsp (~10g)',    category: 'others',    source: 'NIN2016'  },
  { id: 'si_094', name: 'Boiled Potato (1 medium, ~150g)',                  kcal: 130, serving: '1 medium (~150g)',category: 'others',    source: 'IFCT2017' },
]
```

---

## 11. BMR & TDEE CALCULATOR

### `src/utils/bmr.ts`

```typescript
// Mifflin-St Jeor Formula (1990) — most accurate for general population
// BMR = calories burned per day at COMPLETE rest

export function calculateBMR(
  weightKg: number,
  heightCm: number,
  age: number,
  gender: 'male' | 'female'
): number {
  const base = (10 * weightKg) + (6.25 * heightCm) - (5 * age)
  return gender === 'male' ? Math.round(base + 5) : Math.round(base - 161)
}

// TDEE = Total Daily Energy Expenditure
// BMR × activity multiplier = real daily calories burned
export const activityMultipliers = {
  sedentary:    1.2,    // Desk job, barely walks
  light:        1.375,  // 1–3x exercise/week
  moderate:     1.55,   // 3–5x exercise/week
  very_active:  1.725,  // Physical job or intense training
}

export function calculateTDEE(
  bmr: number,
  activityLevel: keyof typeof activityMultipliers
): number {
  return Math.round(bmr * activityMultipliers[activityLevel])
}

// Calorie deficit needed per day to hit goal pace
export function calculateDailyGoal(
  tdee: number,
  goalPaceKgPerWeek: 0.5 | 1.0
): number {
  // 7700 kcal = 1 kg of body fat
  const weeklyDeficit = goalPaceKgPerWeek * 7700
  const dailyDeficit = weeklyDeficit / 7
  const goal = Math.round(tdee - dailyDeficit)
  // Hard floor: never allow calorie goal below 1200 kcal
  return Math.max(1200, goal)
}
```

---

## 12. DEFICIT CALCULATION

### `src/utils/deficit.ts`

```typescript
// Deficit = Goal - Total eaten
// Positive deficit = ate LESS than goal (good for weight loss)
// Negative deficit = ate MORE than goal (surplus)

export function calculateDeficit(goalKcal: number, totalKcal: number): number {
  return goalKcal - totalKcal
}

// Convert calorie deficit to kg equivalent
// 7700 kcal = 1 kg of body fat (more accurate than 7000 used in Jaideep's sheet)
// Note: Jaideep uses 7000 in his Excel. We use 7700 (scientific standard).
// Show user the difference when displaying, or allow them to choose in Settings.
export function kcalToKg(kcal: number): number {
  return parseFloat((kcal / 7700).toFixed(3))
}

// Calculate total cumulative deficit from array of log docs
export function cumulativeDeficit(logs: DailyLog[]): number {
  return logs.reduce((sum, log) => sum + log.deficitMax, 0)
}

// Calculate remaining deficit needed to hit target weight
export function remainingDeficit(
  currentWeightKg: number,
  targetWeightKg: number
): number {
  return Math.max(0, (currentWeightKg - targetWeightKg) * 7700)
}
```

---

## 13. DASHBOARD — CHARTS

All charts use **Recharts**. Dashboard is a scrollable page.

### Top Summary Cards (row of 3, horizontally scrollable on mobile)
```
┌──────────────────┐  ┌──────────────────┐  ┌──────────────────┐
│ Total Deficit    │  │ Weight Lost      │  │ Target Left      │
│ 40,100 kcal      │  │ 5.2 kg           │  │ 22,900 kcal      │
│ all time         │  │ estimated        │  │ 3.0 kg to go     │
└──────────────────┘  └──────────────────┘  └──────────────────┘
```

### Chart 1 — Weight Over Time (`WeightChart.tsx`)
- Recharts `LineChart`
- X axis: dates from weight_logs
- Y axis: kg
- Single line showing actual weight
- Reference line: target weight (dashed, red)
- Tooltip: date + weight
- Shows "No weight data yet" state if empty

### Chart 2 — Daily Calories vs Goal (`DailyCalorieChart.tsx`)
- Recharts `BarChart`
- X axis: last 30 days (date labels, show every 5th)
- Y axis: kcal
- Bars: total intake per day, colored:
  - Green: total < dailyGoalKcal
  - Orange: total within 100 kcal of goal
  - Red: total > dailyGoalKcal
- Reference line: dailyGoalKcal (dashed line)
- Tooltip: date + total kcal + deficit

### Chart 3 — Cumulative Deficit (`CumulativeDeficitChart.tsx`)
- Recharts `AreaChart`
- X axis: all dates with logs
- Y axis: cumulative deficit kcal (primary), kg (secondary on right)
- Shaded area below the line
- Reference line: total target deficit (current weight - target weight) × 7700
- Tooltip: date + cumulative deficit + kg equivalent
- Shows "Goal achieved" indicator if cumulative deficit crosses target

### Chart 4 — Meal Category Breakdown (`MealBreakdownChart.tsx`)
- Recharts `PieChart` (donut style, innerRadius=60)
- One slice per meal category: Coffee / Breakfast / Lunch / Snacks / Dinner / Others
- Colors: distinct palette, one per category
- Values: average kcal per day for each category across all logs
- Tooltip: category name + avg kcal + % of total
- Legend below chart

### Chart 5 — Weekly Pattern (`WeeklyPatternChart.tsx`)
- Recharts `BarChart`
- X axis: Mon, Tue, Wed, Thu, Fri, Sat, Sun
- Y axis: average kcal
- Shows average daily intake by day of week across all history
- Highlight the highest bar (most calories) in a contrasting color
- Below chart: insight text e.g. "You tend to eat most on Saturdays"

---

## 14. HISTORY PAGE

### Toggle at top: `[📅 Calendar] [📋 List]`

### Calendar View (`CalendarView.tsx`)
- Show current month with navigation arrows (prev/next)
- Each day cell filled with a color based on deficit:
  - **Deep green** (`#16a34a`): deficit > 500 kcal (great day)
  - **Light green** (`#86efac`): deficit 100–500 kcal (good day)
  - **Yellow** (`#fde047`): deficit −100 to +100 kcal (neutral)
  - **Light red** (`#fca5a5`): deficit −100 to −500 kcal (over)
  - **Deep red** (`#dc2626`): deficit < −500 kcal (well over)
  - **Gray**: no log for that day
- Tapping a colored day opens `DayDetailModal`

### List View (`ListView.tsx`)
- Chronological cards, most recent first
- Each card shows:
  - Date (formatted nicely: "Monday, Apr 22")
  - Total kcal + deficit (color coded)
  - Mini breakdown bar (thin bar divided into 6 segments by meal)
- Tap card → `DayDetailModal`

### DayDetailModal
- Full meal breakdown: each category + kcal
- Total + both deficit figures
- Date header

---

## 15. SETTINGS PAGE

### Sections:

**Profile**
- Display name, current weight, target weight (all editable)
- Recalculates BMR + TDEE when weight changes, but does NOT auto-change dailyGoalKcal

**Calorie Goal**
- Show: BMR | TDEE | Current Goal
- Allow changing method (BMR / TDEE / Custom)
- Allow editing custom value
- Changes saved to Firestore immediately

**Notifications**
- Toggle: Enable / Disable reminders
- If enabled: time picker
- Save to Firestore
- If enabling for first time: request browser permission
- If browser denied: show instructions to enable in browser settings

**Export**
- [Export to Excel] button → triggers `exportExcel.ts`

**Account**
- [Sign Out] button
- Clears Zustand stores, signs out of Firebase

---

## 16. EXCEL EXPORT

### `src/utils/exportExcel.ts`

Use **ExcelJS**. The exported file must mirror Jaideep's original Excel sheet format exactly.

```typescript
import ExcelJS from 'exceljs'
import { saveAs } from 'file-saver'

export async function exportToExcel(
  logs: DailyLog[],
  weightLogs: WeightLog[],
  profile: UserProfile
) {
  const wb = new ExcelJS.Workbook()

  // ── SHEET 1: Daily Calorie ─────────────────────────────────────
  const sheet1 = wb.addWorksheet('Daily Calorie')

  // Header row — match Jaideep's original column order
  sheet1.columns = [
    { header: 'Date',           key: 'date',        width: 14 },
    { header: 'Coffee',         key: 'coffee',      width: 10 },
    { header: 'Breakfast',      key: 'breakfast',   width: 12 },
    { header: 'Lunch',          key: 'lunch',       width: 10 },
    { header: 'Snacks',         key: 'snacks',      width: 10 },
    { header: 'Dinner',         key: 'dinner',      width: 10 },
    { header: 'Others',         key: 'others',      width: 10 },
    { header: 'Total',          key: 'total',       width: 10 },
    { header: 'Deficit (BMR)',  key: 'deficitBMR',  width: 15 },
    { header: 'Max Deficit',    key: 'deficitMax',  width: 14 },
  ]

  // Style the header row
  const headerRow = sheet1.getRow(1)
  headerRow.eachCell((cell) => {
    cell.font = { bold: true, color: { argb: 'FFFFFFFF' } }
    cell.fill = { type: 'pattern', pattern: 'solid', fgColor: { argb: 'FF2E7D32' } }
    cell.alignment = { horizontal: 'center' }
    cell.border = {
      bottom: { style: 'medium', color: { argb: 'FF1B5E20' } }
    }
  })

  // Data rows
  logs.forEach((log, i) => {
    const row = sheet1.addRow({
      date:       log.date,
      coffee:     log.coffee,
      breakfast:  log.breakfast,
      lunch:      log.lunch,
      snacks:     log.snacks,
      dinner:     log.dinner,
      others:     log.others,
      total:      log.total,
      deficitBMR: log.deficitBMR,
      deficitMax: log.deficitMax,
    })

    // Alternate row background
    const bgColor = i % 2 === 0 ? 'FFF1F8E9' : 'FFFFFFFF'
    row.eachCell((cell) => {
      cell.fill = { type: 'pattern', pattern: 'solid', fgColor: { argb: bgColor } }
    })

    // Color code deficit cells
    const defBMRCell = row.getCell('deficitBMR')
    const defMaxCell = row.getCell('deficitMax')
    ;[defBMRCell, defMaxCell].forEach((cell) => {
      const val = cell.value as number
      cell.font = { color: { argb: val >= 0 ? 'FF2E7D32' : 'FFC62828' } }
    })
  })

  // Side panel — summary stats (column L onwards)
  const totalDeficit = logs.reduce((s, l) => s + l.deficitMax, 0)
  const totalDeficitBMR = logs.reduce((s, l) => s + l.deficitBMR, 0)
  const targetDeficit = (profile.currentWeightKg - profile.targetWeightKg) * 7700

  const summaryData = [
    ['', '', 'Summary'],
    ['', '', 'Total Deficit (kcal)', totalDeficit],
    ['', '', 'Total Deficit (BMR)',  totalDeficitBMR],
    ['', '', 'Target Deficit',       Math.round(targetDeficit)],
    ['', '', 'Target Left',          Math.round(targetDeficit - totalDeficit)],
    ['', '', 'Deficit in kg',        parseFloat((totalDeficit / 7700).toFixed(3))],
    ['', '', 'Target left in kg',    parseFloat(((targetDeficit - totalDeficit) / 7700).toFixed(3))],
  ]
  // Write to columns L, M, N (12, 13, 14) starting row 1
  summaryData.forEach((rowData, i) => {
    const r = sheet1.getRow(i + 1)
    rowData.forEach((val, j) => {
      if (val !== '') r.getCell(12 + j).value = val
    })
  })

  // Per-category averages
  const categories = ['coffee', 'breakfast', 'lunch', 'snacks', 'dinner', 'others'] as const
  const validLogs = logs.filter(l => l.total > 0)
  const avgRow = sheet1.getRow(10)
  avgRow.getCell(12).value = 'Averages'
  categories.forEach((cat, i) => {
    const avg = validLogs.length
      ? Math.round(validLogs.reduce((s, l) => s + l[cat], 0) / validLogs.length)
      : 0
    sheet1.getRow(11 + i).getCell(12).value = cat.charAt(0).toUpperCase() + cat.slice(1)
    sheet1.getRow(11 + i).getCell(13).value = avg
  })

  // ── SHEET 2: Weight Log ────────────────────────────────────────
  const sheet2 = wb.addWorksheet('Weight Log')
  sheet2.columns = [
    { header: 'Date',      key: 'date',     width: 14 },
    { header: 'Weight (kg)', key: 'weight', width: 15 },
  ]
  const wHeaderRow = sheet2.getRow(1)
  wHeaderRow.eachCell((cell) => {
    cell.font = { bold: true, color: { argb: 'FFFFFFFF' } }
    cell.fill = { type: 'pattern', pattern: 'solid', fgColor: { argb: 'FF1565C0' } }
    cell.alignment = { horizontal: 'center' }
  })
  weightLogs.forEach(wl => {
    sheet2.addRow({ date: wl.date, weight: wl.weightKg })
  })

  // ── SHEET 3: Summary ──────────────────────────────────────────
  const sheet3 = wb.addWorksheet('Summary')
  const summaryRows = [
    ['Profile', ''],
    ['Name',             profile.name],
    ['BMR (kcal/day)',   profile.bmrKcal],
    ['TDEE (kcal/day)',  profile.tdeeKcal],
    ['Daily Goal',       profile.dailyGoalKcal],
    ['Current Weight',   profile.currentWeightKg + ' kg'],
    ['Target Weight',    profile.targetWeightKg + ' kg'],
    ['', ''],
    ['Progress', ''],
    ['Days Tracked',     validLogs.length],
    ['Total Deficit',    totalDeficit + ' kcal'],
    ['Deficit in kg',    parseFloat((totalDeficit / 7700).toFixed(2)) + ' kg'],
    ['Target Deficit',   Math.round(targetDeficit) + ' kcal'],
    ['Target Left',      Math.round(targetDeficit - totalDeficit) + ' kcal'],
    ['', ''],
    ['Averages', ''],
    ['Avg Daily Intake', validLogs.length
      ? Math.round(validLogs.reduce((s, l) => s + l.total, 0) / validLogs.length) + ' kcal'
      : '0 kcal'],
  ]
  sheet3.columns = [{ width: 22 }, { width: 20 }]
  summaryRows.forEach(r => {
    const row = sheet3.addRow(r)
    if (r[1] === '') {
      row.getCell(1).font = { bold: true, size: 12 }
    }
  })

  // Save file
  const buffer = await wb.xlsx.writeBuffer()
  const blob = new Blob([buffer], {
    type: 'application/vnd.openxmlformats-officedocument.spreadsheetml.sheet'
  })
  saveAs(blob, `calorie_tracker_export_${new Date().toISOString().slice(0,10)}.xlsx`)
}
```

---

## 17. NOTIFICATIONS

### `public/sw-push.js` — Service Worker
```javascript
self.addEventListener('push', (event) => {
  const data = event.data?.json() ?? {}
  event.waitUntil(
    self.registration.showNotification(data.title || 'KcalTrack', {
      body: data.body || "Time to log your meals! 🍛",
      icon: '/favicon.ico',
      badge: '/favicon.ico',
      data: { url: '/' }
    })
  )
})

self.addEventListener('notificationclick', (event) => {
  event.notification.close()
  event.waitUntil(clients.openWindow(event.notification.data?.url || '/'))
})
```

### `hooks/useNotifications.ts`
```typescript
// Request permission and register service worker for push
// Schedule daily notification at user's preferred time using
// a lightweight approach: check time on app focus/visibility change
// Full Web Push requires a push server (use Firebase Cloud Messaging
// as the push service — it's already in the Firebase free tier)

// Implementation:
// 1. Register sw-push.js via navigator.serviceWorker.register
// 2. Subscribe to FCM push via getToken(messaging, { vapidKey })
// 3. Store FCM token in Firestore user profile
// 4. Use Firebase Cloud Functions (free tier: 125k invocations/month)
//    to send scheduled push at user's notification time
//    — Cloud Function runs on a Pub/Sub schedule (every hour)
//    — Checks all users whose notification_time matches current hour
//    — Sends FCM push to their stored token
```

---

## 18. DESIGN SYSTEM

### Theme
- **Primary color:** `#2E7D32` (deep green — health/nature)
- **Accent:** `#FF6F00` (amber — energy/calories)
- **Background:** `#F9FBF9` (near white with green tint)
- **Surface:** `#FFFFFF`
- **Text primary:** `#1A1A1A`
- **Text secondary:** `#6B7280`
- **Success:** `#16A34A`
- **Warning:** `#D97706`
- **Error:** `#DC2626`

### Typography
- **Font:** `'DM Sans'` (Google Fonts) — modern, clean, Indian-brand-safe
- Headings: DM Sans 700
- Body: DM Sans 400
- Numbers/stats: DM Sans 600 (tabular nums)

Add to `index.html`:
```html
<link href="https://fonts.googleapis.com/css2?family=DM+Sans:wght@400;500;600;700&display=swap" rel="stylesheet">
```

### Responsive Breakpoints
- Default: mobile (375px+)
- `md:` 768px — tablet
- `lg:` 1024px — desktop
- Page wrapper: `max-w-7xl mx-auto px-4 sm:px-6 lg:px-8` — full responsive width
- Do NOT use `max-w-md` on page wrappers. The app must use full screen width at all breakpoints.

### Bottom Navigation
4 tabs, icons from lucide-react:
```
[🏠 Today] [📊 Dashboard] [📅 History] [⚙️ Settings]
```
Active tab: primary green color. Inactive: gray.

---

## 18B. RESPONSIVE LAYOUT SPEC

This is a fully responsive web app. It must look and work correctly at every screen size — phone, tablet, and desktop. The layout structure changes significantly across breakpoints.

### AppShell Structure

**Mobile (< 768px):**
```
┌─────────────────────────┐
│       PageHeader        │
├─────────────────────────┤
│                         │
│      Page Content       │
│      (full width)       │
│                         │
├─────────────────────────┤
│       BottomNav         │
└─────────────────────────┘
```

**Tablet (768px – 1023px):**
```
┌───────┬─────────────────────┐
│       │     PageHeader      │
│ Side  ├─────────────────────┤
│  Nav  │                     │
│(icons │   Page Content      │
│ only, │   (full width)      │
│ 64px) │                     │
└───────┴─────────────────────┘
```

**Desktop (1024px+):**
```
┌─────────────┬──────────────────────────────┐
│             │         PageHeader           │
│   Sidebar   ├──────────────────────────────┤
│  (labels +  │                              │
│   icons,    │      Page Content            │
│   240px)    │      (multi-column)          │
│             │                              │
└─────────────┴──────────────────────────────┘
```

### Navigation Component Behaviour

```
Mobile  (< 768px):  BottomNav — fixed bottom bar, 4 icon+label tabs
Tablet  (768–1023px): SideNav — fixed left, 64px wide, icons only,
                      labels appear as tooltips on hover
Desktop (1024px+):  SideNav — fixed left, 240px wide, icons + labels,
                    always visible

Content area offset:
  Mobile:  pb-16 (padding for bottom nav)
  Tablet:  ml-16 (offset for icon-only sidebar)
  Desktop: ml-60 (offset for full sidebar)
```

Sidebar nav items (same 4 as bottom nav):
```
🏠  Today
📊  Dashboard
📅  History
⚙️  Settings
```
Bottom of sidebar on desktop: user avatar + name + sign out button.

### Home Page Layout

**Mobile:** Single column, stacked vertically.
```
CalorieRing (centered, 120px)
Meal Slots (Coffee → Others, full width cards)
DailySummaryBar (sticky bottom, above BottomNav)
```

**Desktop:** Two-column split.
```
┌──────────────────────┬────────────────────────┐
│   Left Col (60%)     │   Right Col (40%)      │
│                      │                        │
│   Meal Slots         │   CalorieRing (200px)  │
│   Coffee             │                        │
│   Breakfast          │   Today's Summary      │
│   Lunch              │   ─────────────────    │
│   Snacks             │   Total:  1,240 kcal   │
│   Dinner             │   Goal:   1,600 kcal   │
│   Others             │   Deficit: +360 kcal   │
│                      │                        │
│                      │   [Log Weight]         │
└──────────────────────┴────────────────────────┘
```
On desktop, remove the sticky DailySummaryBar — the summary lives in the right column instead.

### Dashboard Layout

**Mobile:** Charts stacked vertically, full width.

**Desktop:**
```
Top row — 3 stat cards (equal width, 3 columns):
┌─────────────────┬─────────────────┬─────────────────┐
│  Total Deficit  │  Weight Lost    │  Target Left    │
│  40,100 kcal    │  5.2 kg         │  22,900 kcal    │
└─────────────────┴─────────────────┴─────────────────┘

Chart grid — 2×2:
┌──────────────────────┬──────────────────────┐
│  Daily Calories      │  Cumulative Deficit  │
│  Bar Chart           │  Area Chart          │
├──────────────────────┼──────────────────────┤
│  Meal Breakdown      │  Weekly Pattern      │
│  Donut Chart         │  Bar Chart           │
└──────────────────────┴──────────────────────┘

Weight chart — full width below grid.
```

### History Layout

**Mobile:** Full-width calendar or list, DayDetailModal as bottom sheet.

**Desktop:** Two-panel side by side. No modal needed.
```
┌──────────────────────┬────────────────────────┐
│                      │                        │
│   Calendar / List    │   Day Detail Panel     │
│   (left, 55%)        │   (right, 45%)         │
│                      │                        │
│   Click a day →      │   Shows selected day   │
│   highlights it      │   meal breakdown       │
│                      │   always visible       │
│                      │   (not a modal)        │
└──────────────────────┴────────────────────────┘
Default right panel state: "Select a day to see details"
```

### Settings Layout

**Mobile:** Stacked sections, full width.

**Desktop:** Two-column settings panel.
```
┌──────────────────┬───────────────────────────┐
│  Settings Nav    │  Active Section Content   │
│  (left, 220px)   │  (right, remaining width) │
│                  │                           │
│  › Profile       │  [Section renders here]   │
│  › Calorie Goal  │                           │
│  › Notifications │                           │
│  › Export        │                           │
│  › Account       │                           │
└──────────────────┴───────────────────────────┘
```

### MealEntryModal Responsive Behaviour

```
Mobile:   Full-screen bottom sheet (slides up from bottom)
Tablet:   Bottom sheet, max-height 70vh
Desktop:  Right-side slide-over panel, 420px wide, full height
          (slides in from the right edge)
          OR centered modal, max-w-lg
```

### Tailwind Classes Reference

Use these consistently throughout the codebase:

```
Page wrapper:         max-w-7xl mx-auto px-4 sm:px-6 lg:px-8
Two-column layout:    grid grid-cols-1 lg:grid-cols-2 gap-6
Three-column cards:   grid grid-cols-1 sm:grid-cols-3 gap-4
Chart grid (2×2):     grid grid-cols-1 md:grid-cols-2 gap-6
Sidebar width:        w-16 md:w-16 lg:w-60
Content ml offset:    ml-0 md:ml-16 lg:ml-60
Bottom padding mob:   pb-16 md:pb-0
CalorieRing size:     w-32 h-32 md:w-40 md:h-40 lg:w-48 lg:h-48
Card padding:         p-4 sm:p-6
Font size headings:   text-xl sm:text-2xl lg:text-3xl
```

### Charts — Always Use ResponsiveContainer

Every Recharts chart must use:
```tsx
<ResponsiveContainer width="100%" height={280}>
  {/* chart */}
</ResponsiveContainer>
```
Never hardcode pixel widths on charts. They must reflow naturally with their container.

---

## 19. PWA CONFIGURATION

### `vite.config.ts`
Use `vite-plugin-pwa` with:
```typescript
VitePWA({
  registerType: 'autoUpdate',
  manifest: {
    name: 'KcalTrack',
    short_name: 'KcalTrack',
    description: 'Your personal calorie companion',
    theme_color: '#2E7D32',
    background_color: '#F9FBF9',
    display: 'standalone',
    start_url: '/',
    icons: [
      { src: '/icon-192.png', sizes: '192x192', type: 'image/png' },
      { src: '/icon-512.png', sizes: '512x512', type: 'image/png' },
    ]
  }
})
```

### `public/manifest.json`
Match the above PWA config.

---

## 20. PACKAGE.JSON DEPENDENCIES

```json
{
  "dependencies": {
    "react": "^18.3.1",
    "react-dom": "^18.3.1",
    "react-router-dom": "^6.26.0",
    "firebase": "^10.13.0",
    "zustand": "^4.5.4",
    "recharts": "^2.12.7",
    "exceljs": "^4.4.0",
    "file-saver": "^2.0.5",
    "lucide-react": "^0.427.0",
    "date-fns": "^3.6.0"
  },
  "devDependencies": {
    "@types/react": "^18.3.3",
    "@types/react-dom": "^18.3.0",
    "@types/file-saver": "^2.0.7",
    "@vitejs/plugin-react": "^4.3.1",
    "autoprefixer": "^10.4.20",
    "postcss": "^8.4.41",
    "tailwindcss": "^3.4.10",
    "typescript": "^5.5.3",
    "vite": "^5.4.1",
    "vite-plugin-pwa": "^0.20.1"
  }
}
```

---

## 21. ZUSTAND STORES

### `store/profileStore.ts`
```typescript
interface ProfileState {
  profile: UserProfile | null
  loading: boolean
  setProfile: (p: UserProfile) => void
  updateProfile: (updates: Partial<UserProfile>) => Promise<void>
  fetchProfile: (userId: string) => Promise<void>
}
// Persist to Firestore on every update
// Also cache in localStorage for instant load
```

### `store/logStore.ts`
```typescript
interface LogState {
  todayLog: DailyLog
  recentLogs: DailyLog[]       // last 90 days, for charts
  weightLogs: WeightLog[]
  customFoods: CustomFood[]
  updateMeal: (meal: MealKey, kcal: number) => Promise<void>
  logWeight: (kg: number, date: string) => Promise<void>
  fetchHistory: (days: number) => Promise<void>
  addCustomFood: (food: CustomFood) => Promise<void>
}
```

---

## 22. ERROR STATES & LOADING STATES

Every page must handle:
- **Loading:** Show `<Spinner />` centered on page
- **Empty state:** Friendly message with call to action (e.g., "No logs yet! Start by logging today's meals.")
- **Error state:** "Something went wrong. Please try again." with retry button
- **Offline state:** Yellow banner at top: "You're offline — changes will sync when reconnected"

---

## 23. SETUP INSTRUCTIONS (README.md)

Generate a `README.md` with:

```markdown
# KcalTrack — Calorie Tracker

## Setup

### 1. Firebase
1. Create a project at https://console.firebase.google.com
2. Enable **Authentication** → Sign-in methods → Google
3. Create **Firestore Database** (start in production mode)
4. Add **Firestore Security Rules** from `firestore.rules`
5. Enable **Firebase Hosting**
6. Enable **Firebase Cloud Messaging** (for push notifications)
7. Get your VAPID key from Project Settings → Cloud Messaging
8. Copy config values to `.env`

### 2. Nutritionix API
1. Sign up at https://developer.nutritionix.com (free tier: 500 req/day)
2. Get App ID and API Key
3. Add to `.env`

### 3. Run Locally
npm install
npm run dev

### 4. Deploy
npm run build
firebase deploy
```

---

## 24. FINAL CHECKLIST FOR CLAUDE CODE

Before considering the build complete, verify:

- [ ] All pages render without console errors
- [ ] Google OAuth sign-in works end to end
- [ ] Onboarding saves to Firestore and `onboardingComplete` is set
- [ ] Today's log persists across page refresh (Firestore offline + cache)
- [ ] CalorieRing updates live as meals are added
- [ ] Food search returns South Indian DB results instantly
- [ ] Nutritionix search fires after 400ms debounce
- [ ] Source badges shown on every food result
- [ ] Manual entry works and optionally saves to My Foods
- [ ] All 5 charts render correctly with real data
- [ ] Charts show empty state message when no data
- [ ] History calendar colors are correct for each deficit level
- [ ] DayDetailModal shows correct meal breakdown
- [ ] Excel export produces a properly formatted 3-sheet .xlsx file
- [ ] Notification opt-in/out works, time picker saves to Firestore
- [ ] Sign out clears all state
- [ ] App works offline (Firestore persistence)
- [ ] No TypeScript errors (`npm run tsc --noEmit`)
- [ ] App is installable as PWA (manifest.json correct)
- [ ] Mobile layout looks correct at 375px width
- [ ] `README.md` has complete setup instructions
