import { AlertTriangle, Eye, EyeOff } from 'lucide-react'
import { Factor, Span, AppState, ALL_FACTORS } from '@/app/lib/types'

const FACTOR_LABELS: Record<Factor, string> = {
  skills: 'Skills',
  effort: 'Effort',
  working_conditions: 'Working Conditions',
  autonomy: 'Autonomy',
  influence: 'Influence',
  complexity: 'Complexity',
}

const DOT_COLORS: Record<Factor, string> = {
  skills:             'bg-green-400',
  effort:             'bg-yellow-400',
  working_conditions: 'bg-orange-400',
  autonomy:           'bg-blue-200',
  influence:          'bg-blue-400',
  complexity:         'bg-blue-600',
}

interface Props {
  spans: Span[]
  hiddenFactors: Set<Factor>
  phase: AppState['phase']
  onToggleFactor: (f: Factor) => void
  onGenerateFactor: (f: Factor) => void
  onShowAll: () => void
  onHideAll: () => void
}

export default function Sidebar({ spans, hiddenFactors, phase, onToggleFactor, onGenerateFactor, onShowAll, onHideAll }: Props) {
  const presentFactors = new Set(spans.filter(s => s.factor).map(s => s.factor as Factor))
  const missingFactors = ALL_FACTORS.filter(f => !presentFactors.has(f))

  return (
    <aside className="w-72 shrink-0 border-l border-gray-200 bg-gray-50 p-4 flex flex-col gap-6">
      {/* Legend */}
      <div>
        <div className="flex items-center justify-between mb-2">
          <h2 className="text-xs font-semibold uppercase tracking-wide text-gray-500">Evidence Factors</h2>
          <button
            onClick={hiddenFactors.size === 0 ? onHideAll : onShowAll}
            className="rounded p-0.5 hover:bg-gray-100"
          >
            {hiddenFactors.size === 0
              ? <Eye size={14} className="text-gray-400" />
              : <EyeOff size={14} className="text-gray-400" />}
          </button>
        </div>
        <ul className="flex flex-col gap-1">
          {ALL_FACTORS.map(factor => {
            const hidden = hiddenFactors.has(factor)
            return (
              <li key={factor}>
                <button
                  onClick={() => onToggleFactor(factor)}
                  className={`flex w-full items-center gap-2 rounded px-2 py-1 text-sm transition-opacity hover:bg-gray-100 ${hidden ? 'opacity-40' : ''}`}
                >
                  <span className={`h-3 w-3 rounded-full shrink-0 ${DOT_COLORS[factor]}`} />
                  <span className="flex-1 text-left text-gray-800">{FACTOR_LABELS[factor]}</span>
                  {hidden ? <EyeOff size={14} className="text-gray-400" /> : <Eye size={14} className="text-gray-400" />}
                </button>
              </li>
            )
          })}
        </ul>
      </div>

      {/* Missing Alerts */}
      <div>
        <h2 className="text-xs font-semibold uppercase tracking-wide text-gray-500 mb-2">Coverage</h2>
        {phase === 'input' ? (
          <p className="text-sm text-gray-400">Analyse a job description to see coverage.</p>
        ) : missingFactors.length === 0 ? (
          <p className="text-sm text-green-600">All factors covered.</p>
        ) : (
          <ul className="flex flex-col gap-2">
            {missingFactors.map(factor => (
              <li key={factor} className="rounded border border-orange-200 bg-orange-50 p-2">
                <div className="flex items-center gap-1 text-sm text-orange-700 mb-1">
                  <AlertTriangle size={14} />
                  <span>{FACTOR_LABELS[factor]} missing</span>
                </div>
                {phase !== 'approved' && (
                  <button
                    onClick={() => onGenerateFactor(factor)}
                    className="text-xs font-medium text-orange-800 underline hover:no-underline"
                  >
                    Generate {FACTOR_LABELS[factor]}
                  </button>
                )}
              </li>
            ))}
          </ul>
        )}
      </div>
    </aside>
  )
}
