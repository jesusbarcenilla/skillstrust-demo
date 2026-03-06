import { Factor, Span } from './types'

const FACTOR_PATTERNS: [Factor, RegExp][] = [
  ['skills',             /skill|knowledge|experience|qualification|degree|proficiency|certif|familiar|expertise/i],
  ['effort',             /effort|lift|physical|mental|stress|deadline|pressure|travel|overtime|demanding/i],
  ['working_conditions', /environment|office|remote|outdoor|indoor|temperature|noise|hazard|condition/i],
  ['autonomy',           /independen|decision|initiative|self-direct|discretion|judgment|autonomous/i],
  ['influence',          /impact|stakeholder|lead|influence|client|customer|present|persuad/i],
  ['complexity',         /complex|ambig|novel|dynamic|uncertain|diverse|problem.solv|analy|strateg/i],
]

const CANNED_SUGGESTIONS: Record<Factor, string> = {
  skills: 'The ideal candidate will have demonstrated proficiency in relevant tools and technologies, with a degree or equivalent qualification in a related field.',
  effort: 'This role requires sustained mental effort and the ability to manage competing deadlines in a fast-paced, demanding environment.',
  working_conditions: 'The position is primarily office-based with occasional remote working options available, operating in a standard indoor environment.',
  autonomy: 'The post holder will exercise independent judgment and decision-making within defined policy frameworks, working with a high degree of discretion.',
  influence: 'The role holder will lead and influence key stakeholders across the organisation, presenting recommendations to senior leadership teams.',
  complexity: 'The work involves analysing complex and ambiguous problems, developing strategic solutions in a dynamic and uncertain operating environment.',
}

export function analyze(text: string): Span[] {
  // Split on whitespace after sentence-ending punctuation, keeping the whitespace as a captured group
  const parts = text.split(/(?<=[.!?])(\s+)/)
  const spans: Span[] = []

  for (let i = 0; i < parts.length; i++) {
    const part = parts[i]
    if (!part) continue

    // Odd indices are the captured whitespace delimiters — preserve as null spans
    if (i % 2 === 1) {
      spans.push({ text: part, factor: null })
      continue
    }

    if (!part.trim()) {
      spans.push({ text: part, factor: null })
      continue
    }

    let matched = false
    for (const [factor, pattern] of FACTOR_PATTERNS) {
      if (pattern.test(part)) {
        spans.push({ text: part, factor })
        matched = true
        break
      }
    }
    if (!matched) spans.push({ text: part, factor: null })
  }

  return spans
}

export function generate(factor: Factor): string {
  return CANNED_SUGGESTIONS[factor]
}
