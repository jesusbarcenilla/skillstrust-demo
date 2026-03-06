import { Factor, Span, ALL_FACTORS } from '@/app/lib/types'
import { FACTOR_LABELS } from '@/app/lib/factors'
import PhaseLayout from './PhaseLayout'
import RichTextEditor from './RichTextEditor'

type Props = {
  analyzedSpans: Span[]
  hiddenFactors: Set<Factor>
  onApprove: () => void
  onReview: (factor: Factor) => void
}

export default function AnalyzedPhase({ analyzedSpans, hiddenFactors, onApprove, onReview }: Props) {
  const presentFactors = new Set(analyzedSpans.map(s => s.factor).filter(Boolean))
  const missingFactor = ALL_FACTORS.find(f => !presentFactors.has(f)) ?? null

  return (
    <PhaseLayout
      instruction="Review and approve the highlighted evidence factors"
      cta={
        <div className="flex gap-3">
          {missingFactor && (
            <button
              onClick={() => onReview(missingFactor)}
              className="rounded bg-blue-600 px-5 py-2 text-sm font-medium text-white hover:bg-blue-700"
            >
              Add {FACTOR_LABELS[missingFactor]}
            </button>
          )}
          <button
            onClick={onApprove}
            className={`rounded px-5 py-2 text-sm font-medium ${missingFactor ? 'border border-gray-300 text-gray-700 hover:bg-gray-50' : 'bg-green-600 text-white hover:bg-green-700'}`}
          >
            Approve
          </button>
        </div>
      }
    >
      <RichTextEditor spans={analyzedSpans} hiddenFactors={hiddenFactors} />
    </PhaseLayout>
  )
}
