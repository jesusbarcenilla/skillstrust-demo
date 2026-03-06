# CLAUDE.md

This file provides guidance to Claude Code (claude.ai/code) when working with code in this repository.

## Project Overview

A Next.js prototype for Skills Trust that extracts and highlights evidence factors from job descriptions. It classifies text spans into six factors: **Skills**, **Effort**, **Working Conditions**, **Autonomy**, **Influence**, and **Complexity** — helping users identify gaps in JD documentation.

The spec defines Autonomy, Influence, and Complexity as sub-factors of **Responsibility**, but the app treats all six as equal top-level factors for UX simplicity.

## Commands

```bash
pnpm dev      # Start dev server
pnpm build    # Production build
pnpm lint     # Lint
```

No test runner is configured yet. Test fixtures live in `tests/fixtures/job-descriptions/` (plain `.txt` files for manual/e2e testing).

## Environment

```
GEMINI_API_KEY=...   # Required when LLM_PROVIDER=gemini
OPENAI_API_KEY=...   # Required when LLM_PROVIDER=openai
ANTHROPIC_API_KEY=...# Required when LLM_PROVIDER=claude
LLM_PROVIDER=mock    # Options: mock | gemini | openai | claude (default: mock)
```

## Architecture

**Main client component** — `app/components/JDAnalyzer.tsx` owns all state via `useReducer` and delegates rendering to `app/components/AnalyzerLayout.tsx`. `app/page.tsx` is a thin wrapper that reads `LLM_PROVIDER` from env and passes it as a prop.

**State machine phases**: `input` → `analyzed` → `review` → `approved`. The reducer enforces valid transitions; the UI renders differently for each phase.

**Data flow**:
```
textarea → SET_TEXT
Analyse  → SET_LOADING → POST /api/analyze → ANALYSE → spans[] + phase:'analyzed'
toggle   → TOGGLE_FACTOR / SHOW_ALL_FACTORS / HIDE_ALL_FACTORS → hiddenFactors Set updated
Generate → SET_LOADING → POST /api/generate → OPEN_REVIEW → suggestion + phase:'review'
Insert   → INSERT_SUGGESTION → span appended, phase back to 'analyzed'
Dismiss  → DISMISS_REVIEW → phase back to 'analyzed'
Approve  → APPROVE → Snapshot created (UUID + version), phase:'approved', read-only
Reset    → RESET → back to initial state
```

**Core types** (`app/lib/types.ts`):
- `Factor` — union of 6 string literals
- `Span` — `{ text: string, factor: Factor | null }`
- `AppState` — full reducer state including `hiddenFactors: Set<Factor>`, `reviewFactor`, `generatedSuggestion`, `snapshot`, `version`, `isLoading`
- `Snapshot` — `{ id, rawText, analyzedSpans, approvedAt, version }`

**LLM abstraction** (`app/lib/llm/index.ts`):
- `analyze(text)` — splits text on `/(?<=[.!?])(\s+)/`, classifies each sentence via the selected provider, reconstructs `Span[]` preserving whitespace
- `generate(factor)` — returns a suggested sentence for a missing factor via the selected provider
- Provider selected via `LLM_PROVIDER` env var; falls back to `mock`
- Provider implementations: `app/lib/llm/gemini.ts`, `openai.ts`, `claude.ts`

**Mock LLM** (`app/lib/mockLlm.ts`):
- `analyze(text)` — tests each sentence against `FACTOR_PATTERNS` keyword regexes (first match wins), returns `Span[]`
- `generate(factor)` — returns a canned sentence from a static `Record<Factor, string>`

**Route handlers**:
- `app/api/analyze/route.ts` — POST `{ text }` → `{ spans: Span[] }`
- `app/api/generate/route.ts` — POST `{ factor }` → `{ suggestion: string }`

**Factor metadata** (`app/lib/factors.ts`):
- `FACTOR_LABELS`, `FACTOR_COLORS`, `FACTOR_ALERT_COLORS`, `FACTOR_DESCRIPTIONS`, `DOT_COLORS`

## Evidence Factor Taxonomy

| Factor | Highlight Color |
|---|---|
| `skills` | Green (`bg-green-200`) |
| `effort` | Yellow (`bg-yellow-200`) |
| `working_conditions` | Orange (`bg-orange-200`) |
| `autonomy` | Purple (`bg-purple-200`) |
| `influence` | Pink (`bg-pink-200`) |
| `complexity` | Indigo (`bg-indigo-400`) |

## Tailwind v4 Notes

- No `tailwind.config.js` — v4 auto-detects source files
- All color classes must be **full literal strings** in source (no template literal construction like `` `bg-${color}-200` ``)
- Entry point is `@import "tailwindcss"` in `app/globals.css`

## Project Structure

```
app/
  page.tsx                     # Thin wrapper — reads LLM_PROVIDER, renders JDAnalyzer
  components/
    JDAnalyzer.tsx             # State machine (useReducer) + asyncDispatch
    AnalyzerLayout.tsx         # Phase-based UI rendering
  lib/
    types.ts                   # Core types (Factor, Span, AppState, Snapshot)
    factors.ts                 # Factor labels, colors, descriptions
    mockLlm.ts                 # Keyword/regex classifier + canned generate()
    llm/
      index.ts                 # Provider abstraction (analyze + generate)
      gemini.ts                # Gemini implementation
      openai.ts                # OpenAI implementation
      claude.ts                # Claude implementation
  api/
    analyze/route.ts           # POST /api/analyze
    generate/route.ts          # POST /api/generate
tests/
  fixtures/job-descriptions/   # Plain .txt files for manual testing
```

## Next Steps (Planned)

- Add file upload (PDF via `pdf-parse`, DOCX via `mammoth`)
- Group Autonomy/Influence/Complexity under a Responsibility header in the legend
- Add a real e2e test runner (Playwright recommended) using fixtures in `tests/fixtures/job-descriptions/`
- Persist snapshots to a database rather than in-memory only
