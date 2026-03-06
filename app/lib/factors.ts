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

export const DOT_COLORS: Record<Factor, string> = {
  skills:             'bg-green-400',
  effort:             'bg-yellow-400',
  working_conditions: 'bg-orange-400',
  autonomy:           'bg-purple-300',
  influence:          'bg-pink-400',
  complexity:         'bg-indigo-500',
}
