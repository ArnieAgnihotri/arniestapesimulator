import { Button } from '@/components/ui/button';
import { Play, Pause, RotateCcw, SkipForward } from 'lucide-react';

interface ControlPanelProps {
  isRunning: boolean;
  isHalted: boolean;
  step: number;
  onPlay: () => void;
  onPause: () => void;
  onStep: () => void;
  onReset: () => void;
}

export const ControlPanel = ({
  isRunning,
  isHalted,
  step,
  onPlay,
  onPause,
  onStep,
  onReset,
}: ControlPanelProps) => {
  return (
    <div className="space-y-4">
      <div className="flex items-center justify-between">
        <div className="space-y-1">
          <h3 className="text-2xl font-bold text-foreground">Controls</h3>
          <p className="text-sm text-muted-foreground">Step: {step}</p>
        </div>
      </div>

      <div className="flex gap-3 flex-wrap">
        {!isRunning ? (
          <Button
            onClick={onPlay}
            disabled={isHalted}
            size="lg"
            className="bg-primary hover:bg-primary/90 text-primary-foreground glow-primary"
          >
            <Play className="w-5 h-5 mr-2" />
            Run
          </Button>
        ) : (
          <Button
            onClick={onPause}
            size="lg"
            variant="destructive"
            className="glow-destructive"
          >
            <Pause className="w-5 h-5 mr-2" />
            Pause
          </Button>
        )}

        <Button
          onClick={onStep}
          disabled={isRunning || isHalted}
          size="lg"
          variant="outline"
          className="border-primary/50 hover:border-primary hover:bg-primary/10"
        >
          <SkipForward className="w-5 h-5 mr-2" />
          Step
        </Button>

        <Button
          onClick={onReset}
          size="lg"
          variant="outline"
          className="border-accent/50 hover:border-accent hover:bg-accent/10"
        >
          <RotateCcw className="w-5 h-5 mr-2" />
          Reset
        </Button>
      </div>
    </div>
  );
};
