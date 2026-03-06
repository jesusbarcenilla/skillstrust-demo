import { AppState } from '@/app/lib/types'

type Props = {
  version: number
  phase: AppState['phase']
  onApprove: () => void
}

export default function AnalyzerHeader({ version, phase, onApprove }: Props) {
  return (
    <header className="flex items-center justify-between border-b border-gray-200 px-6 py-3">
      <div className="flex items-center gap-3">
        <h1 className="text-lg font-semibold text-gray-900">JD Evidence Factor Analyzer</h1>
        <span className="rounded-full bg-gray-100 px-2 py-0.5 text-xs text-gray-500">
          v{version}
        </span>
      </div>
      {phase === 'analyzed' && (
        <button
          onClick={onApprove}
          className="rounded bg-green-600 px-4 py-1.5 text-sm font-medium text-white hover:bg-green-700"
        >
          Approve
        </button>
      )}
    </header>
  )
}
