import { ComputationMetrics as MetricsType } from '@/types/turing-machine';
import { BarChart3, CheckCircle, XCircle, Clock, HardDrive, Flag } from 'lucide-react';

interface ComputationMetricsProps {
  metrics: MetricsType;
  finalTape: string[];
}

export const ComputationMetrics = ({ metrics, finalTape }: ComputationMetricsProps) => {
  return (
    <div className="space-y-5 animate-fade-slide-in">
      <div className="section-header">
        <BarChart3 className="w-5 h-5 text-primary" />
        <h3 className="text-lg font-bold text-foreground tracking-tight">Computation Metrics</h3>
      </div>

      {/* Result banner */}
      <div
        className={`
          p-5 rounded-xl border-2 text-center
          ${metrics.isAccepted
            ? 'border-accent bg-accent/8'
            : 'border-destructive bg-destructive/8'
          }
        `}
        style={{
          boxShadow: metrics.isAccepted ? 'var(--glow-accent)' : 'var(--glow-destructive)',
        }}
      >
        <div className="flex items-center justify-center gap-2.5 mb-1">
          {metrics.isAccepted ? (
            <CheckCircle className="w-6 h-6 text-accent" />
          ) : (
            <XCircle className="w-6 h-6 text-destructive" />
          )}
          <span className="text-sm font-medium text-muted-foreground uppercase tracking-wider">
            Computation Halted
          </span>
        </div>
        <div className={`text-2xl font-bold tracking-wider ${metrics.isAccepted ? 'text-accent' : 'text-destructive'}`}>
          {metrics.isAccepted ? 'ACCEPTED' : 'REJECTED'}
        </div>
      </div>

      {/* Metrics cards */}
      <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
        <div className="p-4 rounded-xl border border-border bg-card/50">
          <div className="flex items-center gap-2 mb-2">
            <Flag className="w-4 h-4 text-primary" />
            <span className="text-[11px] text-muted-foreground uppercase tracking-wider font-medium">Final State</span>
          </div>
          <div className="font-mono font-bold text-lg text-primary">{metrics.finalState}</div>
        </div>

        <div className="p-4 rounded-xl border border-border bg-card/50">
          <div className="flex items-center gap-2 mb-2">
            <Clock className="w-4 h-4 text-accent" />
            <span className="text-[11px] text-muted-foreground uppercase tracking-wider font-medium">Time Complexity</span>
          </div>
          <div className="font-mono font-bold text-lg text-accent">{metrics.totalSteps} <span className="text-xs text-muted-foreground font-normal">steps</span></div>
        </div>

        <div className="p-4 rounded-xl border border-border bg-card/50">
          <div className="flex items-center gap-2 mb-2">
            <HardDrive className="w-4 h-4 text-accent" />
            <span className="text-[11px] text-muted-foreground uppercase tracking-wider font-medium">Space Complexity</span>
          </div>
          <div className="font-mono font-bold text-lg text-accent">{metrics.tapeCellsUsed} <span className="text-xs text-muted-foreground font-normal">cells</span></div>
        </div>
      </div>

      {/* Final tape */}
      <div className="p-4 rounded-xl border border-border bg-card/30">
        <div className="text-[11px] text-muted-foreground uppercase tracking-wider font-medium mb-3">Final Tape Output</div>
        <div className="flex gap-1 overflow-x-auto scrollbar-hide pb-1">
          {finalTape.map((symbol, index) => (
            <div
              key={index}
              className="flex-shrink-0 w-8 h-8 flex items-center justify-center border border-border rounded-lg text-xs font-mono font-semibold bg-secondary/30 text-foreground"
            >
              {symbol === '_' ? <span className="text-muted-foreground/50">␣</span> : symbol}
            </div>
          ))}
        </div>
      </div>

      <div className="text-[10px] text-muted-foreground/50 text-center">
        These metrics relate to algorithm analysis and Big O notation
      </div>
    </div>
  );
};
