import { useEffect, useRef } from 'react';

interface TuringTapeProps {
  tape: string[];
  headPosition: number;
  blank: string;
}

export const TuringTape = ({ tape, headPosition, blank }: TuringTapeProps) => {
  const tapeRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (tapeRef.current) {
      const cellWidth = 80;
      const containerWidth = tapeRef.current.offsetWidth;
      const scrollPosition = headPosition * cellWidth - containerWidth / 2 + cellWidth / 2;
      tapeRef.current.scrollTo({ left: scrollPosition, behavior: 'smooth' });
    }
  }, [headPosition]);

  const visibleTape = [...tape];
  while (visibleTape.length < 20) {
    visibleTape.push(blank);
  }

  return (
    <div className="w-full space-y-4">
      <div className="relative">
        {/* Head indicator */}
        <div 
          className="absolute top-0 left-1/2 -translate-x-1/2 -translate-y-12 z-10"
        >
          <div className="flex flex-col items-center">
            <div className="w-0 h-0 border-l-8 border-r-8 border-t-8 border-l-transparent border-r-transparent border-t-primary animate-bounce glow-primary" />
            <span className="text-xs text-primary font-bold mt-1">HEAD</span>
          </div>
        </div>

        {/* Tape */}
        <div 
          ref={tapeRef}
          className="overflow-x-auto scrollbar-hide"
          style={{ scrollbarWidth: 'none', msOverflowStyle: 'none' }}
        >
          <div className="flex gap-2 min-w-max px-8">
            {visibleTape.map((symbol, index) => (
              <div
                key={index}
                className={`
                  w-16 h-16 flex items-center justify-center
                  border-2 rounded-lg font-mono text-xl font-bold
                  transition-all duration-300
                  ${
                    index === headPosition
                      ? 'border-primary bg-primary/20 text-primary scale-110 glow-primary'
                      : 'border-border bg-card text-foreground hover:border-primary/50'
                  }
                `}
              >
                {symbol}
              </div>
            ))}
          </div>
        </div>
      </div>

      <div className="text-center text-sm text-muted-foreground">
        Position: {headPosition} | Tape Length: {tape.length}
      </div>
    </div>
  );
};
