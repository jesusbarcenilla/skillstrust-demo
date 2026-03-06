import { Factor } from '../types'
import {
  ANALYZE_SYSTEM_PROMPT,
  buildAnalyzeUserMessage,
  GENERATE_SYSTEM_PROMPT,
  buildGenerateUserMessage,
} from './prompts'

const DEFAULT_MODEL = 'claude-haiku-4-5-20251001'

async function callClaude(model: string, apiKey: string, systemPrompt: string, userMessage: string): Promise<string> {
  const res = await fetch('https://api.anthropic.com/v1/messages', {
    method: 'POST',
    headers: {
      'Content-Type': 'application/json',
      'x-api-key': apiKey,
      'anthropic-version': '2023-06-01',
    },
    body: JSON.stringify({
      model,
      max_tokens: 1024,
      system: systemPrompt,
      messages: [{ role: 'user', content: userMessage }],
    }),
  })
  if (!res.ok) {
    const detail = await res.text()
    throw new Error(`Anthropic API error ${res.status}: ${detail}`)
  }
  const data = await res.json()
  return data.content[0].text
}

export async function analyze(sentences: string[]): Promise<Array<Factor | null>> {
  const apiKey = process.env.ANTHROPIC_API_KEY
  if (!apiKey) throw new Error('ANTHROPIC_API_KEY is not set')
  const model = process.env.LLM_MODEL ?? DEFAULT_MODEL
  const text = await callClaude(model, apiKey, ANALYZE_SYSTEM_PROMPT, buildAnalyzeUserMessage(sentences))
  return JSON.parse(text).classifications
}

export async function generate(factor: Factor): Promise<string> {
  const apiKey = process.env.ANTHROPIC_API_KEY
  if (!apiKey) throw new Error('ANTHROPIC_API_KEY is not set')
  const model = process.env.LLM_MODEL ?? DEFAULT_MODEL
  const text = await callClaude(model, apiKey, GENERATE_SYSTEM_PROMPT, buildGenerateUserMessage(factor))
  return JSON.parse(text).suggestion
}
