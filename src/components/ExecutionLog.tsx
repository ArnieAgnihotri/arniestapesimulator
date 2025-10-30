import { ExecutionLogEntry } from '@/types/turing-machine';
import { ScrollArea } from '@/components/ui/scroll-area';
import { Activity } from 'lucide-react';

interface ExecutionLogProps {
  log: ExecutionLogEntry[];
  currentEntry?: ExecutionLogEntry;
}

export const ExecutionLog = ({ log, currentEntry }: ExecutionLogProps) => {
  return (
    <div className="space-y-4">
      <div className="flex items-center gap-2">
        <Activity className="w-5 h-5 text-primary" />
        <h3 className="text-xl font-bold text-foreground">Live Execution Log</h3>
      </div>

      {currentEntry && (
        <div className="p-4 rounded-lg border-2 border-primary bg-primary/10 space-y-2">
          <div className="text-sm">
            <span className="text-muted-foreground">Current State:</span>
            <span className="ml-2 font-mono font-bold text-primary">{currentEntry.currentState}</span>
          </div>
          <div className="text-sm">
            <span className="text-muted-foreground">Head Index:</span>
            <span className="ml-2 font-mono font-bold">{currentEntry.headPosition}</span>
          </div>
          <div className="text-sm">
            <span className="text-muted-foreground">Symbol Read:</span>
            <span className="ml-2 font-mono font-bold text-accent">'{currentEntry.symbolRead}'</span>
          </div>
          <div className="text-sm">
            <span className="text-muted-foreground">Rule Fired:</span>
            <span className="ml-2 font-mono text-xs">{currentEntry.ruleFired}</span>
          </div>
          <div className="text-sm">
            <span className="text-muted-foreground">Action Taken:</span>
            <span className="ml-2 font-mono text-xs">{currentEntry.actionTaken}</span>
          </div>
        </div>
      )}

      <ScrollArea className="h-[300px] rounded-lg border border-border">
        <div className="p-4 space-y-2">
          {log.length === 0 ? (
            <p className="text-sm text-muted-foreground text-center py-8">
              No execution history yet. Press Run or Step to begin.
            </p>
          ) : (
            log.slice().reverse().map((entry, index) => (
              <div
                key={entry.step}
                className={`p-3 rounded border text-xs font-mono ${
                  index === 0
                    ? 'border-primary/50 bg-primary/5'
                    : 'border-border bg-card/50'
                }`}
              >
                <div className="font-bold text-primary mb-1">Step {entry.step}</div>
                <div>{entry.actionTaken}</div>
              </div>
            ))
          )}
        </div>
      </ScrollArea>
    </div>
  );
};
