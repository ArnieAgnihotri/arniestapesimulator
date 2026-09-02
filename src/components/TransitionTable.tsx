import { State } from '@/types/turing-machine';
import { TableProperties } from 'lucide-react';

interface TransitionTableProps {
  states: Map<string, State>;
  currentState: string;
}

export const TransitionTable = ({ states, currentState }: TransitionTableProps) => {
  // Filter to only non-terminal states (states with transitions)
  const stateArray = Array.from(states.values()).filter(s => !s.isAccept && !s.isReject);

  // Collect all unique input symbols across every state's transitions
  const symbolSet = new Set<string>();
  stateArray.forEach(state => {
    state.transitions.forEach((_, symbol) => {
      symbolSet.add(symbol);
    });
  });
  const symbols = Array.from(symbolSet).sort((a, b) => {
    // Sort: digits first, then letters, then special chars like '_'
    if (a === '_') return 1;
    if (b === '_') return -1;
    return a.localeCompare(b);
  });

  return (
    <div className="space-y-4">
      <div className="section-header">
        <TableProperties className="w-5 h-5 text-primary" />
        <h3 className="text-lg font-bold text-foreground tracking-tight">
          Transition Function <span className="font-mono text-primary text-sm">δ(q, σ)</span>
        </h3>
      </div>

      {stateArray.length === 0 ? (
        <div className="text-sm text-muted-foreground text-center py-8">
          No transition rules defined.
        </div>
      ) : (
        <div className="relative overflow-x-auto rounded-xl border border-border">
          <table className="w-full text-sm border-collapse">
            {/* Column Headers — Input Symbols */}
            <thead>
              <tr className="bg-secondary/50">
                <th className="sticky left-0 z-10 bg-secondary/80 backdrop-blur-sm p-3 text-left font-bold text-foreground border-b border-r border-border min-w-[100px]">
                  <span className="font-mono text-xs text-muted-foreground">State ↓ &nbsp;/&nbsp; Input →</span>
                </th>
                {symbols.map(symbol => (
                  <th
                    key={symbol}
                    className={`
                      p-3 text-center font-mono font-bold border-b border-border min-w-[140px]
                      transition-colors duration-300
                      ${symbol === '_' ? 'text-muted-foreground' : 'text-foreground'}
                    `}
                  >
                    <div className="inline-flex items-center justify-center w-8 h-8 rounded-lg bg-card border border-border text-sm">
                      {symbol === '_' ? '␣' : symbol}
                    </div>
                  </th>
                ))}
              </tr>
            </thead>

            {/* Rows — States */}
            <tbody>
              {stateArray.map((state, rowIdx) => {
                const isActive = state.name === currentState;

                return (
                  <tr
                    key={state.name}
                    className={`
                      transition-all duration-300 border-b border-border last:border-b-0
                      ${isActive
                        ? 'bg-primary/10'
                        : rowIdx % 2 === 0
                          ? 'bg-transparent'
                          : 'bg-secondary/20'
                      }
                      hover:bg-primary/5
                    `}
                  >
                    {/* State name cell (sticky left) */}
                    <td
                      className={`
                        sticky left-0 z-10 p-3 font-mono font-bold border-r border-border
                        backdrop-blur-sm transition-all duration-300
                        ${isActive
                          ? 'bg-primary/15 text-primary border-l-[3px] border-l-primary'
                          : 'bg-card/80 text-foreground'
                        }
                      `}
                    >
                      <div className="flex items-center gap-2">
                        {isActive && (
                          <span className="relative flex h-2 w-2">
                            <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-primary opacity-75" />
                            <span className="relative inline-flex rounded-full h-2 w-2 bg-primary" />
                          </span>
                        )}
                        <span>{state.name}</span>
                      </div>
                    </td>

                    {/* Transition cells for each input symbol */}
                    {symbols.map(symbol => {
                      const transition = state.transitions.get(symbol);

                      if (!transition) {
                        return (
                          <td
                            key={symbol}
                            className="p-3 text-center text-muted-foreground/40 font-mono text-xs border-border"
                          >
                            —
                          </td>
                        );
                      }

                      const moveArrow = transition.move === 'L' ? '←' : transition.move === 'R' ? '→' : '·';

                      return (
                        <td
                          key={symbol}
                          className={`
                            p-3 text-center font-mono text-xs border-border
                            transition-all duration-300
                            ${isActive ? 'text-foreground' : 'text-muted-foreground'}
                          `}
                        >
                          <div className={`
                            inline-flex flex-col items-center gap-0.5 px-3 py-1.5 rounded-lg
                            transition-all duration-300
                            ${isActive
                              ? 'bg-primary/10 border border-primary/30'
                              : 'bg-secondary/30 border border-transparent hover:border-border hover:bg-secondary/50'
                            }
                          `}>
                            <span className={`font-semibold text-[13px] ${isActive ? 'text-primary' : 'text-foreground'}`}>
                              {transition.nextState}
                            </span>
                            <span className="text-[11px] text-muted-foreground">
                              {transition.write === '_' ? '␣' : transition.write}{' '}
                              <span className={`${isActive ? 'text-primary' : 'text-muted-foreground'}`}>{moveArrow}</span>
                            </span>
                          </div>
                        </td>
                      );
                    })}
                  </tr>
                );
              })}
            </tbody>
          </table>
        </div>
      )}

      {/* Legend */}
      <div className="flex flex-wrap items-center gap-4 text-[11px] text-muted-foreground pt-1">
        <span>Each cell: <span className="font-mono text-foreground/70">nextState</span> / <span className="font-mono text-foreground/70">write, direction</span></span>
        <span className="text-muted-foreground/40">|</span>
        <span><span className="font-mono">←</span> Left &nbsp; <span className="font-mono">→</span> Right &nbsp; <span className="font-mono">·</span> Stay</span>
        <span className="text-muted-foreground/40">|</span>
        <span><span className="font-mono">␣</span> = Blank</span>
      </div>
    </div>
  );
};
