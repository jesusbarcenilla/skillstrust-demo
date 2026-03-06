import { GoogleGenAI } from '@google/genai'
import { Factor } from '../types'
import {
  ANALYZE_SYSTEM_PROMPT,
  buildAnalyzeUserMessage,
  GENERATE_SYSTEM_PROMPT,
  buildGenerateUserMessage,
} from './prompts'

const DEFAULT_MODEL = 'gemini-2.5-flash'

function getClient(): { ai: GoogleGenAI; model: string } {
  const apiKey = process.env.GEMINI_API_KEY
  if (!apiKey) throw new Error('GEMINI_API_KEY is not set')
  return { ai: new GoogleGenAI({ apiKey }), model: process.env.LLM_MODEL || DEFAULT_MODEL }
}

async function callGemini(systemPrompt: string, userMessage: string): Promise<string> {
  const { ai, model } = getClient()
  const response = await ai.models.generateContent({
    model,
    config: {
      systemInstruction: systemPrompt,
      responseMimeType: 'application/json',
    },
    contents: userMessage,
  })
  return response.text ?? ''
}

export async function analyze(sentences: string[]): Promise<Array<Factor | null>> {
  const text = await callGemini(ANALYZE_SYSTEM_PROMPT, buildAnalyzeUserMessage(sentences))
  return JSON.parse(text).classifications
}

export async function generate(factor: Factor): Promise<string> {
  const text = await callGemini(GENERATE_SYSTEM_PROMPT, buildGenerateUserMessage(factor))
  return JSON.parse(text).suggestion
}
