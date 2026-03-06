import { Factor, Span } from '@/app/lib/types'
import PhaseLayout from './PhaseLayout'
import ReviewPanel from './ReviewPanel'
import RichTextEditor from './RichTextEditor'

type Props = {
  analyzedSpans: Span[]
  hiddenFactors: Set<Factor>
  reviewFactor: Factor | null
  generatedSuggestion: string | null
  onInsert: (text?: string) => void
  onDismiss: () => void
  onApprove: () => void
}

export default function AnalyzedPhase({
  analyzedSpans,
  hiddenFactors,
  reviewFactor,
  generatedSuggestion,
  onInsert,
  onDismiss,
  onApprove,
}: Props) {
  if (reviewFactor) {
    return (
      <ReviewPanel
        factor={reviewFactor}
        suggestion={generatedSuggestion!}
        currentSpans={analyzedSpans}
        onInsert={onInsert}
        onDismiss={onDismiss}
      />
    )
  }

  return (
    <PhaseLayout
      instruction="Review and approve the highlighted evidence factors"
      cta={
        <button
          onClick={onApprove}
          className="self-start rounded bg-green-600 px-5 py-2 text-sm font-medium text-white hover:bg-green-700"
        >
          Approve
        </button>
      }
    >
      <RichTextEditor spans={analyzedSpans} hiddenFactors={hiddenFactors} />
    </PhaseLayout>
  )
}
