type Props = {
  version: number
  provider: string
}

export default function AnalyzerHeader({ version, provider }: Props) {
  return (
    <header className="flex items-center border-b border-gray-200 px-6 py-3">
      <div className="flex items-center gap-3">
        <h1 className="text-lg font-semibold text-gray-900">JD Evidence Factor Analyzer</h1>
        <span className="rounded-full bg-gray-100 px-2 py-0.5 text-xs text-gray-500">
          v{version}
        </span>
        <span className={`rounded-full px-2 py-0.5 text-xs ${
          provider === 'mock'
            ? 'bg-gray-100 text-gray-500'
            : 'bg-blue-100 text-blue-600'
        }`}>
          {provider}
        </span>
      </div>
    </header>
  )
}
