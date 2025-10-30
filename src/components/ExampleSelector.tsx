import { Button } from '@/components/ui/button';
import { BookOpen, Upload, Download } from 'lucide-react';
import { useRef } from 'react';

interface ExampleSelectorProps {
  onSelectExample: (example: 'unaryAdder' | 'binaryIncrement' | 'palindrome' | 'binaryCopier') => void;
  onLoadFile: (file: File) => void;
  onSaveFile: () => void;
}

export const ExampleSelector = ({ onSelectExample, onLoadFile, onSaveFile }: ExampleSelectorProps) => {
  const fileInputRef = useRef<HTMLInputElement>(null);

  const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (file) {
      onLoadFile(file);
    }
  };
  return (
    <div className="space-y-4">
      <div className="flex items-center justify-between gap-2">
        <div className="flex items-center gap-2">
          <BookOpen className="w-5 h-5 text-primary" />
          <h3 className="text-xl font-bold text-foreground">Examples & Programs</h3>
        </div>
        <div className="flex gap-2">
          <input
            type="file"
            ref={fileInputRef}
            onChange={handleFileChange}
            accept=".json"
            className="hidden"
          />
          <Button
            variant="outline"
            size="sm"
            onClick={() => fileInputRef.current?.click()}
            className="border-primary/50 hover:border-primary hover:bg-primary/10"
          >
            <Upload className="w-4 h-4 mr-2" />
            Load Program
          </Button>
          <Button
            variant="outline"
            size="sm"
            onClick={onSaveFile}
            className="border-accent/50 hover:border-accent hover:bg-accent/10"
          >
            <Download className="w-4 h-4 mr-2" />
            Save Program
          </Button>
        </div>
      </div>
      
      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        <div
          className="p-6 rounded-lg border-2 border-border bg-card hover:border-primary/50 transition-all cursor-pointer group"
          onClick={() => onSelectExample('unaryAdder')}
        >
          <h4 className="text-lg font-bold text-foreground group-hover:text-primary transition-colors mb-2">
            Unary Adder (Hello World)
          </h4>
          <p className="text-sm text-muted-foreground">
            Adds 1 to a unary number (string of 1s). Example: 111 → 1111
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

        <div
          className="p-6 rounded-lg border-2 border-border bg-card hover:border-primary/50 transition-all cursor-pointer group"
          onClick={() => onSelectExample('binaryCopier')}
        >
          <h4 className="text-lg font-bold text-foreground group-hover:text-primary transition-colors mb-2">
            Binary Copier (Advanced)
          </h4>
          <p className="text-sm text-muted-foreground">
            Copies a binary string to adjacent space. Example: 110 → 110_110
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
