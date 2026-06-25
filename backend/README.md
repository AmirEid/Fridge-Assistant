# Lazy Welcome — Backend

A lightweight Java 21 REST API that accepts fridge ingredients and meal preferences, dispatches them to Google Gemini AI, and returns AI-generated recipes. Built on the JDK's built-in `HttpServer` — no external web framework.

---
RUN SETUP.SH for fast installation
---

## How It Works

The backend uses a **non-blocking job queue pattern** to avoid holding the HTTP connection open while Gemini generates recipes (which can take several seconds).

```
Client                    Backend                        Gemini API
  │                          │                               │
  │── POST /insertItems ────►│                               │
  │                          │── validate request            │
  │                          │── compute jobId (hash)        │
  │                          │── spawn virtual thread ──────►│
  │◄─ 202 + cache_key ───────│                               │  (generating...)
  │                          │                               │
  │── POST /getItems ───────►│                               │
  │◄─ 202 (not ready yet) ───│                               │
  │                          │◄────── recipes JSON ──────────│
  │                          │── store in CacheMem           │
  │── POST /getItems ───────►│                               │
  │◄─ 200 + recipes[] ───────│                               │
```

### Step-by-step

1. The client sends ingredients and cooking preferences to `POST /insertItems`.
2. The server validates the request and builds a structured Gemini prompt.
3. A **job ID** is derived from `prompt.hashCode() & Integer.MAX_VALUE` — the same input always produces the same job ID, acting as a natural deduplication key.
4. The Gemini API call is dispatched asynchronously on a **virtual thread** (Java 21 `newVirtualThreadPerTaskExecutor`). The server immediately responds `202 Accepted` with the `cache_key`.
5. When Gemini finishes, the result is stored in `CacheMem` under the job ID.
6. The client polls `POST /getItems` with the job ID. The server returns `202` while the result is not yet ready, and `200` with the recipes once it is.

---

## Tech Stack

| Component | Technology |
|---|---|
| Language | Java 21 |
| Build | Maven 3 |
| HTTP Server | `com.sun.net.httpserver.HttpServer` (JDK built-in) |
| AI | Google Gemini via `com.google.genai` SDK v1.4.1 |
| JSON | Gson v2.10.1 |
| Config | java-dotenv v5.2.2 |
| Testing | JUnit 5 + Mockito 5 |

---

## Project Structure

```
src/main/
  Main.java                      # Entry point — wires server, routes, and services
  server/
    Server.java                  # HttpServer wrapper, binds to port 3000
  routes/
    ItemsRoute.java              # POST /insertItems — validates request, fires async AI job
    GetItems.java                # POST /getItems — checks cache and returns recipes or 202
  service/
    AIConnection.java            # Google Gemini client, runs generation on a virtual thread pool
    CacheMem.java                # ConcurrentHashMap cache, persists to data/cache.json on shutdown
  schemas/
    IngredientsSchema.java       # Request body shape + validation
    Prompt.java                  # Formats the Gemini prompt from the request
    Recipe.java                  # Single recipe data model
    Recipes.java                 # Wrapper holding a list of Recipe objects (or an error string)
    JobId.java                   # Request body shape for /getItems
  responses/
    RecipesRes.java              # Unified JSON response builder for all endpoints

src/test/java/routes/
  ItemsRouteTest.java            # Unit tests for ItemsRoute (Mockito-based)

data/
  cache.json                     # Persisted recipe cache (auto-created on first shutdown)
```

---

## API Reference

### `POST /insertItems`

Accepts ingredients and cooking preferences. Triggers async recipe generation and returns a job ID immediately.

**Request body:**
```json
{
  "items": ["chicken 200 g", "rice 1 cup", "garlic 3 piece"],
  "mealType": "Dinner",
  "prepTime": 30,
  "servings": 2
}
```

| Field | Type | Required | Description |
|---|---|---|---|
| `items` | `string[]` | Yes | Ingredients as `"name quantity unit"` strings |
| `mealType` | `string` | Yes | One of: Breakfast, Lunch, Dinner, Brunch, Aperitivo, Craves |
| `prepTime` | `int` | Yes | Max prep time in minutes (must be > 0) |
| `servings` | `int` | Yes | Number of people (must be > 0) |

**Response `202 Accepted`:**
```json
{
  "message": "Job has been sent to AI",
  "status_code": 202,
  "cache_key": 1837492810
}
```

Save `cache_key` — you will need it to poll for results.

---

### `POST /getItems`

Polls for the result of a previously submitted job.

**Request body:**
```json
{ "jobId": 1837492810 }
```

**Response `200 OK` — recipes are ready:**
```json
{
  "message": "Recipes generated successfully.",
  "status_code": 200,
  "recipes": [
    {
      "recipeId": 1,
      "title": "Garlic Chicken Rice Bowl",
      "prepTimeMin": 25,
      "imageURL": "https://images.unsplash.com/...",
      "desc": "A simple and flavourful weeknight bowl.",
      "ingredientsUsed": "chicken 200g, rice 1 cup, garlic 3 cloves",
      "instructions": "Step 1: Cook rice.\nStep 2: Pan-fry chicken with garlic.\nStep 3: Serve."
    }
  ]
}
```

**Response `202 Accepted` — still processing:**
```json
{
  "message": "Recipes are not ready yet or wrong jobId. Please try again later.",
  "status_code": 202,
  "cache_key": 1837492810
}
```

**Response `500` — Gemini error:**
```json
{
  "message": "Error generating recipes: ...",
  "status_code": 500
}
```

---

## Setup

### Prerequisites

- Java 21+
- Maven 3.8+
- A [Google AI Studio](https://aistudio.google.com/) API key

### Environment Variables

Create a `.env` file in the `backend/` directory:

```env
GEMINI_API_KEY=your_api_key_here
GEMINI_MODEL=gemini-2.5-flash
```

> **Never commit `.env` to version control.** Add it to `.gitignore`.

| Variable | Description |
|---|---|
| `GEMINI_API_KEY` | Your Google Gemini API key |
| `GEMINI_MODEL` | The Gemini model to use (e.g. `gemini-2.5-flash`) |

### Build and Run

```bash
# Compile
mvn clean compile

# Run
mvn exec:java

# Compile and run in one step
mvn clean compile exec:java
```

The server starts on port **3000**.

### Run Tests

```bash
mvn test
```

---

## Cache Persistence

`CacheMem` stores all results in a `ConcurrentHashMap` in memory. On shutdown, the map is serialized to `data/cache.json` using Gson. On the next startup, the file is read back — so recipes generated in a previous run are still available without calling Gemini again.

The job ID is a deterministic hash of the prompt, so identical requests always map to the same cache entry.
