import { useEffect, useRef } from 'react';

interface TuringTapeProps {
  tape: string[];
  headPosition: number;
  blank: string;
}

export const TuringTape = ({ tape, headPosition, blank }: TuringTapeProps) => {
  const tapeRef = useRef<HTMLDivElement>(null);
  const headRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (tapeRef.current && headRef.current) {
      const cellWidth = 64; // w-16 = 4rem = 64px
      const gap = 6; // gap-1.5 = 0.375rem ≈ 6px
      const paddingLeft = 32; // px-8 = 2rem = 32px
      const containerWidth = tapeRef.current.offsetWidth;

      // Scroll tape to center the head position
      const cellCenter = paddingLeft + headPosition * (cellWidth + gap) + cellWidth / 2;
      const scrollTarget = cellCenter - containerWidth / 2;
      tapeRef.current.scrollTo({ left: scrollTarget, behavior: 'smooth' });

      // Position the HEAD arrow directly above the head cell
      // The arrow is positioned relative to the visible viewport of the tape container
      const scrollLeft = tapeRef.current.scrollLeft;
      const arrowLeft = cellCenter - scrollLeft;
      headRef.current.style.left = `${arrowLeft}px`;
    }
  }, [headPosition]);

  // Also update arrow position on scroll
  useEffect(() => {
    const container = tapeRef.current;
    const arrow = headRef.current;
    if (!container || !arrow) return;

    const updateArrow = () => {
      const cellWidth = 64;
      const gap = 6;
      const paddingLeft = 32;
      const cellCenter = paddingLeft + headPosition * (cellWidth + gap) + cellWidth / 2;
      const scrollLeft = container.scrollLeft;
      const arrowLeft = cellCenter - scrollLeft;
      arrow.style.left = `${arrowLeft}px`;
    };

    container.addEventListener('scroll', updateArrow);
    return () => container.removeEventListener('scroll', updateArrow);
  }, [headPosition]);

  const visibleTape = [...tape];
  while (visibleTape.length < 20) {
    visibleTape.push(blank);
  }

  return (
    <div className="w-full space-y-4">
      <div className="relative">
        {/* Head indicator — positioned dynamically above the active cell */}
        <div
          ref={headRef}
          className="absolute top-0 z-10 pointer-events-none"
          style={{ transform: 'translateX(-50%)' }}
        >
          <div className="flex flex-col items-center animate-head-bounce">
            <span className="text-[10px] font-bold text-primary tracking-widest uppercase mb-0.5">Head</span>
            <div
              className="w-0 h-0"
              style={{
                borderLeft: '7px solid transparent',
                borderRight: '7px solid transparent',
                borderTop: '9px solid hsl(var(--primary))',
                filter: 'drop-shadow(0 0 4px hsl(var(--primary) / 0.4))',
              }}
            />
          </div>
        </div>

        {/* Tape — cells are uniform size, no scale transform */}
        <div
          ref={tapeRef}
          className="overflow-x-auto scrollbar-hide"
          style={{ scrollbarWidth: 'none', msOverflowStyle: 'none', paddingTop: '36px' }}
        >
          <div className="flex gap-1.5 min-w-max px-8">
            {visibleTape.map((symbol, index) => {
              const isHead = index === headPosition;
              return (
                <div
                  key={index}
                  className={`
                    w-16 h-16 flex items-center justify-center
                    rounded-xl font-mono text-xl font-bold
                    transition-colors duration-300 ease-out select-none flex-shrink-0
                    ${isHead
                      ? 'border-2 border-primary bg-primary/15 text-primary'
                      : 'border border-border bg-card text-foreground hover:border-primary/30'
                    }
                  `}
                  style={isHead ? { boxShadow: 'var(--glow-primary)' } : undefined}
                >
                  {symbol === '_' ? <span className="text-muted-foreground/50">␣</span> : symbol}
                </div>
              );
            })}
          </div>
        </div>
      </div>

      {/* Position info */}
      <div className="flex items-center justify-center gap-4 text-xs text-muted-foreground">
        <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-secondary/50 border border-border font-mono">
          Position: <span className="text-foreground font-semibold">{headPosition}</span>
        </span>
        <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-secondary/50 border border-border font-mono">
          Length: <span className="text-foreground font-semibold">{tape.length}</span>
        </span>
      </div>
    </div>
  );
};
