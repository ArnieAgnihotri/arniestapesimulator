import { memo } from 'react';
import { State } from '@/types/turing-machine';

interface StateDisplayProps {
  states: Map<string, State>;
  currentState: string;
  isHalted: boolean;
  isAccepted: boolean;
}

export const StateDisplay = memo(({ states, currentState, isHalted, isAccepted }: StateDisplayProps) => {
  const stateArray = Array.from(states.values());

  return (
    <div className="space-y-4">
      <h3 className="section-header text-lg font-bold text-foreground tracking-tight">States</h3>

      <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-6 gap-2.5">
        {stateArray.map((state) => {
          const isCurrent = state.name === currentState;
          const isAcceptState = state.isAccept;
          const isRejectState = state.isReject;

          return (
            <div
              key={state.name}
              className={`
                relative p-3.5 rounded-xl border-2 transition-all duration-300 select-none
                ${
                  isCurrent && !isHalted
                    ? 'border-primary bg-primary/12'
                    : isCurrent && isHalted && isAcceptState
                    ? 'border-accent bg-accent/12'
                    : isCurrent && isHalted && isRejectState
                    ? 'border-destructive bg-destructive/12'
                    : isAcceptState
                    ? 'border-accent/30 bg-accent/5'
                    : isRejectState
                    ? 'border-destructive/30 bg-destructive/5'
                    : 'border-border bg-card/50 hover:border-primary/20 hover:bg-primary/3'
                }
              `}
              style={
                isCurrent && !isHalted
                  ? { boxShadow: 'var(--glow-primary)' }
                  : isCurrent && isHalted && isAcceptState
                  ? { boxShadow: 'var(--glow-accent)' }
                  : isCurrent && isHalted && isRejectState
                  ? { boxShadow: 'var(--glow-destructive)' }
                  : undefined
              }
            >
              {isCurrent && !isHalted && (
                <div className="absolute inset-0 rounded-xl animate-breathe pointer-events-none" />
              )}
              <div className="relative z-10 font-mono font-bold text-center text-sm">
                {state.name}
              </div>
              {isAcceptState && (
                <div className="text-[10px] text-accent text-center mt-1 font-semibold uppercase tracking-wider">Accept</div>
              )}
              {isRejectState && (
                <div className="text-[10px] text-destructive text-center mt-1 font-semibold uppercase tracking-wider">Reject</div>
              )}
            </div>
          );
        })}
      </div>

      {/* Halted banner */}
      {isHalted && (
        <div
          className={`
            p-4 rounded-xl border-2 text-center font-bold text-base tracking-wide
            animate-fade-slide-in transition-all duration-300
            ${
              isAccepted
                ? 'border-accent bg-accent/10 text-accent'
                : 'border-destructive bg-destructive/10 text-destructive'
            }
          `}
          style={{
            boxShadow: isAccepted ? 'var(--glow-accent)' : 'var(--glow-destructive)',
          }}
        >
          {isAccepted ? '✓ ACCEPTED' : '✗ REJECTED'}
        </div>
      )}
    </div>
  );
});
