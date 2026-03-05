# CLAUDE.md

This file provides guidance to Claude Code (claude.ai/code) when working with code in this repository.

## Project Overview

A Next.js prototype for Skills Trust that extracts and highlights evidence factors from job descriptions. It classifies text spans into six factors: **Skills**, **Effort**, **Working Conditions**, **Autonomy**, **Influence**, and **Complexity** — helping users identify gaps in JD documentation.

The LLM integration is currently **mocked** with a keyword-regex classifier (`app/lib/mockLlm.ts`). The real integration point is a planned Route Handler at `app/api/analyze/route.ts` calling `gemini-2.5-flash-preview-09-2025`.

## Commands

```bash
pnpm dev      # Start dev server
pnpm build    # Production build
pnpm lint     # Lint
```

No test runner is configured yet. Test fixtures live in `tests/fixtures/job-descriptions/` (plain `.txt` files for manual/e2e testing).

## Environment

```
GEMINI_API_KEY=...   # Required when real LLM integration is wired up
```

## Architecture

**Single client component** — `app/components/JDAnalyzer.tsx` owns all state via `useReducer`. `app/page.tsx` is just a thin wrapper that renders it.

**State machine phases**: `input` → `analyzed` → `approved`. The reducer enforces valid transitions; the UI renders differently for each phase.

**Data flow**:
```
textarea → SET_TEXT
Analyse  → ANALYSE → mockLlm.analyze() → spans[] + phase:'analyzed'
toggle   → TOGGLE_FACTOR → hiddenFactors Set updated
Generate → OPEN_REVIEW → mockLlm.generate() → ReviewPanel shown
Insert   → INSERT_SUGGESTION → span appended, ReviewPanel closed
Approve  → APPROVE → Snapshot created, phase:'approved', read-only
Reset    → RESET → back to initial state
```

**Core types** (`app/lib/types.ts`):
- `Factor` — union of 6 string literals
- `Span` — `{ text: string, factor: Factor | null }`
- `AppState` — full reducer state including `hiddenFactors: Set<Factor>` and `snapshot: Snapshot | null`

**Mock LLM** (`app/lib/mockLlm.ts`):
- `analyze(text)` — splits on `/(?<=[.!?])\s+/`, tests each sentence against `FACTOR_PATTERNS` (first match wins), returns `Span[]`
- `generate(factor)` — returns a canned sentence from a static `Record<Factor, string>`

## Evidence Factor Taxonomy

| Factor | Highlight Color |
|---|---|
| `skills` | Green (`bg-green-200`) |
| `effort` | Yellow (`bg-yellow-200`) |
| `working_conditions` | Orange (`bg-orange-200`) |
| `autonomy` | Light blue (`bg-blue-100`) |
| `influence` | Mid blue (`bg-blue-300`) |
| `complexity` | Dark blue (`bg-blue-500`) |

## Tailwind v4 Notes

- No `tailwind.config.js` — v4 auto-detects source files
- All color classes must be **full literal strings** in source (no template literal construction like `` `bg-${color}-200` ``)
- Entry point is `@import "tailwindcss"` in `app/globals.css`

## Next Steps (Planned)

- Wire `app/api/analyze/route.ts` to call Gemini and replace mock
- Add file upload (PDF via `pdf-parse`, DOCX via `mammoth`)
- Add a real e2e test runner (Playwright recommended) using fixtures in `tests/fixtures/job-descriptions/`
