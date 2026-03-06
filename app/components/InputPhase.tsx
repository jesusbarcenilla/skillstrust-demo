import PhaseLayout from './PhaseLayout'
import RichTextEditor from './RichTextEditor'

type Props = {
  rawText: string
  onChangeText: (text: string) => void
  onAnalyse: () => void
  isLoading?: boolean
}

export default function InputPhase({ rawText, onChangeText, onAnalyse, isLoading }: Props) {
  return (
    <PhaseLayout
      instruction="Paste a job description"
      cta={
        <button
          onClick={onAnalyse}
          disabled={!rawText.trim() || isLoading}
          className="self-start rounded bg-blue-600 px-5 py-2 text-sm font-medium text-white hover:bg-blue-700 disabled:opacity-40 disabled:cursor-not-allowed"
        >
          {isLoading ? 'Analysing…' : 'Analyse'}
        </button>
      }
    >
      <RichTextEditor onChange={onChangeText} />
    </PhaseLayout>
  )
}
