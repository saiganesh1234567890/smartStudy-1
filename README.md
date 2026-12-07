# SmartStudy

SmartStudy is a Next.js + TypeScript web app for practicing SAT-style questions alone or competing in head-to-head duel rooms.

## Features

- Landing page with difficulty slider, practice section chooser, and lifetime Total Points display
- Solo practice mode with timer controls, save affordances, and per-question speed-based score previews
- Duel setup flow with configurable section, subsection, difficulty band, question count, time limit, and special rounds
- Join flow using 6-character alphanumeric room codes
- Duel gameplay screen with live scores, round type, timer, and elapsed time
- Saved questions page for later review
- Settings page with dark/light appearance and Google sign-in
- Prisma schema covering users, question bank, saved questions, practice sessions, duel rooms, rounds, results, and match settings
- AI-powered SAT-style question generation, notes, flashcards and study plans running on a **local Ollama model** (no cloud API keys)
- **Hoot**, the owl mascot: a floating chat popup (bottom-right) that streams answers from Ollama
- Animated home-page intro: an owl perched on a branch takes flight (plays once per session; add `?intro=1` to replay)

## Tech Stack

- Next.js 13 App Router
- TypeScript
- NextAuth with Google sign-in
- Prisma ORM
- SQLite for local development

## Setup

0. Install [Ollama](https://ollama.com), then `ollama serve` and `ollama pull qwen3.5:4b` (override with `OLLAMA_MODEL` / `OLLAMA_HOST` in `.env`).

1. Install dependencies:
   ```bash
   npm install
   ```
2. Copy the env template:
   ```bash
   cp .env.example .env
   ```
3. Fill in Google and NextAuth credentials in `.env`.
4. Generate the Prisma client:
   ```bash
   npm run prisma:generate
   ```
5. Create the local database:
   ```bash
   npx prisma migrate dev --name init
   ```
6. Start the app:
   ```bash
   npm run dev
   ```

## Environment Variables

See [`.env.example`](/Users/saiyoganand/Documents/Playground/.env.example).

## Duel Scoring Logic

Every duel is capped at 1000 total possible match points.

```ts
basePointsPerQuestion = 1000 / totalQuestions
speedFactor = remainingTime / totalTimePerQuestion
minimumSpeedCredit = 0.25

if correct:
  earned = basePointsPerQuestion * max(speedFactor, minimumSpeedCredit)
else:
  earned = 0

earned *= difficultyMultiplier
earned *= specialRoundMultiplier
finalMatchScore = min(sum(questionScores), 1000)
```

Difficulty multipliers:

- easy: `1.0`
- medium: `1.15`
- hard: `1.3`

Special rounds:

- optional `1.5x` multiplier on selected rounds

This means a faster correct answer earns more points than a slower correct answer, while wrong answers still earn `0`.

## AI Question Generation Hook

Question generation lives in [src/lib/ai/generation.ts](/Users/saiyoganand/Documents/Playground/src/lib/ai/generation.ts).

- `generateSatQuestionBatch()` is the live batch generator for SAT math sessions.
- Gemini is the first live provider when `GEMINI_API_KEY` is present.
- `validateGeneratedQuestion()` checks shape, uniqueness, correctness structure, diagram safety, and difficulty alignment.
- `estimateDifficulty()` compares requested and estimated difficulty so score-band mismatches can be rejected.
- If live generation fails, the generator retries and then falls back to original in-repo mock questions.

## Data Plug-In Points

- Mock SAT-style data lives in [src/lib/mock-data/questions.ts](/Users/saiyoganand/Documents/Playground/src/lib/mock-data/questions.ts)
- Future persistent queries should move through Prisma using [prisma/schema.prisma](/Users/saiyoganand/Documents/Playground/prisma/schema.prisma)
- Duel creation/join/practice submission endpoints live under `src/app/api`

## Notes

- All sample questions are original mock SAT-style prompts created for this project.
- No copyrighted SAT prep content is scraped or copied.
