import { memo } from 'react';
import { State } from '@/types/turing-machine';
import { Network, ChevronRight } from 'lucide-react';

interface StateDiagramProps {
  states: Map<string, State>;
  currentState: string;
}

export const StateDiagram = memo(({ states, currentState }: StateDiagramProps) => {
  const stateArray = Array.from(states.values());
  
  return (
    <div className="space-y-4">
      <div className="section-header">
        <Network className="w-5 h-5 text-primary" />
        <h3 className="text-lg font-bold text-foreground tracking-tight">State Diagram</h3>
      </div>

      <div className="p-5 rounded-xl border border-border bg-card/30">
        {/* Horizontal flow layout */}
        <div className="flex flex-wrap items-center gap-2">
          {stateArray.map((state, index) => {
            const isCurrent = state.name === currentState;
            const isAccept = state.isAccept;
            const isReject = state.isReject;
            const isLast = index === stateArray.length - 1;
            
            return (
              <div key={state.name} className="flex items-center gap-2">
                <div
                  className={`
                    relative px-4 py-2.5 rounded-xl border-2 font-mono text-sm font-bold
                    transition-all duration-300 select-none
                    ${isCurrent 
                      ? 'border-primary bg-primary/15 text-primary' 
                      : isAccept
                        ? 'border-green-500/40 bg-green-500/8 text-green-500'
                        : isReject
                          ? 'border-red-500/40 bg-red-500/8 text-red-500'
                          : 'border-border bg-card text-foreground/70 hover:border-primary/30 hover:bg-primary/5'
                    }
                  `}
                  style={isCurrent ? { boxShadow: 'var(--glow-primary)' } : undefined}
                >
                  {/* Pulse ring for active state */}
                  {isCurrent && (
                    <div className="absolute inset-0 rounded-xl animate-pulse-ring pointer-events-none" />
                  )}

                  <span className="relative z-10 flex items-center gap-1.5">
                    {isCurrent && (
                      <span className="relative flex h-1.5 w-1.5">
                        <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-primary opacity-75" />
                        <span className="relative inline-flex rounded-full h-1.5 w-1.5 bg-primary" />
                      </span>
                    )}
                    {state.name}
                  </span>

                  {/* Accept/Reject badge */}
                  {(isAccept || isReject) && (
                    <span className={`
                      absolute -top-2 -right-2 px-1.5 py-0.5 rounded-full text-[9px] font-bold uppercase tracking-wider
                      ${isAccept ? 'bg-green-500 text-white' : 'bg-red-500 text-white'}
                    `}>
                      {isAccept ? 'ACC' : 'REJ'}
                    </span>
                  )}
                </div>
                
                {/* Connector arrow */}
                {!isLast && (
                  <ChevronRight className="w-4 h-4 text-muted-foreground/30 flex-shrink-0" />
                )}
              </div>
            );
          })}
        </div>

        {/* Current state info */}
        <div className="mt-5 pt-4 border-t border-border/50">
          <div className="flex items-center gap-2 text-xs text-muted-foreground">
            <span className="font-medium">Active:</span>
            <span className="font-mono font-bold text-primary bg-primary/10 px-2 py-0.5 rounded-md">{currentState}</span>
          </div>
        </div>
      </div>
    </div>
  );
});
