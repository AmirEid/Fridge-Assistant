# Fridge Assistant

> Tell it what's in your fridge. Get recipes instantly.

# Fridge Slide

<div align="center">
  <img src="images/Fridge_Screen.jpg" width="20%" alt="Fridge Screen" />
  <img src="images/Fridge%20Content.jpg" width="20%" alt="Fridge Content" />
</div>

# Stove Slide
<div align="center">
  <img src="images/Stove_Screen.jpg" width="20%" alt="Stove Screen" />
  <img src="images/Stove_Content.jpg" width="20%" alt="Stove Content" />
</div>

# AI Output
<div align="center">
  <img src="images/Recipe%20Cards1.jpg" width="20%" alt="Recipe Cards 1" />
  <img src="images/Recipe%20Cards2.jpg" width="20%" alt="Recipe Cards 2" />
  <img src="images/Recipe%20Cards3.jpg" width="20%" alt="Recipe Cards 3" />
</div>

Fridge Assistant is a full-stack mobile app that turns your available ingredients into AI-generated recipes. You input what you have and how you want to cook — the app handles the rest.

---

## The Idea

Most recipe apps make you search. This one works backwards: start with what you already have, and let an AI figure out what you can make with it.

---

## How It Works

```
┌─────────────────────────────────────────────────────────────┐
│                        Mobile App                           │
│                    (React Native / Expo)                    │
│                                                             │
│   🧊 Fridge Screen        🍳 Stove Screen                  │
│   Tap fridge → add        Tap stove → set                  │
│   ingredients             meal type, prep                   │
│   (name, qty, unit)       time & servings                   │
└──────────────────────────┬──────────────────────────────────┘
                           │ POST /insertItems
                           ▼
┌─────────────────────────────────────────────────────────────┐
│                       Java Backend                          │
│                 (JDK HttpServer, port 3000)                 │
│                                                             │
│  1. Validate request                                        │
│  2. Build Gemini prompt                                     │
│  3. Compute job ID (hash of prompt)                         │
│  4. Dispatch AI call on virtual thread  ──────────────────► Gemini API
│  5. Return 202 + cache_key immediately                      │
└──────────────────────────┬──────────────────────────────────┘
                           │
          App polls POST /getItems every 5s
                           │
          202 → still generating
          200 → recipes ready ✓
                           │
                           ▼
┌─────────────────────────────────────────────────────────────┐
│                     Recipe Cards                            │
│           Swipeable full-screen cards per recipe            │
│       Title · Description · Ingredients · Instructions      │
└─────────────────────────────────────────────────────────────┘
```

### Key design decisions

- **Non-blocking backend** — the server never waits on Gemini. It fires the AI call on a Java 21 virtual thread and immediately returns a job ID. The app polls until results are ready.
- **Deterministic job IDs** — the job ID is a hash of the prompt, so identical requests reuse a cached result without hitting Gemini again.
- **Isolated form state** — ingredient and meal inputs use local draft state and only commit to global state on explicit save, preventing partial edits from leaking.

---

## Project Structure

```
Fridge/
├── frontend/          React Native / Expo mobile app
└── backend/           Java 21 REST API + Gemini AI integration
```

Each directory has its own README with full details on architecture, file structure, API contracts, and environment variables.

---

## Quick Start

### 1. Backend

```bash
cd backend
bash setup.sh
```

The script checks your Java and Maven versions, prompts for your Gemini API key, creates `.env`, and compiles the project.

Then start the server:
```bash
mvn exec:java
```

→ Full details: [backend/README.md](backend/README.md)

---

### 2. Frontend

```bash
cd frontend
bash setup.sh
```

The script prompts for your backend URL and retry count, creates `.env`, and installs all Expo dependencies.

Then start the app:
```bash
npx expo start
```

→ Full details: [frontend/README.md](frontend/README.md)

---

## Tech Stack

| | Frontend | Backend |
|---|---|---|
| Language | TypeScript | Java 21 |
| Framework | React Native + Expo 54 | JDK `HttpServer` (no framework) |
| Navigation | expo-router + react-native-pager-view | — |
| AI | — | Google Gemini via GenAI SDK |
| State | React hooks | ConcurrentHashMap (+ file cache) |
| Build | npm / Expo CLI | Maven 3 |

---

## Prerequisites

| Tool | Minimum version |
|---|---|
| Java | 21 |
| Maven | 3.8 |
| Node.js | 18 |
| Expo CLI | latest |
| Gemini API key | [Get one free](https://aistudio.google.com/) |
