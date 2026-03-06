import { Factor, Span } from '@/app/lib/types'
import ReviewPanel from './ReviewPanel'
import RichTextEditor from './RichTextEditor'

type Props = {
  analyzedSpans: Span[]
  hiddenFactors: Set<Factor>
  reviewFactor: Factor | null
  generatedSuggestion: string | null
  onInsert: (text?: string) => void
  onDismiss: () => void
}

export default function AnalyzedPhase({
  analyzedSpans,
  hiddenFactors,
  reviewFactor,
  generatedSuggestion,
  onInsert,
  onDismiss,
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

  return <RichTextEditor spans={analyzedSpans} hiddenFactors={hiddenFactors} />
}
