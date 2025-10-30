import { Button } from '@/components/ui/button';
import { BookOpen } from 'lucide-react';

interface ExampleSelectorProps {
  onSelectExample: (example: 'binaryIncrement' | 'palindrome') => void;
}

export const ExampleSelector = ({ onSelectExample }: ExampleSelectorProps) => {
  return (
    <div className="space-y-4">
      <div className="flex items-center gap-2">
        <BookOpen className="w-5 h-5 text-primary" />
        <h3 className="text-xl font-bold text-foreground">Examples</h3>
      </div>
      
      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        <div
          className="p-6 rounded-lg border-2 border-border bg-card hover:border-primary/50 transition-all cursor-pointer group"
          onClick={() => onSelectExample('binaryIncrement')}
        >
          <h4 className="text-lg font-bold text-foreground group-hover:text-primary transition-colors mb-2">
            Binary Increment
          </h4>
          <p className="text-sm text-muted-foreground">
            Increments a binary number by 1. Example: 1011 → 1100
          </p>
          <Button
            variant="outline"
            className="mt-4 border-primary/50 hover:border-primary hover:bg-primary/10"
          >
            Load Example
          </Button>
        </div>

        <div
          className="p-6 rounded-lg border-2 border-border bg-card hover:border-primary/50 transition-all cursor-pointer group"
          onClick={() => onSelectExample('palindrome')}
        >
          <h4 className="text-lg font-bold text-foreground group-hover:text-primary transition-colors mb-2">
            Palindrome Checker
          </h4>
          <p className="text-sm text-muted-foreground">
            Checks if a binary string is a palindrome. Example: 10101 → Accept
          </p>
          <Button
            variant="outline"
            className="mt-4 border-primary/50 hover:border-primary hover:bg-primary/10"
          >
            Load Example
          </Button>
        </div>
      </div>
    </div>
  );
};
