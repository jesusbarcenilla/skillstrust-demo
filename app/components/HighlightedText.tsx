import { Factor, Span } from '@/app/lib/types'

const FACTOR_COLORS: Record<Factor, string> = {
  skills:             'bg-green-200 text-green-900',
  effort:             'bg-yellow-200 text-yellow-900',
  working_conditions: 'bg-orange-200 text-orange-900',
  autonomy:           'bg-blue-100 text-blue-900',
  influence:          'bg-blue-300 text-blue-900',
  complexity:         'bg-blue-500 text-white',
}

interface Props {
  spans: Span[]
  hiddenFactors: Set<Factor>
}

export default function HighlightedText({ spans, hiddenFactors }: Props) {
  return (
    <p className="leading-8 whitespace-pre-wrap">
      {spans.map((span, i) => {
        const isHighlighted = span.factor !== null && !hiddenFactors.has(span.factor)
        const colorClass = isHighlighted ? FACTOR_COLORS[span.factor!] : ''
        return (
          <span
            key={i}
            className={isHighlighted ? `${colorClass} rounded px-0.5` : undefined}
          >
            {span.text}
            {i < spans.length - 1 ? ' ' : ''}
          </span>
        )
      })}
    </p>
  )
}
