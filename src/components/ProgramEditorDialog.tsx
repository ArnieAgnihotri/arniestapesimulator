import { useState, useRef, useEffect } from 'react';
import { Dialog, DialogContent, DialogTitle, DialogHeader } from '@/components/ui/dialog';
import { Button } from '@/components/ui/button';
import { Code, ChevronDown, ChevronRight, Play, Upload } from 'lucide-react';

interface ProgramEditorDialogProps {
  open: boolean;
  onOpenChange: (open: boolean) => void;
  initialCode: string;
  onLoadCode: (code: string) => void;
  onLoadLocal: (file: File) => void;
}

export const ProgramEditorDialog = ({ open, onOpenChange, initialCode, onLoadCode, onLoadLocal }: ProgramEditorDialogProps) => {
  const [code, setCode] = useState(initialCode);
  const [showSyntax, setShowSyntax] = useState(false);
  const textareaRef = useRef<HTMLTextAreaElement>(null);
  const linesRef = useRef<HTMLDivElement>(null);
  const fileInputRef = useRef<HTMLInputElement>(null);

  useEffect(() => {
    setCode(initialCode);
  }, [initialCode, open]);

  const handleScroll = () => {
    if (textareaRef.current && linesRef.current) {
      linesRef.current.scrollTop = textareaRef.current.scrollTop;
    }
  };

  const handleSubmit = () => {
    if (code.trim()) {
      onLoadCode(code);
      onOpenChange(false);
    }
  };

  const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (file) {
      onLoadLocal(file);
      // We don't close here, we wait for the file to be parsed and code set,
      // but actually onLoadLocal might set initialCode and open editor,
      // or we can handle file loading in Index.tsx.
    }
  };

  const lineCount = Math.max(12, code.split('\n').length);
  const lines = Array.from({ length: lineCount }, (_, i) => i + 1);

  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogContent className="sm:max-w-4xl p-0 border-border bg-[#130b1c] overflow-hidden rounded-xl shadow-2xl">
        
        {/* Header */}
        <DialogHeader className="px-5 py-4 border-b border-white/5 flex flex-row items-center justify-between">
          <DialogTitle className="text-white font-bold tracking-tight flex items-center gap-2 m-0">
            <span className="text-pink-500 font-mono text-xl mr-1">&lt;/&gt;</span>
            Program Editor
          </DialogTitle>
          <button 
            onClick={() => onOpenChange(false)}
            className="text-xs font-medium text-white/50 hover:text-white transition-colors"
          >
            Collapse
          </button>
        </DialogHeader>

        <div className="p-5 space-y-4">
          {/* Editor Area */}
          <div className="relative flex rounded-xl border border-white/10 bg-[#0d0714] overflow-hidden h-[400px]">
            {/* Line Numbers */}
            <div 
              ref={linesRef}
              className="w-12 flex-shrink-0 bg-[#0d0714] border-r border-white/5 pt-4 pb-4 overflow-hidden text-right pr-3 select-none"
            >
              {lines.map(line => (
                <div key={line} className="text-xs font-mono text-white/30 leading-6 h-6">
                  {line}
                </div>
              ))}
            </div>
            
            {/* Textarea */}
            <textarea
              ref={textareaRef}
              value={code}
              onChange={(e) => setCode(e.target.value)}
              onScroll={handleScroll}
              spellCheck={false}
              className="flex-1 bg-transparent text-white/90 font-mono text-xs leading-6 p-4 resize-none focus:outline-none focus:ring-0 whitespace-pre"
              style={{ tabSize: 4 }}
            />
          </div>

          {/* Syntax Guide */}
          <div className="rounded-xl border border-white/10 bg-[#0d0714] overflow-hidden">
            <button 
              onClick={() => setShowSyntax(!showSyntax)}
              className="w-full flex items-center gap-2 px-4 py-3 text-xs font-bold text-white/80 hover:bg-white/5 transition-colors"
            >
              {showSyntax ? <ChevronDown className="w-3.5 h-3.5" /> : <ChevronRight className="w-3.5 h-3.5" />}
              Syntax Guide
            </button>
            
            {showSyntax && (
              <div className="px-4 pb-4 space-y-2 text-xs text-white/50">
                <div className="flex items-center gap-2">
                  <span className="px-1.5 py-0.5 rounded bg-white/10 font-mono text-white/80">initial: state</span>
                  <span>— Initial state</span>
                </div>
                <div className="flex items-center gap-2">
                  <span className="px-1.5 py-0.5 rounded bg-white/10 font-mono text-white/80">blank: _</span>
                  <span>— Blank symbol</span>
                </div>
                <div className="flex items-center gap-2">
                  <span className="px-1.5 py-0.5 rounded bg-white/10 font-mono text-white/80">tape: 111</span>
                  <span>— Initial tape</span>
                </div>
                <div className="flex items-center gap-2">
                  <span className="px-1.5 py-0.5 rounded bg-white/10 font-mono text-white/80">state, read {'->'} write, L|R|N, next</span>
                  <span>— Transition</span>
                </div>
                <div className="flex items-center gap-2">
                  <span className="px-1.5 py-0.5 rounded bg-white/10 font-mono text-white/80">state: accept</span>
                  <span>— Accept state</span>
                </div>
              </div>
            )}
          </div>
        </div>

        {/* Footer Buttons */}
        <div className="flex flex-col sm:flex-row gap-0 sm:gap-0 bg-[#0d0714] border-t border-white/5">
          <input
            type="file"
            ref={fileInputRef}
            onChange={handleFileChange}
            accept=".txt,.tm,.json"
            className="hidden"
          />
          <button
            onClick={() => fileInputRef.current?.click()}
            className="flex-1 px-4 py-4 flex items-center justify-center gap-2 text-sm font-bold text-white/60 hover:text-white hover:bg-white/5 transition-colors"
          >
            <Upload className="w-4 h-4" />
            Load Local File
          </button>
          <button
            onClick={handleSubmit}
            disabled={!code.trim()}
            className="flex-[2] px-4 py-4 flex items-center justify-center gap-2 text-sm font-bold bg-[#ff6bca] hover:bg-[#ff51c0] text-black transition-colors disabled:opacity-50 disabled:cursor-not-allowed"
          >
            <Play className="w-4 h-4 fill-black" />
            Compile & Load Program
          </button>
        </div>

      </DialogContent>
    </Dialog>
  );
};
