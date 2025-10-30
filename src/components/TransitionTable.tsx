import { State } from '@/types/turing-machine';

interface TransitionTableProps {
  states: Map<string, State>;
  currentState: string;
}

export const TransitionTable = ({ states, currentState }: TransitionTableProps) => {
  const stateArray = Array.from(states.values()).filter(s => !s.isAccept && !s.isReject);

  return (
    <div className="space-y-4">
      <h3 className="text-xl font-bold text-foreground">Transition Table</h3>
      <div className="overflow-x-auto rounded-lg border border-border">
        <table className="w-full text-sm">
          <thead>
            <tr className="bg-card border-b border-border">
              <th className="p-3 text-left font-bold">State</th>
              <th className="p-3 text-left font-bold">Read</th>
              <th className="p-3 text-left font-bold">Write</th>
              <th className="p-3 text-left font-bold">Move</th>
              <th className="p-3 text-left font-bold">Next State</th>
            </tr>
          </thead>
          <tbody>
            {stateArray.map((state) => (
              Array.from(state.transitions.entries()).map(([symbol, transition], index) => (
                <tr
                  key={`${state.name}-${symbol}`}
                  className={`
                    border-b border-border transition-colors
                    ${state.name === currentState ? 'bg-primary/10' : 'hover:bg-card/50'}
                  `}
                >
                  {index === 0 && (
                    <td
                      rowSpan={state.transitions.size}
                      className={`
                        p-3 font-mono font-bold border-r border-border
                        ${state.name === currentState ? 'text-primary' : ''}
                      `}
                    >
                      {state.name}
                    </td>
                  )}
                  <td className="p-3 font-mono">{symbol}</td>
                  <td className="p-3 font-mono">{transition.write}</td>
                  <td className="p-3 font-mono">
                    {transition.move === 'L' ? '←' : transition.move === 'R' ? '→' : '·'}
                  </td>
                  <td className="p-3 font-mono">{transition.nextState}</td>
                </tr>
              ))
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
};
