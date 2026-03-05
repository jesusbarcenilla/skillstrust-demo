# Skills Trust Job Description Analyzer

## Project Overview

A Next.js prototype that extracts and highlights evidence factors (Skills, Effort, Working Conditions, Responsibility) from job descriptions using an LLM.

## Tech Stack

- **Framework**: Next.js 14+ (App Router)
- **Styling**: Tailwind CSS
- **Icons**: Lucide React
- **State**: React `useState` / `useReducer` (no external state library)
- **AI Model**: `gemini-2.5-flash-preview-09-2025`
- **File parsing**: `pdf-parse` (PDF), `mammoth` (DOCX) — lower priority than text paste

## Evidence Factor Taxonomy

| Factor | Category | Color |
|---|---|---|
| `skills` | Skills | Green |
| `effort` | Effort | Yellow |
| `working_conditions` | Working Conditions | Orange |
| `autonomy` | Responsibility | Blue |
| `influence` | Responsibility | Blue |
| `complexity` | Responsibility | Blue |

## Core Data Schema

```ts
interface JobDescription {
  id: string;
  rawText: string;
  analyzedSpans: Array<{
    text: string;
    factor: 'skills' | 'effort' | 'working_conditions' | 'autonomy' | 'influence' | 'complexity' | null;
  }>;
  status: 'draft' | 'approved';
  version: number;
}
```

## Architecture Decisions

- **No backend**: Use in-memory state or localStorage only — no database.
- **Text chunking**: Split on sentence delimiters (`.`, `!`, `?`) — no NLP tokenization.
- **LLM as classifier**: Return structured JSON with `text_span`, `factor_type`, `confidence_score`.
- **MVP input**: Prioritize "Paste Text" flow; file upload is secondary.

## Key Features

1. Text area for pasting JDs
2. LLM analysis producing highlighted spans per factor
3. Sidebar with toggleable factor legend
4. Missing factor alerts dashboard
5. "Generate [Factor]" button to fill gaps via LLM
6. Side-by-side review UI for generated suggestions
7. "Approve" button creates a timestamped read-only snapshot

## Commands

```bash
npm run dev      # Start dev server
npm run build    # Production build
npm run lint     # Lint
```
