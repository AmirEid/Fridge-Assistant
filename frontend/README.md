# Lazy Welcome

A React Native mobile app that turns your fridge contents into AI-generated recipes. Tell the app what ingredients you have and how you want to cook, and it fetches personalized recipe suggestions from an AI backend.

---
RUN SETUP.SH for fast installation
---

## Features

- **Fridge screen** — tap the fridge illustration to open a modal and add ingredients (name, quantity, unit)
- **Stove screen** — tap the stove illustration to configure meal preferences (meal type, prep time, number of servings)
- **Swipeable navigation** — infinite-loop horizontal swipe between the Fridge and Stove screens
- **AI recipe generation** — submitting your preferences sends the data to a backend that generates recipes asynchronously
- **Polling with retry** — the app polls the backend until recipes are ready, with configurable retries and a loading overlay
- **Recipe cards** — results are displayed as swipeable full-screen cards, each showing title, description, prep time, ingredients, and step-by-step instructions
- **Welcome splash** — a brief branded splash screen on first load

---

## Tech Stack

| Layer | Technology |
|---|---|
| Framework | [React Native](https://reactnative.dev/) 0.81 + [Expo](https://expo.dev/) ~54 |
| Language | TypeScript |
| Navigation | [expo-router](https://expo.github.io/router/docs/) + [react-native-pager-view](https://github.com/callstack/react-native-pager-view) |
| Styling | React Native StyleSheet |
| API | REST (fetch) with async polling |

---

## Project Structure

```
app/
  index.tsx          # Root screen — global state hub, overlays (loading, recipes, welcome)
  _layout.tsx        # Expo Router stack layout

components/
  FridgePage.tsx     # Fridge screen with tap-to-open modal
  FridgeForm.tsx     # Ingredient input form (add/remove/edit rows)
  StovePage.tsx      # Stove screen with tap-to-open modal
  StoveForm.tsx      # Meal preferences form (type, prep time, servings)
  PagesLayout.tsx    # Swipeable PagerView wrapper for all screens
  RecipeCards.tsx    # Swipeable recipe result cards
  loadingPage.tsx    # Full-screen loading overlay

hooks/
  showWelcome.ts     # Controls the welcome splash visibility
  usePager.ts        # Infinite-loop PagerView logic
  useSubmit.ts       # Multi-stage submit state machine (build → send → poll → display)

services/
  jsonRequestBuilder.ts  # Formats frontend state into the backend request shape
  sendItemsAPI.ts        # POST /insertItems — sends ingredients, returns job ID
  getRecAPI.ts           # POST /getItems — polls for recipes with exponential retry

constants/
  pages.ts           # Page component registry and loop order
  mealTypes.ts       # Meal type options (Breakfast, Lunch, Dinner, …)
  units.ts           # Ingredient unit options (g, kg, ml, tsp, …)
  dimensions.ts      # Screen dimension helpers

types/               # TypeScript interfaces for all data shapes
styles/              # Stylesheet files per component/screen
```

---

## Getting Started

### Prerequisites

- Node.js 18+
- Expo CLI (`npm install -g expo-cli`)
- A running backend that exposes `/insertItems` and `/getItems`

### Install

```bash
# Clone the repo
git clone <repo-url>
cd Fridge

# Run the setup script (installs npm deps + aligns Expo native packages)
bash setup.sh
```

Or manually:

```bash
npm install
npx expo install
```

### Environment Variables

Create a `.env` file in the project root:

```env
EXPO_PUBLIC_BACKEND_URL=http://<your-backend-host>:<port>
EXPO_PUBLIC_RETRIES=10
```

| Variable | Description |
|---|---|
| `EXPO_PUBLIC_BACKEND_URL` | Base URL of the recipe-generation backend — **auto-updated on every start** (see below) |
| `EXPO_PUBLIC_RETRIES` | Max polling attempts before timing out (default: 10) |

### Run

```bash
# Start Expo dev server (auto-syncs backend IP)
npm start

# Or target a specific platform
npm run ios
npm run android
npm run web
```

Every `npm run *` command automatically runs `scripts/sync-ip.js` before launching Expo, so `EXPO_PUBLIC_BACKEND_URL` is always current — no manual edits needed when switching networks.

---

## Network: Auto IP Sync

### Problem

Local IP addresses (e.g. `192.168.1.x`) are assigned by your router via DHCP and change whenever you switch networks (home Wi-Fi → hotspot → office). Hardcoding the IP in `.env` means the app breaks silently — every fetch times out — until you update the file manually.

### Solution

`scripts/sync-ip.js` detects your machine's current local IP at startup and patches `.env` automatically.

```
scripts/
  sync-ip.js    # Reads current IP via os.networkInterfaces(), rewrites EXPO_PUBLIC_BACKEND_URL in .env
```

**How it works:**
1. Uses Node's built-in `os.networkInterfaces()` — no extra packages.
2. Prefers `en0` (Wi-Fi on macOS), falls back to the first non-internal IPv4 interface found.
3. Reads the port from the existing `EXPO_PUBLIC_BACKEND_URL` value so only the host changes.
4. Overwrites that line in `.env` and logs the result.

**It runs automatically** — all `package.json` start scripts call it first:

```json
"start":   "node scripts/sync-ip.js && expo start",
"ios":     "node scripts/sync-ip.js && expo start --ios",
"android": "node scripts/sync-ip.js && expo start --android",
"web":     "node scripts/sync-ip.js && expo start --web"
```

You only need to set `EXPO_PUBLIC_BACKEND_URL` once (port only really matters) — the host is overwritten on every run.

---

## How It Works

1. The user adds ingredients on the **Fridge** screen and saves them.
2. The user swipes to the **Stove** screen, sets meal type / prep time / servings, and taps **Submit**.
3. `useSubmit` builds the request payload via `jsonRequestBuilder` and POSTs it to `/insertItems`, receiving a `cache_key` (job ID).
4. The app immediately begins polling `/getItems` with that job ID. While waiting, a loading overlay is shown.
5. The backend responds with HTTP 202 while still processing; the app retries every 5 seconds up to `EXPO_PUBLIC_RETRIES` times.
6. On success, recipes are displayed as swipeable cards. The user can close them and submit again.

---

## Backend API Contract

### `POST /insertItems`

**Request body:**
```json
{
  "items": ["chicken 200 g", "rice 1 cup"],
  "mealType": "Dinner",
  "prepTime": 30,
  "servings": 2
}
```

**Response:**
```json
{ "cache_key": 12345 }
```

### `POST /getItems`

**Request body:**
```json
{ "jobId": 12345 }
```

**Response (ready):** HTTP 200
```json
{
  "recipes": [
    {
      "recipeId": 1,
      "title": "Chicken Rice Bowl",
      "desc": "A simple weeknight dinner.",
      "prepTimeMin": 25,
      "ingredientsUsed": "chicken 200g, rice 1 cup",
      "instructions": "1. Cook rice. 2. Pan-fry chicken..."
    }
  ]
}
```

**Response (still processing):** HTTP 202 — app retries automatically.
