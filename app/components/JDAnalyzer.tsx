'use client'

import { useReducer } from 'react'
import { CheckCircle } from 'lucide-react'
import { AppState, Factor, Span, ALL_FACTORS } from '@/app/lib/types'
import { analyze, generate } from '@/app/lib/mockLlm'
import HighlightedText from './HighlightedText'
import Sidebar from './Sidebar'
import ReviewPanel from './ReviewPanel'

type Action =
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
        reviewFactor: action.payload,
        generatedSuggestion: generate(action.payload),
      }

    case 'INSERT_SUGGESTION': {
      if (!state.generatedSuggestion || !state.reviewFactor) return state
      const newSpan: Span = { text: action.payload ?? state.generatedSuggestion, factor: state.reviewFactor }
      return {
        ...state,
        analyzedSpans: [...state.analyzedSpans, newSpan],
        reviewFactor: null,
        generatedSuggestion: null,
      }
    }

    case 'DISMISS_REVIEW':
      return { ...state, reviewFactor: null, generatedSuggestion: null }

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

  return (
    <div className="flex flex-col min-h-screen bg-white">
      {/* Header */}
      <header className="flex items-center justify-between border-b border-gray-200 px-6 py-3">
        <div className="flex items-center gap-3">
          <h1 className="text-lg font-semibold text-gray-900">JD Evidence Factor Analyzer</h1>
          <span className="rounded-full bg-gray-100 px-2 py-0.5 text-xs text-gray-500">
            v{state.version}
          </span>
        </div>
        {state.phase === 'analyzed' && (
          <button
            onClick={() => dispatch({ type: 'APPROVE' })}
            className="rounded bg-green-600 px-4 py-1.5 text-sm font-medium text-white hover:bg-green-700"
          >
            Approve
          </button>
        )}
      </header>

      {/* Body */}
      <div className="flex flex-1 overflow-hidden">
        {/* Main area */}
        <main className="flex-1 overflow-auto p-6">
          {state.phase === 'input' && (
            <div className="flex flex-col gap-4 max-w-2xl">
              <label className="text-sm font-medium text-gray-700" htmlFor="jd-input">
                Paste a job description
              </label>
              <textarea
                id="jd-input"
                rows={16}
                value={state.rawText}
                onChange={e => dispatch({ type: 'SET_TEXT', payload: e.target.value })}
                placeholder="Paste job description text here…"
                className="rounded border border-gray-300 p-3 text-sm text-gray-800 leading-7 focus:border-blue-400 focus:outline-none resize-none"
              />
              <button
                onClick={() => dispatch({ type: 'ANALYSE' })}
                disabled={!state.rawText.trim()}
                className="self-start rounded bg-blue-600 px-5 py-2 text-sm font-medium text-white hover:bg-blue-700 disabled:opacity-40 disabled:cursor-not-allowed"
              >
                Analyse
              </button>
            </div>
          )}

          {state.phase === 'analyzed' && (
            <>
              {state.reviewFactor ? (
                <ReviewPanel
                  factor={state.reviewFactor}
                  suggestion={state.generatedSuggestion!}
                  currentSpans={state.analyzedSpans}
                  onInsert={(text) => dispatch({ type: 'INSERT_SUGGESTION', payload: text })}
                  onDismiss={() => dispatch({ type: 'DISMISS_REVIEW' })}
                />
              ) : (
                <HighlightedText spans={state.analyzedSpans} hiddenFactors={state.hiddenFactors} />
              )}
            </>
          )}

          {state.phase === 'approved' && state.snapshot && (
            <div className="flex flex-col gap-4 max-w-2xl">
              <div className="flex items-center gap-2">
                <CheckCircle className="text-green-600" size={20} />
                <span className="rounded-full bg-green-100 px-2 py-0.5 text-sm font-medium text-green-800">Approved</span>
                <span className="text-sm text-gray-500">
                  v{state.snapshot.version} &mdash; {new Date(state.snapshot.approvedAt).toLocaleString()}
                </span>
              </div>
              <HighlightedText spans={state.snapshot.analyzedSpans} hiddenFactors={new Set()} />
              <button
                onClick={() => dispatch({ type: 'RESET' })}
                className="self-start text-sm text-blue-600 underline hover:no-underline"
              >
                Start New Analysis
              </button>
            </div>
          )}
        </main>

        {/* Sidebar */}
        <Sidebar
          spans={state.analyzedSpans}
          hiddenFactors={state.hiddenFactors}
          phase={state.phase}
          onToggleFactor={f => dispatch({ type: 'TOGGLE_FACTOR', payload: f })}
          onGenerateFactor={f => dispatch({ type: 'OPEN_REVIEW', payload: f })}
          onShowAll={() => dispatch({ type: 'SHOW_ALL_FACTORS' })}
          onHideAll={() => dispatch({ type: 'HIDE_ALL_FACTORS' })}
        />
      </div>
    </div>
  )
}
