'use client'

import { useReducer } from 'react'
import { AppState, Factor, Span, ALL_FACTORS } from '@/app/lib/types'
import { analyze, generate } from '@/app/lib/mockLlm'
import AnalyzerLayout from './AnalyzerLayout'

export type Action =
  | { type: 'SET_TEXT'; payload: string }
  | { type: 'ANALYSE' }
  | { type: 'RESET' }
  | { type: 'TOGGLE_FACTOR'; payload: Factor }
  | { type: 'SHOW_ALL_FACTORS' }
  | { type: 'HIDE_ALL_FACTORS' }
  | { type: 'OPEN_REVIEW'; payload: Factor }
  | { type: 'INSERT_SUGGESTION'; payload?: string }
  | { type: 'DISMISS_REVIEW' }
  | { type: 'APPROVE' }

const initialState: AppState = {
  phase: 'input',
  rawText: '',
  analyzedSpans: [],
  hiddenFactors: new Set(),
  reviewFactor: null,
  generatedSuggestion: null,
  snapshot: null,
  version: 1,
}

function reducer(state: AppState, action: Action): AppState {
  switch (action.type) {
    case 'SET_TEXT':
      return { ...state, rawText: action.payload }

    case 'ANALYSE':
      return {
        ...state,
        phase: 'analyzed',
        analyzedSpans: analyze(state.rawText),
      }

    case 'RESET':
      return { ...initialState }

    case 'TOGGLE_FACTOR': {
      const next = new Set(state.hiddenFactors)
      if (next.has(action.payload)) {
        next.delete(action.payload)
      } else {
        next.add(action.payload)
      }
      return { ...state, hiddenFactors: next }
    }

    case 'SHOW_ALL_FACTORS':
      return { ...state, hiddenFactors: new Set() }

    case 'HIDE_ALL_FACTORS':
      return { ...state, hiddenFactors: new Set(ALL_FACTORS) }

    case 'OPEN_REVIEW':
      return {
        ...state,
        phase: 'review',
        reviewFactor: action.payload,
        generatedSuggestion: generate(action.payload),
      }

    case 'INSERT_SUGGESTION': {
      if (!state.generatedSuggestion || !state.reviewFactor) return state
      const newSpan: Span = { text: action.payload ?? state.generatedSuggestion, factor: state.reviewFactor }
      return {
        ...state,
        phase: 'analyzed',
        analyzedSpans: [...state.analyzedSpans, newSpan],
        reviewFactor: null,
        generatedSuggestion: null,
      }
    }

    case 'DISMISS_REVIEW':
      return { ...state, phase: 'analyzed', reviewFactor: null, generatedSuggestion: null }

    case 'APPROVE':
      return {
        ...state,
        phase: 'approved',
        snapshot: {
          id: crypto.randomUUID(),
          rawText: state.rawText,
          analyzedSpans: state.analyzedSpans,
          approvedAt: new Date().toISOString(),
          version: state.version,
        },
      }

    default:
      return state
  }
}

export default function JDAnalyzer() {
  const [state, dispatch] = useReducer(reducer, initialState)
  return <AnalyzerLayout state={state} dispatch={dispatch} />
}
