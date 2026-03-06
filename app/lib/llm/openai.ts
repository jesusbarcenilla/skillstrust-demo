import { Factor } from '../types'
import {
  ANALYZE_SYSTEM_PROMPT,
  buildAnalyzeUserMessage,
  GENERATE_SYSTEM_PROMPT,
  buildGenerateUserMessage,
} from './prompts'

const DEFAULT_MODEL = 'gpt-4o-mini'

async function callOpenAI(model: string, apiKey: string, systemPrompt: string, userMessage: string): Promise<string> {
  const res = await fetch('https://api.openai.com/v1/chat/completions', {
    method: 'POST',
    headers: {
      'Content-Type': 'application/json',
      Authorization: `Bearer ${apiKey}`,
    },
    body: JSON.stringify({
      model,
      messages: [
        { role: 'system', content: systemPrompt },
        { role: 'user', content: userMessage },
      ],
      response_format: { type: 'json_object' },
    }),
  })
  if (!res.ok) {
    const detail = await res.text()
    throw new Error(`OpenAI API error ${res.status}: ${detail}`)
  }
  const data = await res.json()
  return data.choices[0].message.content
}

export async function analyze(sentences: string[]): Promise<Array<Factor | null>> {
  const apiKey = process.env.OPENAI_API_KEY
  if (!apiKey) throw new Error('OPENAI_API_KEY is not set')
  const model = process.env.LLM_MODEL ?? DEFAULT_MODEL
  const text = await callOpenAI(model, apiKey, ANALYZE_SYSTEM_PROMPT, buildAnalyzeUserMessage(sentences))
  return JSON.parse(text).classifications
}

export async function generate(factor: Factor): Promise<string> {
  const apiKey = process.env.OPENAI_API_KEY
  if (!apiKey) throw new Error('OPENAI_API_KEY is not set')
  const model = process.env.LLM_MODEL ?? DEFAULT_MODEL
  const text = await callOpenAI(model, apiKey, GENERATE_SYSTEM_PROMPT, buildGenerateUserMessage(factor))
  return JSON.parse(text).suggestion
}
