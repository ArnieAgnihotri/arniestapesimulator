import { memo } from 'react';
import { ExecutionLogEntry } from '@/types/turing-machine';
import { ScrollArea } from '@/components/ui/scroll-area';
import { Activity, Terminal } from 'lucide-react';

const MAX_VISIBLE_LOG_ENTRIES = 150;

interface ExecutionLogProps {
  log: ExecutionLogEntry[];
  currentEntry?: ExecutionLogEntry;
}

export const ExecutionLog = memo(({ log, currentEntry }: ExecutionLogProps) => {
  const visibleEntryCount = Math.min(log.length, MAX_VISIBLE_LOG_ENTRIES);
  const hiddenEntryCount = log.length - visibleEntryCount;

  return (
    <div className="space-y-4">
      <div className="section-header">
        <Activity className="w-5 h-5 text-primary" />
        <h3 className="text-lg font-bold text-foreground tracking-tight">Live Execution Log</h3>
      </div>

      {/* Current state card */}
      {currentEntry && (
        <div className="p-4 rounded-xl border border-primary/30 bg-primary/5 space-y-2.5 animate-fade-slide-in">
          <div className="grid grid-cols-2 gap-2 text-sm">
            <div>
              <span className="text-[11px] text-muted-foreground uppercase tracking-wider">State</span>
              <div className="font-mono font-bold text-primary text-base">{currentEntry.currentState}</div>
            </div>
            <div>
              <span className="text-[11px] text-muted-foreground uppercase tracking-wider">Head</span>
              <div className="font-mono font-bold text-foreground text-base">{currentEntry.headPosition}</div>
            </div>
            <div>
              <span className="text-[11px] text-muted-foreground uppercase tracking-wider">Read</span>
              <div className="font-mono font-bold text-accent text-base">'{currentEntry.symbolRead}'</div>
            </div>
            <div>
              <span className="text-[11px] text-muted-foreground uppercase tracking-wider">Rule</span>
              <div className="font-mono text-[11px] text-foreground/70 truncate">{currentEntry.ruleFired}</div>
            </div>
          </div>
          <div className="border-t border-primary/20 pt-2">
            <span className="text-[10px] text-muted-foreground uppercase tracking-wider">Action</span>
            <div className="font-mono text-xs text-foreground/80">{currentEntry.actionTaken}</div>
          </div>
        </div>
      )}

      {/* Step history — terminal style */}
      <div className="rounded-xl border border-border overflow-hidden">
        <div className="flex items-center gap-2 px-3 py-2 bg-secondary/50 border-b border-border">
          <Terminal className="w-3.5 h-3.5 text-muted-foreground" />
          <span className="text-[11px] font-mono text-muted-foreground">execution_history</span>
          <span className="ml-auto text-[10px] font-mono text-muted-foreground/50">{log.length} steps</span>
          {hiddenEntryCount > 0 && (
            <span className="text-[10px] font-mono text-muted-foreground/50">
              {hiddenEntryCount} earlier hidden
            </span>
          )}
        </div>
        <ScrollArea className="h-[260px]">
          <div className="p-3 space-y-1.5">
            {log.length === 0 ? (
              <p className="text-xs text-muted-foreground text-center py-10 font-mono">
                Awaiting execution...
              </p>
            ) : (
              Array.from({ length: visibleEntryCount }, (_, index) => {
                const entry = log[log.length - 1 - index];
                return (
                  <div
                    key={entry.step}
                    className={`
                      px-3 py-2 rounded-lg text-xs font-mono transition-all duration-200
                      ${index === 0
                        ? 'bg-primary/5 border border-primary/20 text-foreground'
                        : 'bg-transparent hover:bg-secondary/30 text-muted-foreground'
                      }
                    `}
                  >
                    <span className={`font-bold mr-2 ${index === 0 ? 'text-primary' : 'text-muted-foreground/60'}`}>
                      [{String(entry.step).padStart(3, '0')}]
                    </span>
                    <span>{entry.actionTaken}</span>
                  </div>
                );
              })
            )}
          </div>
        </ScrollArea>
      </div>
    </div>
  );
});
