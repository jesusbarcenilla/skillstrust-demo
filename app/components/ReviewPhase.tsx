import { useState } from 'react'
import { Factor } from '@/app/lib/types'
import { FACTOR_LABELS, FACTOR_COLORS, FACTOR_DESCRIPTIONS } from '@/app/lib/factors'
import PhaseLayout from './PhaseLayout'

interface Props {
  factor: Factor
  suggestion: string
  onInsert: (text: string) => void
  onDismiss: () => void
}

export default function ReviewPhase({ factor, suggestion, onInsert, onDismiss }: Props) {
  const [editedSuggestion, setEditedSuggestion] = useState(suggestion)

  return (
    <PhaseLayout
      instruction="Review and edit the suggested addition before inserting it"
      cta={
        <div className="flex gap-3">
          <button
            onClick={() => onInsert(editedSuggestion)}
            className="rounded bg-blue-600 px-5 py-2 text-sm font-medium text-white hover:bg-blue-700"
          >
            Insert
          </button>
          <button
            onClick={onDismiss}
            className="rounded border border-gray-300 px-5 py-2 text-sm font-medium text-gray-700 hover:bg-gray-50"
          >
            Dismiss
          </button>
        </div>
      }
    >
      <div className="flex flex-col gap-3">
        <div className="flex items-center gap-2">
          <span className={`rounded-full px-2 py-0.5 text-xs font-medium ${FACTOR_COLORS[factor]}`}>
            {FACTOR_LABELS[factor]}
          </span>
          <span className="text-sm text-gray-500">{FACTOR_DESCRIPTIONS[factor]}</span>
        </div>
        <textarea
          rows={4}
          value={editedSuggestion}
          onChange={e => setEditedSuggestion(e.target.value)}
          className="w-full rounded border border-gray-300 p-2 text-sm text-gray-800 leading-7 focus:border-blue-400 focus:outline-none resize-none"
        />
      </div>
    </PhaseLayout>
  )
}
