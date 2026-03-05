Technical Specification: Skills Trust Job Description Analyzer

1. Project Overview

The objective is to build a prototype for Skills Trust that extracts and highlights specific evidence factors (Skills, Effort, Working Conditions, and Responsibility) from unstructured job descriptions (JDs). The tool helps users distinguish "genuine work descriptions" from "marketing fluff" and identifies gaps in the documentation.

2. Core Framework (The Evidence Factors)

The application must categorize text spans into the following taxonomy:

Skills: Knowledge, qualifications, and competencies.

Effort: Physical or mental exertion.

Working Conditions: Environmental or contextual aspects.

Responsibility:

Autonomy: Independent decision-making.

Influence: Impact on outcomes/others.

Complexity: Difficulty or ambiguity.

3. Functional Requirements

3.1 Input Management

Text Entry: A large text area for pasting plain text (Primary for MVP).

File Upload: Support for .pdf and .docx parsing using libraries like pdf-parse or mammoth.

3.2 Analysis Engine

Text Chunking: Break the JD into sentences or phrases (not full paragraphs).

Classification: Use an LLM (Gemini or OpenAI) to map each chunk to one or more evidence factors.

Zero-Highlighting: Text not matching the framework remains unstyled.

3.3 Visual Interface

Layered Highlighting: An interactive text viewer where spans are background-colored based on their factor (e.g., Green for Skills, Blue for Responsibility).

Factor Legend: A sidebar showing the toggleable categories.

Missing Factor Alerts: A status dashboard showing which factors are missing evidence.

3.4 AI Augmentation

Missing Evidence Generation: A "Generate [Factor]" button for empty categories.

Review UI: A side-by-side view where generated suggestions can be reviewed and inserted into the document.

3.5 Finalization

Approve/Save: A terminal action that persists the current state (text + highlights) as a read-only snapshot.

Versioning: Simple timestamped snapshots in the local state or database.

4. Technical Architecture (Proposed)

Frontend Stack

Framework: Next.js 14+ (App Router)

Styling: Tailwind CSS for rapid UI development.

State Management: React useState and useReducer (sufficient for a 3-hour prototype).

Components: Lucide-React for iconography.

AI Integration

Model: gemini-2.5-flash-preview-09-2025 for categorization and text generation.

Prompt Strategy: Structured output (JSON) to return a list of objects containing the text_span, factor_type, and confidence_score.

Data Schema (Simplified)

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


5. Implementation Roadmap (3-Hour Sprint)

Phase

Task

Duration

Phase 1

Setup & UI Shell: Next.js scaffold, layout with sidebar and main text editor area.

30m

Phase 2

Analysis Logic: Integrate LLM prompt to identify factors. Implement text-span highlighting.

60m

Phase 3

Gap Detection: Logic to identify missing factors and the "Generate Missing" AI workflow.

45m

Phase 4

Snapshotting: "Approve" button logic, versioning UI, and final polish.

45m

6. Design Trade-offs & Pragmatism

No Complex Backend: Use local storage or a single-session in-memory state for the prototype instead of setting up a full PostgreSQL/GraphQL layer.

Manual Input Priority: Focus on the "Paste Text" experience first, as file parsing for PDF/DOCX can be brittle and time-consuming in a 3-hour window.

Heuristic Chunking: Use standard sentence delimiters (., !, ?) rather than complex NLP tokenization to save time.

LLM as the "Source of Truth": Rely on the LLM for classification rather than building a custom regex/keyword library.

7. Future Considerations

Multi-Factor Spans: Overlapping highlights for text that fits multiple categories.

Vector Search: Using embeddings to find similar "Gold Standard" job descriptions to improve generated evidence.

Collaboration: Real-time multi-user editing on the JD.
