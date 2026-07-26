# CLF Console — AWS Cloud Practitioner (CLF-C02) Exam Simulator

A full-stack, dark-mode, highly interactive exam simulator for the AWS Certified
Cloud Practitioner exam, built with Next.js (App Router) + TypeScript, Tailwind
CSS v4, Framer Motion, Recharts, and Lucide icons. All progress is persisted
locally in the browser (localStorage) — no backend/database required.

## Quick start

```bash
npm install
npm run dev
```

Open http://localhost:3000. For a production build:

```bash
npm run build
npm run start
```

## What's implemented

**Three practice modes**
- **Full-length exam** — 50 deterministic 65-question papers (45 scored + 15
  unscored/extra, toggleable), domain-weighted to match the real CLF-C02
  blueprint, 90-minute timer, flag-for-review, question navigator grid, and a
  full end-of-test submit + review flow.
- **Topic-based mode** — filter by any of the 4 domains and/or specific
  service topics (S3, IAM, VPC, EC2, billing tools, etc.), choose 10/20/30/50
  questions.
- **Custom / difficulty mode** — filter by Easy/Medium/Hard and
  Standard/Scenario question type, with an instant "Reshuffle" control.

**Question experience**
- Single-choice (radio) and multi-select (checkbox, "Select N") questions.
- Instant-feedback toggle (topic & custom modes) revealing the correct
  answer, explanation, and a recommended-study pointer immediately.
- "Show Hint" appears only on Hard-difficulty questions.
- Bookmark any question for later review from a dedicated Bookmarks screen.

**Analytics**
- Domain-readiness radar + an overall readiness ring on the dashboard.
- Domain accuracy bar chart, topic-level weak-spot list, and a full-exam
  score-trend line chart, all computed from local history.

**Persistence**
- Exam history, in-progress sessions (resume on reload), bookmarks, and
  per-question stats are stored in `localStorage` (`src/lib/storage.ts`).
  No backend is required; swap this module for a real API/DB layer if you
  outgrow local storage (see "Swapping in a backend" below).

## Project structure

```
src/
  app/                Next.js App Router entry (page.tsx is the state machine)
  components/         Dashboard, ExamSetup, ExamRunner, ResultsView,
                       AnalyticsView, BookmarksView, QuestionCard, ui.tsx
  data/                questions-cloud-concepts.ts / -security.ts /
                       -technology.ts / -billing.ts (question bank, split by
                       domain) + questions.ts (aggregator)
  lib/                 types.ts (schema), examBank.ts (paper generation +
                       filters), examEngine.ts (grading), analytics.ts,
                       storage.ts
scripts/
  validate-questions.ts   Schema/consistency checker for the question bank
```

## The question bank: shipped size & scaling to 500-1000

This build ships with **162 hand-written, unique questions** across all four
CLF-C02 domains, weighted to roughly match the real exam blueprint:

| Domain                    | Weight (real exam) | Questions shipped |
|----------------------------|--------------------|--------------------|
| Cloud Concepts              | ~24%                | 38                 |
| Security and Compliance     | ~30%                | 48                 |
| Technology                  | ~34%                | 55                 |
| Billing and Pricing         | ~12%                | 21                 |

That's a solid, exam-realistic foundation for every mode described above —
but it's short of the 500-1,000 target in the brief. Getting there is
**purely a content-writing exercise**, not an engineering one: every piece of
code (exam-paper generator, topic/custom filters, grading, analytics, UI) is
written against the `Question[]` type with no assumption about bank size.

To grow the bank:

1. Add more objects to `src/data/questions-<domain>.ts` (or new files you
   import from `src/data/questions.ts`), following the exact `Question` shape
   documented in `src/lib/types.ts`.
2. Run `npm run validate-questions` — it checks for duplicate IDs, dangling
   `correctAnswers`, missing explanations, and Hard questions missing a hint,
   before you ship a bad batch.
3. That's it. The 50 full-length papers, topic filters, and custom/difficulty
   filters all pull from `allQuestions` at runtime — a bigger pool
   automatically means more variety per paper/session with zero code changes.

If you're generating questions at scale (e.g., with an LLM), the JSON schema
in the brief maps 1:1 to the `Question` TypeScript type — validate each batch
against `scripts/validate-questions.ts` before merging.

## Swapping in a backend

Everything currently persisted in `src/lib/storage.ts` (history, bookmarks,
active session, per-question stats) is read/written through a small set of
functions (`loadProgress`, `saveProgress`, `addExamResult`, etc.). To move to
Supabase/Node+Express/etc., reimplement those functions against your API —
no other file needs to change, since components only ever call the exported
functions, never `localStorage` directly.

## Design notes

Dark "mission control" theme: deep space-navy background, amber signal
accent, cyan/violet/rose used consistently per domain across every chart and
badge so the same color always means the same domain. Space Grotesk for
display type, Inter for body, JetBrains Mono for all data/timers/stats
(self-hosted via `@fontsource`, no external font requests at build or
runtime).
