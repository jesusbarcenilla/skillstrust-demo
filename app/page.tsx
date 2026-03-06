import JDAnalyzer from '@/app/components/JDAnalyzer'

export default function Home() {
  const provider = process.env.LLM_PROVIDER ?? 'mock'
  return <JDAnalyzer provider={provider} />
}
