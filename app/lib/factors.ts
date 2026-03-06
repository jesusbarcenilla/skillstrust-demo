import { Factor } from './types'

export const FACTOR_LABELS: Record<Factor, string> = {
  skills:             'Skills',
  effort:             'Effort',
  working_conditions: 'Working Conditions',
  autonomy:           'Autonomy',
  influence:          'Influence',
  complexity:         'Complexity',
}

export const FACTOR_COLORS: Record<Factor, string> = {
  skills:             'bg-green-200 text-green-900',
  effort:             'bg-yellow-200 text-yellow-900',
  working_conditions: 'bg-orange-200 text-orange-900',
  autonomy:           'bg-purple-200 text-purple-900',
  influence:          'bg-pink-200 text-pink-900',
  complexity:         'bg-indigo-400 text-white',
}

export const FACTOR_ALERT_COLORS: Record<Factor, { card: string; text: string; button: string }> = {
  skills:             { card: 'border-green-200 bg-green-50',   text: 'text-green-800',  button: 'text-green-900' },
  effort:             { card: 'border-yellow-200 bg-yellow-50', text: 'text-yellow-800', button: 'text-yellow-900' },
  working_conditions: { card: 'border-orange-200 bg-orange-50', text: 'text-orange-800', button: 'text-orange-900' },
  autonomy:           { card: 'border-purple-200 bg-purple-50', text: 'text-purple-800', button: 'text-purple-900' },
  influence:          { card: 'border-pink-200 bg-pink-50',     text: 'text-pink-800',   button: 'text-pink-900' },
  complexity:         { card: 'border-indigo-200 bg-indigo-50', text: 'text-indigo-800', button: 'text-indigo-900' },
}

export const FACTOR_DESCRIPTIONS: Record<Factor, string> = {
  skills:             'Knowledge, qualifications, and technical expertise required for the role.',
  effort:             'Physical or mental demands placed on the role holder.',
  working_conditions: 'Environment and circumstances in which work is performed.',
  autonomy:           'Degree of independence and decision-making freedom in the role.',
  influence:          'Impact on others, the organisation, or external stakeholders.',
  complexity:         'Variety, difficulty, and ambiguity of tasks and problems faced.',
}

export const DOT_COLORS: Record<Factor, string> = {
  skills:             'bg-green-400',
  effort:             'bg-yellow-400',
  working_conditions: 'bg-orange-400',
  autonomy:           'bg-purple-300',
  influence:          'bg-pink-400',
  complexity:         'bg-indigo-500',
}
