# Skills Trust — JD Factor Analyser

A Next.js prototype that extracts and highlights evidence factors from job descriptions, helping users identify gaps in JD documentation.

Text spans are classified into six factors: **Skills**, **Effort**, **Working Conditions**, **Autonomy**, **Influence**, and **Complexity**.

## Getting Started

### Prerequisites

- Node.js 18+
- [pnpm](https://pnpm.io/) (preferred)

### Install & run

```bash
pnpm install
pnpm dev
```

Open [http://localhost:3000](http://localhost:3000) to use the app.

### Other commands

```bash
pnpm build   # Production build
pnpm lint    # Lint
```

## Environment Variables

Create a `.env.local` file at the project root:

```
LLM_PROVIDER=mock        # Options: mock | gemini | openai | claude (default: mock)
GEMINI_API_KEY=...       # Required when LLM_PROVIDER=gemini
OPENAI_API_KEY=...       # Required when LLM_PROVIDER=openai
ANTHROPIC_API_KEY=...    # Required when LLM_PROVIDER=claude
```

The app runs fully without API keys using the built-in mock classifier. Set `LLM_PROVIDER` to a real provider to use an LLM for analysis and generation.

### Getting a free Gemini API key

1. Go to [Google AI Studio](https://aistudio.google.com/apikey).
2. Sign in with a Google account.
3. Click **Create API key** and copy the generated key.
4. Paste it as `GEMINI_API_KEY` in your `.env.local` file.

The free tier includes generous usage limits suitable for development and testing.

## How It Works

1. **Paste** a job description into the text area.
2. **Analyse** — the app classifies each sentence into a factor (or leaves it unclassified).
3. **Toggle** factors on/off using the legend to focus on specific categories.
4. **Generate** a suggested sentence for any missing factor via the Review panel.
5. **Insert** the suggestion to append it to the JD.
6. **Approve** to lock the document as a read-only versioned snapshot.

### Factor highlight colours

| Factor | Colour |
|---|---|
| Skills | Green |
| Effort | Yellow |
| Working Conditions | Orange |
| Autonomy | Purple |
| Influence | Pink |
| Complexity | Indigo |

## Project Structure

```
app/
  page.tsx                     # Thin wrapper — reads LLM_PROVIDER, renders JDAnalyzer
  components/
    JDAnalyzer.tsx             # State machine (useReducer) + async fetch dispatch
    AnalyzerLayout.tsx         # Phase-based UI rendering
  lib/
    types.ts                   # Core types (Factor, Span, AppState, Snapshot)
    factors.ts                 # Factor labels, colors, descriptions
    mockLlm.ts                 # Keyword/regex classifier + canned suggestions
    llm/
      index.ts                 # Provider abstraction (analyze + generate)
      gemini.ts / openai.ts / claude.ts
  api/
    analyze/route.ts           # POST /api/analyze → { spans }
    generate/route.ts          # POST /api/generate → { suggestion }
tests/
  fixtures/job-descriptions/   # Plain .txt files for manual testing
```

## Tech Stack

- [Next.js](https://nextjs.org/) (App Router)
- [Tailwind CSS v4](https://tailwindcss.com/) (no config file — auto-detects sources)
- LLM providers: Gemini, OpenAI, Anthropic Claude (all optional — mock works offline)

## Design Decisions

**Flat 6-factor model.** The SkillsTrust framework defines four main factors, with Autonomy, Influence, and Complexity as sub-factors of Responsibility. The app exposes all six at the same level to keep the legend and highlight colours simple. A hierarchical grouping would add visual clarity but wasn't worth the complexity for a prototype.

**Mock-first, real-LLM-optional.** The app defaults to a keyword-regex classifier that works without any API key. A `LLM_PROVIDER` env var switches to a real provider (Gemini, OpenAI, or Claude) at runtime. This made iteration fast: the UI could be built and tested entirely offline, then real LLM behaviour dropped in without touching the component code.

**Provider abstraction layer.** `app/lib/llm/index.ts` wraps all providers behind a common `analyze(text)` / `generate(factor)` interface. Adding a new provider means adding one file and one `if` branch — nothing else changes.

**Single client component with `useReducer`.** All state lives in `JDAnalyzer.tsx`. There is no global store or server state. For a prototype of this scope, a reducer with explicit action types is easier to reason about than a more distributed state model.

**Canned suggestions for `generate()` in mock mode.** The mock `generate()` returns a fixed sentence per factor. This is a deliberate stub: it demonstrates the review-and-insert flow without requiring an API key, and the real LLM path is already wired up for when a key is available.

**In-memory snapshot on Approve.** The approved snapshot (UUID, timestamp, version) is stored in React state. It survives a browser refresh only if persistence is added. This was a conscious trade-off to avoid database complexity in a time-boxed prototype.

## What I'd Improve With More Time

- **File upload (PDF/DOCX).** The spec lists this as a core feature. Would use `pdf-parse` for PDFs and `mammoth` for DOCX, with a server-side extraction endpoint feeding the same `/api/analyze` pipeline.
- **Real LLM for `generate()`.** The Gemini/OpenAI/Claude `generate()` implementations should use the full JD text as context so suggestions are role-specific rather than generic.
- **Responsibility sub-factor grouping.** Group Autonomy, Influence, and Complexity under a collapsible Responsibility header in the legend to match the spec's taxonomy.
- **Snapshot persistence.** Store approved snapshots in a database (e.g. PostgreSQL) so they survive restarts and support multiple JDs per user.

