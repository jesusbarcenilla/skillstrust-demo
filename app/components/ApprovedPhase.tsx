import { Snapshot } from '@/app/lib/types'
import PhaseLayout from './PhaseLayout'
import RichTextEditor from './RichTextEditor'

type Props = {
  snapshot: Snapshot
  onReset: () => void
}

export default function ApprovedPhase({ snapshot, onReset }: Props) {
  return (
    <PhaseLayout
      instruction={`Approved — v${snapshot.version} · ${new Date(snapshot.approvedAt).toLocaleString()}`}
      cta={
        <button
          onClick={onReset}
          className="self-start rounded bg-gray-600 px-5 py-2 text-sm font-medium text-white hover:bg-gray-700"
        >
          Start New Analysis
        </button>
      }
    >
      <RichTextEditor spans={snapshot.analyzedSpans} hiddenFactors={new Set()} />
    </PhaseLayout>
  )
}
