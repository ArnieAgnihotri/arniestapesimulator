import { ComputationMetrics as MetricsType } from '@/types/turing-machine';
import { BarChart3, CheckCircle, XCircle } from 'lucide-react';

interface ComputationMetricsProps {
  metrics: MetricsType;
  finalTape: string[];
}

export const ComputationMetrics = ({ metrics, finalTape }: ComputationMetricsProps) => {
  return (
    <div className="space-y-4">
      <div className="flex items-center gap-2">
        <BarChart3 className="w-5 h-5 text-primary" />
        <h3 className="text-xl font-bold text-foreground">Computation Metrics</h3>
      </div>

      <div className="p-6 rounded-lg border-2 border-primary bg-primary/10 space-y-4">
        <div className="text-center pb-4 border-b border-primary/30">
          <div className="flex items-center justify-center gap-2 mb-2">
            {metrics.isAccepted ? (
              <CheckCircle className="w-6 h-6 text-green-500" />
            ) : (
              <XCircle className="w-6 h-6 text-red-500" />
            )}
            <span className="text-lg font-bold">
              COMPUTATION HALTED
            </span>
          </div>
          <div className={`text-2xl font-bold ${metrics.isAccepted ? 'text-green-500' : 'text-red-500'}`}>
            {metrics.isAccepted ? 'ACCEPTED' : 'REJECTED'}
          </div>
        </div>

        <div className="space-y-3 font-mono text-sm">
          <div className="flex justify-between items-center p-3 rounded bg-card/50">
            <span className="text-muted-foreground">Final State:</span>
            <span className="font-bold text-primary">{metrics.finalState}</span>
          </div>

          <div className="flex justify-between items-center p-3 rounded bg-card/50">
            <span className="text-muted-foreground">Total Steps (Time):</span>
            <span className="font-bold text-accent">{metrics.totalSteps}</span>
          </div>

          <div className="flex justify-between items-center p-3 rounded bg-card/50">
            <span className="text-muted-foreground">Tape Cells Used (Space):</span>
            <span className="font-bold text-accent">{metrics.tapeCellsUsed}</span>
          </div>

          <div className="p-3 rounded bg-card/50">
            <div className="text-muted-foreground mb-2">Final Tape:</div>
            <div className="flex gap-1 overflow-x-auto scrollbar-hide">
              {finalTape.map((symbol, index) => (
                <div
                  key={index}
                  className="w-8 h-8 flex items-center justify-center border border-border rounded text-xs"
                >
                  {symbol}
                </div>
              ))}
            </div>
          </div>
        </div>

        <div className="pt-4 border-t border-primary/30 text-xs text-muted-foreground text-center">
          These metrics connect to algorithm analysis and Big O notation
        </div>
      </div>
    </div>
  );
};
