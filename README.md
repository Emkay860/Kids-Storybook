# Starlight Stories — Kids Storybook Aloud & Illustrator

An interactive children's storybook creator, illustrator, and read-aloud web application powered by Google Gemini AI, Imagen 4, and Web Speech / Web Audio APIs.

---

## End Goal of the Project

The goal of **Starlight Stories** is to make reading, listening, and storytelling magical and accessible for children, parents, caregivers, and educators. Instead of passive screen time, the app invites kids to co-create personalized, age-appropriate, moral-driven picture books in seconds—building early literacy, vocabulary, and imagination.

Longer-term goals for the project include:
- **Persistent Family Libraries**: Moving from browser-only storage to optional user accounts and cloud storage so families can keep and share their books across devices.
- **Offline & Printable Keepsakes**: Exporting generated books as print-ready PDFs or offline-friendly storybooks.
- **Accessible Multilingual Storytelling**: Supporting multiple languages, expressive voiceovers, and synchronized word highlighting across all narration modes.
- **Production Readiness**: Adding authentication, rate limiting, and sustainable usage/tier controls for safe public hosting.

---

## App Details & Features

### 1. Virtual Library Bookshelf
- Comes pre-loaded with sample stories (*Luna's Lost Glow* and *Barnaby's Golden Nut*).
- Filter stories by theme/setting (**All Books**, **Whispering Forest**, **Ocean Reef**, **Outer Space**).
- Displays age-level badges, character tags, summaries, and allows deleting custom-created books.

### 2. Custom Storybook Creator
Design a tailored 4–6 page children's book by choosing:
- **Hero Details**: Name, character type (Squirrel, Baby Dragon, Little Robot, Brave Bunny, Space Pup, Whimsical Kitten, Sparkly Unicorn, Wise Turtle), and personality quirk.
- **World & Moral**: Magical setting (forest, cloud castle, underwater reef, outer space, rainbow valley, ancient pyramid) and core virtue (sharing, courage, kindness, trying new things, self-love, politeness).
- **Reading Level & Tone**:
  - **Toddler (2–4 yrs)**: Short, sensory, rhythmic phrasing.
  - **Preschool (5–7 yrs)**: Playful, engaging sentences and dialogue.
  - **Explorer / School Age (8–10 yrs)**: Richer vocabulary and adventurous plots.
  - **Tones**: Whimsical, Funny, Calm, or Adventurous.
- **Surprise Me Spark!**: One-click randomizer for instant inspiration.

### 3. AI Story, Illustration & Narration Pipeline
- **Story Script Generation (`POST /api/stories/generate`)**: Uses `gemini-3.5-flash` with structured JSON output to write a complete 4–6 page story and consistent per-page `illustrationPrompt` descriptions.
- **Page Illustrations (`POST /api/stories/illustration`)**: Automatically generates artwork for the current page and pre-fetches the next page in the background. Uses `imagen-4.0-generate-001`, falls back to `gemini-2.5-flash-image`, and gracefully falls back to an animated interactive SVG scene (`MagicIllustrator`) if image generation is unavailable.
- **Dual Read-Aloud Modes**:
  - **Magical Cloud AI (`POST /api/stories/tts`)**: Uses `gemini-3.1-flash-tts-preview` with 6 selectable storyteller voices (`Aoede`, `Kore`, `Zephyr`, `Charon`, `Fenrir`, `Puck`), playing raw 24 kHz PCM audio via the browser Web Audio API.
  - **Highlight Reader (Device Speech)**: Uses the browser's `window.speechSynthesis` API with real-time word-by-word highlighting, playback speed controls (**Slow** `0.85x`, **Normal** `1.0x`, **Fast** `1.2x`), and automatic page turning.

---

## Tech Stack

- **Frontend**: React 19, TypeScript, Vite 6, Tailwind CSS v4, Motion (`motion/react`), Lucide React
- **Backend**: Node.js, Express (`server.ts`), `@google/genai` SDK
- **Models Used**:
  - `gemini-3.5-flash` (story text & structured page prompts)
  - `imagen-4.0-generate-001` with `gemini-2.5-flash-image` fallback (4:3 children's book illustrations)
  - `gemini-3.1-flash-tts-preview` (expressive cloud narration)

---

## Local Setup

### Prerequisites
- **Node.js** v20 or higher
- **npm** (or **bun**)
- A **Google Gemini API Key**

### 1. Install Dependencies
```bash
npm install
```

### 2. Configure Environment Variables
Create a `.env` file in the project root (you can copy `.env.example`):

```env
GEMINI_API_KEY="your_gemini_api_key_here"
APP_URL="http://localhost:3000"
```

### 3. Run in Development Mode
```bash
npm run dev
```
This starts the Express server with Vite middleware on `http://localhost:3000`.

### 4. Type Check, Build & Run Production Bundle
```bash
# TypeScript check
npm run lint

# Build frontend (Vite) and bundle backend (esbuild -> dist/server.cjs)
npm run build

# Start production server
npm start
```

---

## Current Limitations

- **Browser-Only Persistence (`localStorage`)**: Custom stories and their generated base64 illustrations are saved under `kids_story_aloud_custom_books` in `localStorage`. Clearing browser storage deletes saved books, data does not sync across devices, and saving many high-resolution base64 illustrations can exceed the browser's `localStorage` quota (~5–10 MB).
- **API Key & Model Quota Dependency**: Story writing, AI artwork, and Cloud AI narration require a valid `GEMINI_API_KEY` and active model access/quota. When image or TTS models fail or hit rate limits, the app falls back to animated SVG illustrations (`MagicIllustrator`) and browser `SpeechSynthesis`.
- **Word Highlighting Availability**: Real-time word-by-word highlighting only works in **Highlight Reader** mode (via `SpeechSynthesis` `onboundary` events, whose accuracy also depends on the user's browser and OS voice). **Magical Cloud AI** plays raw PCM audio without word-level timestamps.
- **External Sample Images**: The two pre-loaded sample stories use remote Unsplash image URLs and require internet access to display their illustrations.
- **No Auth, Rate Limiting, or Billing**: There is currently no user authentication, per-user API quota enforcement, or payment integration. Deploying publicly as-is exposes `/api/stories/*` endpoints to unrestricted usage against your `GEMINI_API_KEY`.
- **Server Hosting Model**: `server.ts` runs a persistent Node.js/Express server listening on port `3000` (well-suited for Cloud Run, Railway, Render, or Fly.io). Static-only or serverless hosts (such as Vercel without refactoring `/api/*` into serverless functions) are not supported out of the box without restructuring `server.ts`.

---

## How to Contribute

Contributions are welcome! To contribute:

1. **Fork & Clone** the repository and create a new branch for your feature or fix:
   ```bash
   git checkout -b feat/your-feature-name
   ```
2. **Follow Code Standards**:
   - Keep TypeScript types strict and verify with `npm run lint` before submitting.
   - Use Tailwind CSS utility classes (`src/index.css`) to match the existing storybook UI style.
   - Keep API keys strictly on the server (`server.ts`) and never expose secrets in client code.
3. **High-Impact Areas for Contribution**:
   - **Cloud Persistence & Auth**: Integrate Firebase Firestore/Storage or a SQL database so families can save and share books across devices.
   - **Export & Print**: Add PDF / printable booklet export for physical bedtime reading.
   - **Character Visual Consistency**: Enhance prompt chaining or reference-image workflows so characters look identical across every page.
   - **Serverless Adapters & Rate Limiting**: Add request throttling and optional serverless function handlers for platforms like Vercel.
   - **Testing & Accessibility**: Add unit/integration tests, keyboard navigation improvements, and additional language support.
4. **Open a Pull Request** describing what changed, why it helps, and how you tested it (`npm run lint` and `npm run build`).
