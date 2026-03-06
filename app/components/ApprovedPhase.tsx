import { CheckCircle } from 'lucide-react'
import { Snapshot } from '@/app/lib/types'
import RichTextEditor from './RichTextEditor'

type Props = {
  snapshot: Snapshot
  onReset: () => void
}

export default function ApprovedPhase({ snapshot, onReset }: Props) {
  return (
    <div className="flex flex-col gap-4 max-w-2xl">
      <div className="flex items-center gap-2">
        <CheckCircle className="text-green-600" size={20} />
        <span className="rounded-full bg-green-100 px-2 py-0.5 text-sm font-medium text-green-800">
          Approved
        </span>
        <span className="text-sm text-gray-500">
          v{snapshot.version} &mdash; {new Date(snapshot.approvedAt).toLocaleString()}
        </span>
      </div>
      <RichTextEditor spans={snapshot.analyzedSpans} hiddenFactors={new Set()} />
      <button
        onClick={onReset}
        className="self-start text-sm text-blue-600 underline hover:no-underline"
      >
        Start New Analysis
      </button>
    </div>
  )
}
