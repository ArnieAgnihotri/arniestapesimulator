import { State } from '@/types/turing-machine';

interface StateDisplayProps {
  states: Map<string, State>;
  currentState: string;
  isHalted: boolean;
  isAccepted: boolean;
}

export const StateDisplay = ({ states, currentState, isHalted, isAccepted }: StateDisplayProps) => {
  const stateArray = Array.from(states.values());

  return (
    <div className="space-y-4">
      <h3 className="text-xl font-bold text-foreground">States</h3>
      <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 gap-3">
        {stateArray.map((state) => {
          const isCurrent = state.name === currentState;
          const isAcceptState = state.isAccept;
          const isRejectState = state.isReject;

          return (
            <div
              key={state.name}
              className={`
                p-4 rounded-lg border-2 transition-all duration-300
                ${
                  isCurrent && !isHalted
                    ? 'border-primary bg-primary/20 glow-primary scale-105'
                    : isCurrent && isHalted && isAcceptState
                    ? 'border-accent bg-accent/20 glow-accent'
                    : isCurrent && isHalted && isRejectState
                    ? 'border-destructive bg-destructive/20 glow-destructive'
                    : isAcceptState
                    ? 'border-accent/50 bg-accent/10'
                    : isRejectState
                    ? 'border-destructive/50 bg-destructive/10'
                    : 'border-border bg-card'
                }
              `}
            >
              <div className="font-mono font-bold text-center">
                {state.name}
              </div>
              {isAcceptState && (
                <div className="text-xs text-accent text-center mt-1">Accept</div>
              )}
              {isRejectState && (
                <div className="text-xs text-destructive text-center mt-1">Reject</div>
              )}
            </div>
          );
        })}
      </div>

      {isHalted && (
        <div
          className={`
            p-4 rounded-lg border-2 text-center font-bold text-lg
            ${
              isAccepted
                ? 'border-accent bg-accent/20 text-accent glow-accent'
                : 'border-destructive bg-destructive/20 text-destructive glow-destructive'
            }
          `}
        >
          {isAccepted ? '✓ ACCEPTED' : '✗ REJECTED'}
        </div>
      )}
    </div>
  );
};
