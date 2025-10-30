import { useState } from 'react';
import { Dialog, DialogContent, DialogDescription, DialogHeader, DialogTitle } from '@/components/ui/dialog';
import { Input } from '@/components/ui/input';
import { Button } from '@/components/ui/button';
import { Label } from '@/components/ui/label';

interface TapeInputDialogProps {
  open: boolean;
  onOpenChange: (open: boolean) => void;
  onSubmit: (tape: string[]) => void;
  currentTape: string[];
}

export const TapeInputDialog = ({ open, onOpenChange, onSubmit, currentTape }: TapeInputDialogProps) => {
  const [tapeInput, setTapeInput] = useState(currentTape.join(''));

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const tape = tapeInput.split('').filter(c => c.trim() !== '');
    if (tape.length > 0) {
      onSubmit(tape);
      onOpenChange(false);
    }
  };

  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogContent className="sm:max-w-md">
        <DialogHeader>
          <DialogTitle>Custom Tape Input</DialogTitle>
          <DialogDescription>
            Enter the initial tape string (e.g., 1011 or 10101). Spaces will be ignored.
          </DialogDescription>
        </DialogHeader>
        <form onSubmit={handleSubmit} className="space-y-4">
          <div className="space-y-2">
            <Label htmlFor="tape">Tape String</Label>
            <Input
              id="tape"
              value={tapeInput}
              onChange={(e) => setTapeInput(e.target.value)}
              placeholder="Enter tape (e.g., 1011)"
              className="font-mono"
            />
          </div>
          <div className="flex justify-end gap-2">
            <Button type="button" variant="outline" onClick={() => onOpenChange(false)}>
              Cancel
            </Button>
            <Button type="submit" className="bg-primary hover:bg-primary/90">
              Load Tape
            </Button>
          </div>
        </form>
      </DialogContent>
    </Dialog>
  );
};
