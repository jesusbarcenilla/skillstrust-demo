'use client'

import { useReducer, useCallback } from 'react'
import { AppState, Factor, Span, ALL_FACTORS } from '@/app/lib/types'
import AnalyzerLayout from './AnalyzerLayout'

export type Action =
  | { type: 'SET_TEXT'; payload: string }
  | { type: 'ANALYSE'; payload?: Span[] }
  | { type: 'SET_LOADING'; payload: boolean }
  | { type: 'RESET' }
  | { type: 'TOGGLE_FACTOR'; payload: Factor }
  | { type: 'SHOW_ALL_FACTORS' }
  | { type: 'HIDE_ALL_FACTORS' }
  | { type: 'OPEN_REVIEW'; payload: Factor; suggestion?: string }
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
  isLoading: false,
}

function reducer(state: AppState, action: Action): AppState {
  switch (action.type) {
    case 'SET_TEXT':
      return { ...state, rawText: action.payload }

    case 'SET_LOADING':
      return { ...state, isLoading: action.payload }

    case 'ANALYSE':
      return {
        ...state,
        phase: 'analyzed',
        analyzedSpans: action.payload ?? [],
        isLoading: false,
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
        generatedSuggestion: action.suggestion ?? null,
        isLoading: false,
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

export default function JDAnalyzer({ provider }: { provider: string }) {
  const [state, dispatch] = useReducer(reducer, initialState)

  const asyncDispatch = useCallback(
    async (action: Action) => {
      if (action.type === 'ANALYSE') {
        dispatch({ type: 'SET_LOADING', payload: true })
        try {
          const res = await fetch('/api/analyze', {
            method: 'POST',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify({ text: state.rawText }),
          })
          if (!res.ok) throw new Error('Analysis request failed')
          const { spans } = await res.json()
          dispatch({ type: 'ANALYSE', payload: spans })
        } catch (err) {
          console.error(err)
          dispatch({ type: 'SET_LOADING', payload: false })
        }
        return
      }

      if (action.type === 'OPEN_REVIEW') {
        dispatch({ type: 'SET_LOADING', payload: true })
        try {
          const res = await fetch('/api/generate', {
            method: 'POST',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify({ factor: action.payload }),
          })
          if (!res.ok) throw new Error('Generation request failed')
          const { suggestion } = await res.json()
          dispatch({ type: 'OPEN_REVIEW', payload: action.payload, suggestion })
        } catch (err) {
          console.error(err)
          dispatch({ type: 'SET_LOADING', payload: false })
        }
        return
      }

      dispatch(action)
    },
    [state.rawText, dispatch],
  )

  return <AnalyzerLayout state={state} dispatch={asyncDispatch} provider={provider} />
}
