import { Factor, Span } from '../types'
import * as mock from '../mockLlm'
import * as gemini from './gemini'
import * as openai from './openai'
import * as claude from './claude'

function splitAndExtractSentences(text: string): { parts: string[]; sentenceIndices: number[] } {
  const parts = text.split(/(?<=[.!?])(\s+)/)
  const sentenceIndices: number[] = []
  for (let i = 0; i < parts.length; i++) {
    if (i % 2 === 0 && parts[i] && parts[i].trim()) {
      sentenceIndices.push(i)
    }
  }
  return { parts, sentenceIndices }
}

function reconstructSpans(
  parts: string[],
  sentenceIndices: number[],
  classifications: Array<Factor | null>,
): Span[] {
  const spans: Span[] = []
  for (let i = 0; i < parts.length; i++) {
    const part = parts[i]
    if (!part) continue
    if (i % 2 === 1) {
      spans.push({ text: part, factor: null })
      continue
    }
    if (!part.trim()) {
      spans.push({ text: part, factor: null })
      continue
    }
    const classIdx = sentenceIndices.indexOf(i)
    spans.push({ text: part, factor: classifications[classIdx] ?? null })
  }
  return spans
}

async function classifyWithProvider(
  provider: string,
  sentences: string[],
): Promise<Array<Factor | null>> {
  if (provider === 'gemini') return gemini.analyze(sentences)
  if (provider === 'openai') return openai.analyze(sentences)
  if (provider === 'claude') return claude.analyze(sentences)
  throw new Error(`Unknown LLM provider: ${provider}`)
}

export async function analyze(text: string): Promise<Span[]> {
  const provider = process.env.LLM_PROVIDER ?? 'mock'
  if (provider === 'mock') return mock.analyze(text)

  const { parts, sentenceIndices } = splitAndExtractSentences(text)
  const sentences = sentenceIndices.map(i => parts[i])
  const classifications = await classifyWithProvider(provider, sentences)
  return reconstructSpans(parts, sentenceIndices, classifications)
}

export async function generate(factor: Factor): Promise<string> {
  const provider = process.env.LLM_PROVIDER ?? 'mock'
  if (provider === 'mock') return mock.generate(factor)
  if (provider === 'gemini') return gemini.generate(factor)
  if (provider === 'openai') return openai.generate(factor)
  if (provider === 'claude') return claude.generate(factor)
  throw new Error(`Unknown LLM provider: ${provider}`)
}
