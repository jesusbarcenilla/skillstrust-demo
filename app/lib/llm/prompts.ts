import { Factor } from '../types'

export const ANALYZE_SYSTEM_PROMPT = `You are an expert job description analyst. Classify sentences from job descriptions into one of six evidence factors:

- skills: Knowledge, skills, qualifications, experience, certifications, or expertise required
- effort: Physical/mental demands, deadlines, pressure, travel, overtime, or work intensity
- working_conditions: Work environment, location (office/remote/outdoor), physical conditions, hazards, or noise
- autonomy: Independent decision-making, self-direction, judgment, discretion, or initiative
- influence: Stakeholder engagement, leadership, client/customer interaction, presenting, or persuasion
- complexity: Complex problems, ambiguity, novel challenges, strategic thinking, or analysis

Return ONLY a JSON object:
{ "classifications": ["factor_or_null", ...] }

One element per input sentence, in order. Use null if no factor applies. Valid values: "skills", "effort", "working_conditions", "autonomy", "influence", "complexity", null.`

export function buildAnalyzeUserMessage(sentences: string[]): string {
  const numbered = sentences.map((s, i) => `${i + 1}. ${s}`).join('\n')
  return `Classify each sentence below:\n\n${numbered}`
}

export const GENERATE_SYSTEM_PROMPT = `You are an expert job description writer. Generate a single professional sentence demonstrating the specified evidence factor for inclusion in a job description.

Return ONLY a JSON object:
{ "suggestion": "your sentence here" }`

export function buildGenerateUserMessage(factor: Factor): string {
  return `Generate a sentence demonstrating the "${factor}" factor.`
}
