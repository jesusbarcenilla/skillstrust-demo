export type Factor = 'skills' | 'effort' | 'working_conditions' | 'autonomy' | 'influence' | 'complexity'

export const ALL_FACTORS: Factor[] = ['skills', 'effort', 'working_conditions', 'autonomy', 'influence', 'complexity']

export interface Span {
  text: string
  factor: Factor | null
}

export interface Snapshot {
  id: string
  rawText: string
  analyzedSpans: Span[]
  approvedAt: string
  version: number
}

export interface AppState {
  phase: 'input' | 'analyzed' | 'review' | 'approved'
  rawText: string
  analyzedSpans: Span[]
  hiddenFactors: Set<Factor>
  reviewFactor: Factor | null
  generatedSuggestion: string | null
  snapshot: Snapshot | null
  version: number
  isLoading: boolean
}
