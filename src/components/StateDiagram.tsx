import { State } from '@/types/turing-machine';
import { Network } from 'lucide-react';

interface StateDiagramProps {
  states: Map<string, State>;
  currentState: string;
}

export const StateDiagram = ({ states, currentState }: StateDiagramProps) => {
  const stateArray = Array.from(states.values());
  
  return (
    <div className="space-y-4">
      <div className="flex items-center gap-2">
        <Network className="w-5 h-5 text-primary" />
        <h3 className="text-xl font-bold text-foreground">State Diagram</h3>
      </div>

      <div className="p-6 rounded-lg border border-border bg-card/50 font-mono text-sm">
        <div className="space-y-3">
          {stateArray.map((state, index) => {
            const isCurrent = state.name === currentState;
            const isAccept = state.isAccept;
            const isReject = state.isReject;
            
            return (
              <div key={state.name} className="flex items-center gap-2">
                {isCurrent && (
                  <span className="text-primary font-bold animate-pulse">→</span>
                )}
                <div
                  className={`
                    px-4 py-2 rounded-lg border-2 transition-all
                    ${isCurrent 
                      ? 'border-primary bg-primary/20 text-primary scale-105 glow-primary' 
                      : isAccept
                        ? 'border-green-500/50 bg-green-500/10'
                        : isReject
                          ? 'border-red-500/50 bg-red-500/10'
                          : 'border-border bg-card'
                    }
                  `}
                >
                  <span className="font-bold">{state.name}</span>
                  {isAccept && <span className="ml-2 text-green-500 text-xs">(ACCEPT)</span>}
                  {isReject && <span className="ml-2 text-red-500 text-xs">(REJECT)</span>}
                </div>
                
                {!isAccept && !isReject && index < stateArray.length - 1 && (
                  <span className="text-muted-foreground">→</span>
                )}
              </div>
            );
          })}
        </div>

        <div className="mt-6 pt-4 border-t border-border">
          <div className="text-xs text-muted-foreground">
            <span className="font-bold">Current State:</span>
            <span className="ml-2 text-primary">{currentState}</span>
          </div>
        </div>
      </div>
    </div>
  );
};
