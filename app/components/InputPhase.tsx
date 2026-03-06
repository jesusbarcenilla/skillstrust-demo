import RichTextEditor from './RichTextEditor'

type Props = {
  rawText: string
  onChangeText: (text: string) => void
  onAnalyse: () => void
}

export default function InputPhase({ rawText, onChangeText, onAnalyse }: Props) {
  return (
    <div className="flex flex-col gap-4 max-w-2xl">
      <label className="text-sm font-medium text-gray-700">
        Paste a job description
      </label>
      <RichTextEditor onChange={onChangeText} />
      <button
        onClick={onAnalyse}
        disabled={!rawText.trim()}
        className="self-start rounded bg-blue-600 px-5 py-2 text-sm font-medium text-white hover:bg-blue-700 disabled:opacity-40 disabled:cursor-not-allowed"
      >
        Analyse
      </button>
    </div>
  )
}
