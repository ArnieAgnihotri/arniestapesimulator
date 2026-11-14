import { Button } from '@/components/ui/button';
import { BookOpen, Download, Plus, ArrowUpDown, Binary, Copy, Code } from 'lucide-react';
import { memo } from 'react';

interface ExampleSelectorProps {
  onSelectExample: (example: 'unaryAdder' | 'binaryIncrement' | 'palindrome' | 'binaryCopier') => void;
  onOpenEditor: () => void;
  onSaveFile: () => void;
}

const examples = [
  {
    key: 'unaryAdder' as const,
    title: 'Unary Adder',
    subtitle: 'Hello World',
    description: 'Adds 1 to a unary number (string of 1s). Example: 111 → 1111',
    icon: Plus,
  },
  {
    key: 'binaryIncrement' as const,
    title: 'Binary Increment',
    subtitle: 'Arithmetic',
    description: 'Increments a binary number by 1. Example: 1011 → 1100',
    icon: ArrowUpDown,
  },
  {
    key: 'palindrome' as const,
    title: 'Palindrome Checker',
    subtitle: 'Recognition',
    description: 'Checks if a binary string is a palindrome. Example: 10101 → Accept',
    icon: Binary,
  },
  {
    key: 'binaryCopier' as const,
    title: 'Binary Copier',
    subtitle: 'Advanced',
    description: 'Copies a binary string to adjacent space. Example: 110 → 110_110',
    icon: Copy,
  },
];

export const ExampleSelector = memo(({ onSelectExample, onOpenEditor, onSaveFile }: ExampleSelectorProps) => {
  return (
    <div className="space-y-5">
      {/* Header row */}
      <div className="flex items-center justify-between gap-2 flex-wrap">
        <div className="section-header">
          <BookOpen className="w-5 h-5 text-primary" />
          <h3 className="text-lg font-bold text-foreground tracking-tight">Examples & Programs</h3>
        </div>
        <div className="flex gap-2">
          <Button
            variant="outline"
            size="sm"
            onClick={onOpenEditor}
            className="border-border hover:border-primary hover:bg-primary/5 transition-all duration-200 text-xs"
          >
            <Code className="w-3.5 h-3.5 mr-1.5" />
            Editor
          </Button>
          <Button
            variant="outline"
            size="sm"
            onClick={onSaveFile}
            className="border-border hover:border-accent hover:bg-accent/5 transition-all duration-200 text-xs"
          >
            <Download className="w-3.5 h-3.5 mr-1.5" />
            Save
          </Button>
        </div>
      </div>
      
      {/* Example cards grid */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3">
        {examples.map(({ key, title, subtitle, description, icon: Icon }) => (
          <button
            key={key}
            className="group relative p-4 rounded-xl border border-border bg-card/50 hover:bg-primary/5 hover:border-primary/40 transition-all duration-300 text-left card-hover-lift cursor-pointer"
            onClick={() => onSelectExample(key)}
          >
            <div className="flex items-start gap-3">
              <div className="flex-shrink-0 w-9 h-9 rounded-lg bg-primary/10 border border-primary/20 flex items-center justify-center group-hover:bg-primary/20 transition-colors duration-300">
                <Icon className="w-4 h-4 text-primary" />
              </div>
              <div className="min-w-0">
                <h4 className="text-sm font-semibold text-foreground group-hover:text-primary transition-colors duration-200 truncate">
                  {title}
                </h4>
                <span className="text-[10px] font-medium text-muted-foreground/60 uppercase tracking-wider">
                  {subtitle}
                </span>
              </div>
            </div>
            <p className="text-[11px] text-muted-foreground mt-2.5 leading-relaxed line-clamp-2">
              {description}
            </p>
          </button>
        ))}
      </div>
    </div>
  );
});
