import { useState } from 'react'
import { Factor, Span } from '@/app/lib/types'

const FACTOR_LABELS: Record<Factor, string> = {
  skills: 'Skills',
  effort: 'Effort',
  working_conditions: 'Working Conditions',
  autonomy: 'Autonomy',
  influence: 'Influence',
  complexity: 'Complexity',
}

const BADGE_COLORS: Record<Factor, string> = {
  skills:             'bg-green-200 text-green-900',
  effort:             'bg-yellow-200 text-yellow-900',
  working_conditions: 'bg-orange-200 text-orange-900',
  autonomy:           'bg-blue-100 text-blue-900',
  influence:          'bg-blue-300 text-blue-900',
  complexity:         'bg-blue-500 text-white',
}

interface Props {
  factor: Factor
  suggestion: string
  currentSpans: Span[]
  onInsert: (text: string) => void
  onDismiss: () => void
}

export default function ReviewPanel({ factor, suggestion, currentSpans, onInsert, onDismiss }: Props) {
  const [editedSuggestion, setEditedSuggestion] = useState(suggestion)
  const currentText = currentSpans.map(s => s.text).join(' ')

  return (
    <div className="flex flex-col gap-4">
      <h2 className="text-base font-semibold text-gray-800">Review Suggestion</h2>
      <div className="grid grid-cols-2 gap-4">
        {/* Left: current document */}
        <div className="rounded border border-gray-200 bg-gray-50 p-4">
          <h3 className="text-xs font-semibold uppercase tracking-wide text-gray-500 mb-2">Current Document</h3>
          <p className="text-sm text-gray-700 leading-7 whitespace-pre-wrap">{currentText}</p>
        </div>

        {/* Right: suggestion */}
        <div className="rounded border border-gray-200 bg-white p-4 flex flex-col gap-3">
          <h3 className="text-xs font-semibold uppercase tracking-wide text-gray-500">Suggested Addition</h3>
          <span className={`self-start rounded-full px-2 py-0.5 text-xs font-medium ${BADGE_COLORS[factor]}`}>
            {FACTOR_LABELS[factor]}
          </span>
          <textarea
            rows={4}
            value={editedSuggestion}
            onChange={e => setEditedSuggestion(e.target.value)}
            className="rounded border border-gray-300 p-2 text-sm text-gray-800 leading-7 focus:border-blue-400 focus:outline-none resize-none"
          />
          <div className="flex gap-2 mt-auto">
            <button
              onClick={() => onInsert(editedSuggestion)}
              className="rounded bg-blue-600 px-3 py-1.5 text-sm font-medium text-white hover:bg-blue-700"
            >
              Insert
            </button>
            <button
              onClick={onDismiss}
              className="rounded border border-gray-300 px-3 py-1.5 text-sm font-medium text-gray-700 hover:bg-gray-50"
            >
              Dismiss
            </button>
          </div>
        </div>
      </div>
    </div>
  )
}
