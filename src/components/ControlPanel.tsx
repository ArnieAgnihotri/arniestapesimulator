import { memo } from 'react';
import { Button } from '@/components/ui/button';
import { Play, Pause, RotateCcw, SkipForward, Gauge, Keyboard, Edit } from 'lucide-react';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';

export type ExecutionSpeed = 'slow' | 'medium' | 'fast' | 'instant';

interface ControlPanelProps {
  isRunning: boolean;
  isHalted: boolean;
  step: number;
  speed: ExecutionSpeed;
  onPlay: () => void;
  onPause: () => void;
  onStep: () => void;
  onReset: () => void;
  onSpeedChange: (speed: ExecutionSpeed) => void;
  onCustomInput: () => void;
}

export const ControlPanel = memo(({
  isRunning,
  isHalted,
  step,
  speed,
  onPlay,
  onPause,
  onStep,
  onReset,
  onSpeedChange,
  onCustomInput,
}: ControlPanelProps) => {
  const speedLabels = {
    slow: '🐢 Slow (500ms)',
    medium: '🚶 Medium (200ms)',
    fast: '🏃 Fast (50ms)',
    instant: '⚡ Instant',
  };

  return (
    <div className="space-y-5">
      {/* Top row: title + step counter + speed selector */}
      <div className="flex items-center justify-between flex-wrap gap-4">
        <div className="flex items-center gap-3">
          <h3 className="section-header text-lg font-bold text-foreground tracking-tight">Controls</h3>
          <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-secondary/50 border border-border text-xs font-mono text-muted-foreground">
            Step: <span className="text-foreground font-semibold">{step}</span>
          </span>
        </div>
        
        <div className="flex items-center gap-2">
          <Gauge className="w-4 h-4 text-primary" />
          <Select value={speed} onValueChange={(value) => onSpeedChange(value as ExecutionSpeed)}>
            <SelectTrigger className="w-[180px] bg-secondary/30 border-border hover:bg-secondary/50 transition-colors">
              <SelectValue />
            </SelectTrigger>
            <SelectContent>
              <SelectItem value="slow">{speedLabels.slow}</SelectItem>
              <SelectItem value="medium">{speedLabels.medium}</SelectItem>
              <SelectItem value="fast">{speedLabels.fast}</SelectItem>
              <SelectItem value="instant">{speedLabels.instant}</SelectItem>
            </SelectContent>
          </Select>
        </div>
      </div>

      {/* Button group */}
      <div className="flex gap-2.5 flex-wrap">
        {!isRunning ? (
          <Button
            onClick={onPlay}
            disabled={isHalted}
            size="lg"
            className="bg-primary hover:bg-primary/90 text-primary-foreground transition-all duration-200 hover:scale-[1.02] active:scale-[0.98] disabled:opacity-40"
            style={!isHalted ? { boxShadow: 'var(--glow-primary)' } : undefined}
          >
            <Play className="w-4 h-4 mr-2" />
            Run
          </Button>
        ) : (
          <Button
            onClick={onPause}
            size="lg"
            variant="destructive"
            className="transition-all duration-200 hover:scale-[1.02] active:scale-[0.98]"
            style={{ boxShadow: 'var(--glow-destructive)' }}
          >
            <Pause className="w-4 h-4 mr-2" />
            Pause
          </Button>
        )}

        <Button
          onClick={onStep}
          disabled={isRunning || isHalted}
          size="lg"
          variant="outline"
          className="border-border hover:border-primary hover:bg-primary/5 transition-all duration-200 hover:scale-[1.02] active:scale-[0.98] disabled:opacity-40"
        >
          <SkipForward className="w-4 h-4 mr-2" />
          Step
        </Button>

        <Button
          onClick={onReset}
          size="lg"
          variant="outline"
          className="border-border hover:border-accent hover:bg-accent/5 transition-all duration-200 hover:scale-[1.02] active:scale-[0.98]"
        >
          <RotateCcw className="w-4 h-4 mr-2" />
          Reset
        </Button>

        <Button
          onClick={onCustomInput}
          size="lg"
          variant="outline"
          className="border-border hover:border-primary/60 hover:bg-primary/5 transition-all duration-200 hover:scale-[1.02] active:scale-[0.98]"
        >
          <Edit className="w-4 h-4 mr-2" />
          Custom Input
        </Button>
      </div>

      {/* Keyboard hints */}
      <div className="flex items-center gap-2 text-[11px] text-muted-foreground/60 border-t border-border/50 pt-3 mt-1">
        <Keyboard className="w-3 h-3" />
        <span className="flex items-center gap-2 flex-wrap">
          <kbd className="px-1.5 py-0.5 rounded bg-secondary/50 border border-border text-[10px] font-mono">Enter</kbd> Step
          <span className="text-muted-foreground/30">·</span>
          <kbd className="px-1.5 py-0.5 rounded bg-secondary/50 border border-border text-[10px] font-mono">Space</kbd> Run/Pause
          <span className="text-muted-foreground/30">·</span>
          <kbd className="px-1.5 py-0.5 rounded bg-secondary/50 border border-border text-[10px] font-mono">R</kbd> Reset
        </span>
      </div>
    </div>
  );
});
