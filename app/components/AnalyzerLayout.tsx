import { Dispatch } from 'react'
import { AppState, Factor } from '@/app/lib/types'
import type { Action } from './JDAnalyzer'
import AnalyzerHeader from './AnalyzerHeader'
import InputPhase from './InputPhase'
import AnalyzedPhase from './AnalyzedPhase'
import ApprovedPhase from './ApprovedPhase'
import ReviewPhase from './ReviewPhase'
import Sidebar from './Sidebar'

type Props = {
  state: AppState
  dispatch: Dispatch<Action>
}

export default function AnalyzerLayout({ state, dispatch }: Props) {
  return (
    <div className="flex flex-col h-full overflow-y-auto">
      <AnalyzerHeader version={state.version} />

      <div className="flex flex-row h-full overflow-y-auto">
        <main className="flex-1 p-6 flex justify-center">
          {state.phase === 'input' && (
            <InputPhase
              rawText={state.rawText}
              onChangeText={text => dispatch({ type: 'SET_TEXT', payload: text })}
              onAnalyse={() => dispatch({ type: 'ANALYSE' })}
            />
          )}

          {state.phase === 'analyzed' && (
            <AnalyzedPhase
              analyzedSpans={state.analyzedSpans}
              hiddenFactors={state.hiddenFactors}
              onApprove={() => dispatch({ type: 'APPROVE' })}
              onReview={f => dispatch({ type: 'OPEN_REVIEW', payload: f })}
            />
          )}

          {state.phase === 'review' && state.reviewFactor && (
            <ReviewPhase
              key={state.reviewFactor}
              factor={state.reviewFactor}
              suggestion={state.generatedSuggestion!}
              onInsert={text => dispatch({ type: 'INSERT_SUGGESTION', payload: text })}
              onDismiss={() => dispatch({ type: 'DISMISS_REVIEW' })}
            />
          )}

          {state.phase === 'approved' && state.snapshot && (
            <ApprovedPhase
              snapshot={state.snapshot}
              onReset={() => dispatch({ type: 'RESET' })}
            />
          )}
        </main>

        <Sidebar
          spans={state.analyzedSpans}
          hiddenFactors={state.hiddenFactors}
          phase={state.phase}
          onToggleFactor={(f: Factor) => dispatch({ type: 'TOGGLE_FACTOR', payload: f })}
          onGenerateFactor={(f: Factor) => dispatch({ type: 'OPEN_REVIEW', payload: f })}
          onShowAll={() => dispatch({ type: 'SHOW_ALL_FACTORS' })}
          onHideAll={() => dispatch({ type: 'HIDE_ALL_FACTORS' })}
        />
      </div>
    </div>
  )
}
