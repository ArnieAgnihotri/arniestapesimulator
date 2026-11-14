import { useState, useEffect, useRef, useCallback } from 'react';
import { TuringMachine, EXAMPLES } from '@/lib/turing-machine';
import { State, Transition, TuringMachineConfig } from '@/types/turing-machine';
import { TuringTape } from '@/components/TuringTape';
import { StateDisplay } from '@/components/StateDisplay';
import { ControlPanel, ExecutionSpeed } from '@/components/ControlPanel';
import { TransitionTable } from '@/components/TransitionTable';
import { ExampleSelector } from '@/components/ExampleSelector';
import { ExecutionLog } from '@/components/ExecutionLog';
import { StateDiagram } from '@/components/StateDiagram';
import { ComputationMetrics } from '@/components/ComputationMetrics';
import { TapeInputDialog } from '@/components/TapeInputDialog';
import { ProgramEditorDialog } from '@/components/ProgramEditorDialog';
import { configToCode, parseCodeToConfig } from '@/lib/tm-parser';
import { toast } from 'sonner';
import { Cpu, Sun, Moon, Linkedin } from 'lucide-react';

const Index = () => {
  const [config, setConfig] = useState<TuringMachineConfig>(EXAMPLES.unaryAdder());
  const [machine, setMachine] = useState<TuringMachine>(
    new TuringMachine(config, config.tape)
  );
  const [machineState, setMachineState] = useState(machine.getState());
  const [speed, setSpeed] = useState<ExecutionSpeed>('medium');
  const [showTapeInput, setShowTapeInput] = useState(false);
  const [showProgramEditor, setShowProgramEditor] = useState(false);
  const [editorInitialCode, setEditorInitialCode] = useState('');
  const [isDark, setIsDark] = useState(true);
  const intervalRef = useRef<number | null>(null);
  const animationFrameRef = useRef<number | null>(null);

  const clearExecutionSchedules = useCallback(() => {
    if (intervalRef.current !== null) {
      clearInterval(intervalRef.current);
      intervalRef.current = null;
    }
    if (animationFrameRef.current !== null) {
      cancelAnimationFrame(animationFrameRef.current);
      animationFrameRef.current = null;
    }
  }, []);

  // Theme toggle
  const toggleTheme = useCallback(() => {
    const html = document.documentElement;
    html.classList.add('theme-transition');
    setIsDark(prev => {
      const next = !prev;
      if (next) {
        html.classList.add('dark');
      } else {
        html.classList.remove('dark');
      }
      return next;
    });
    setTimeout(() => html.classList.remove('theme-transition'), 400);
  }, []);

  useEffect(() => {
    return clearExecutionSchedules;
  }, [clearExecutionSchedules]);

  const getSpeedDelay = useCallback((speed: ExecutionSpeed): number => {
    switch (speed) {
      case 'slow': return 500;
      case 'medium': return 200;
      case 'fast': return 50;
      case 'instant': return 0;
    }
  }, []);

  const handlePlay = useCallback(() => {
    if (machineState.isHalted) {
      toast.error('Machine has halted. Reset to continue.');
      return;
    }

    machine.setRunning(true);
    setMachineState({ ...machine.getState(), isRunning: true });

    const delay = getSpeedDelay(speed);

    if (delay === 0) {
      const runBatch = () => {
        animationFrameRef.current = null;
        let canContinue = true;

        for (let steps = 0; steps < 500; steps++) {
          canContinue = machine.step();
          if (!canContinue) break;
        }

        const newState = machine.getState();
        if (!canContinue || newState.isHalted) {
          machine.setRunning(false);
          const finalState = machine.getState();
          setMachineState(finalState);

          if (finalState.isHalted) {
            toast.success(
              finalState.isAccepted
                ? '✓ Machine accepted the input!'
                : '✗ Machine rejected the input.'
            );
          }
          return;
        }

        setMachineState(newState);
        animationFrameRef.current = requestAnimationFrame(runBatch);
      };

      animationFrameRef.current = requestAnimationFrame(runBatch);
    } else {
      intervalRef.current = window.setInterval(() => {
        const canContinue = machine.step();
        const newState = machine.getState();
        setMachineState(newState);

        if (!canContinue || newState.isHalted) {
          if (intervalRef.current !== null) {
            clearInterval(intervalRef.current);
            intervalRef.current = null;
          }
          machine.setRunning(false);
          
          if (newState.isHalted) {
            toast.success(
              newState.isAccepted
                ? '✓ Machine accepted the input!'
                : '✗ Machine rejected the input.'
            );
          }
        }
      }, delay);
    }
  }, [getSpeedDelay, machine, machineState.isHalted, speed]);

  const handlePause = useCallback(() => {
    clearExecutionSchedules();
    machine.setRunning(false);
    setMachineState({ ...machine.getState(), isRunning: false });
    toast.info('Paused');
  }, [clearExecutionSchedules, machine]);

  const handleStep = useCallback(() => {
    if (machineState.isHalted) {
      toast.error('Machine has halted. Reset to continue.');
      return;
    }

    const canContinue = machine.step();
    const newState = machine.getState();
    setMachineState(newState);

    if (!canContinue || newState.isHalted) {
      if (newState.isHalted) {
        toast.success(
          newState.isAccepted
            ? '✓ Machine accepted the input!'
            : '✗ Machine rejected the input.'
        );
      }
    }
  }, [machine, machineState.isHalted]);

  const handleReset = useCallback(() => {
    clearExecutionSchedules();
    machine.reset(config.tape);
    setMachineState(machine.getState());
    toast.info('Machine reset');
  }, [clearExecutionSchedules, config.tape, machine]);

  const handleSelectExample = useCallback((example: 'unaryAdder' | 'binaryIncrement' | 'palindrome' | 'binaryCopier') => {
    const newConfig = EXAMPLES[example]();
    const code = configToCode(newConfig);
    setEditorInitialCode(code);
    setShowProgramEditor(true);
  }, []);

  const handleOpenEditor = useCallback(() => {
    setEditorInitialCode(configToCode(config));
    setShowProgramEditor(true);
  }, [config]);

  const handleLoadConfig = useCallback((configText: string) => {
    try {
      const newConfig = parseCodeToConfig(configText);

      clearExecutionSchedules();
      setConfig(newConfig);
      const newMachine = new TuringMachine(newConfig, newConfig.tape);
      setMachine(newMachine);
      setMachineState(newMachine.getState());
      
      toast.success('Program compiled and loaded successfully');
    } catch (error: any) {
      toast.error(`Compilation Error: ${error.message}`);
    }
  }, [clearExecutionSchedules]);

  const handleLoadFile = useCallback(async (file: File) => {
    try {
      const text = await file.text();
      let code = text;
      
      try {
        const data = JSON.parse(text);
        if (data.states && data.initialState) {
          const states = new Map<string, State>();
          for (const [name, state] of Object.entries(data.states as Record<string, unknown>)) {
            const stateData = state as Record<string, unknown>;
            states.set(name, {
              name: stateData.name as string,
              transitions: new Map(Object.entries(stateData.transitions as Record<string, Transition>)),
              isAccept: stateData.isAccept as boolean,
              isReject: stateData.isReject as boolean,
            });
          }
          const parsedConfig = {
            states,
            initialState: data.initialState,
            blank: data.blank,
            tape: data.tape,
          };
          code = configToCode(parsedConfig);
        }
      } catch (e) {
        // Not JSON, assume plain text
      }
      
      setEditorInitialCode(code);
      setShowProgramEditor(true);
    } catch (error) {
      toast.error('Failed to read program file');
    }
  }, []);

  const handleSaveFile = useCallback(() => {
    try {
      const code = configToCode(config);
      const blob = new Blob([code], { type: 'text/plain' });
      const url = URL.createObjectURL(blob);
      const a = document.createElement('a');
      a.href = url;
      a.download = 'turing-program.tm';
      a.click();
      URL.revokeObjectURL(url);
      toast.success('Program saved successfully');
    } catch (error) {
      toast.error('Failed to save program');
    }
  }, [config]);

  const handleSpeedChange = useCallback((newSpeed: ExecutionSpeed) => {
    setSpeed(newSpeed);
    
    // If running, restart with new speed
    if (machineState.isRunning) {
      handlePause();
      setTimeout(() => handlePlay(), 100);
    }
  }, [handlePause, handlePlay, machineState.isRunning]);

  const handleCustomInput = useCallback(() => {
    setShowTapeInput(true);
  }, []);

  const handleTapeSubmit = useCallback((newTape: string[]) => {
    clearExecutionSchedules();
    const newConfig = { ...config, tape: newTape };
    setConfig(newConfig);
    
    const newMachine = new TuringMachine(newConfig, newTape);
    setMachine(newMachine);
    setMachineState(newMachine.getState());
    
    toast.success('Custom tape loaded successfully');
  }, [clearExecutionSchedules, config]);

  useEffect(() => {
    const handleKeyPress = (e: KeyboardEvent) => {
      if (e.key === 'Enter' && !machineState.isRunning && !machineState.isHalted) {
        handleStep();
      } else if (e.key === ' ') {
        e.preventDefault();
        if (machineState.isRunning) {
          handlePause();
        } else if (!machineState.isHalted) {
          handlePlay();
        }
      } else if (e.key.toLowerCase() === 'r') {
        handleReset();
      }
    };

    window.addEventListener('keydown', handleKeyPress);
    return () => window.removeEventListener('keydown', handleKeyPress);
  }, [handlePause, handlePlay, handleReset, handleStep, machineState.isHalted, machineState.isRunning]);

  return (
    <div className="min-h-screen p-4 md:p-6 lg:p-8">
      <div className="max-w-7xl mx-auto space-y-6">

        {/* ─── Header Navbar ─── */}
        <header className="glass-card rounded-2xl px-6 py-4">
          <div className="flex items-center justify-between gap-4">
            {/* Left — Credits */}
            <div className="flex-shrink-0 text-left leading-tight hidden md:block">
              <p className="text-[11px] text-muted-foreground tracking-wide">
                Created by{' '}
                <a
                  href="https://www.linkedin.com/in/arnav-agnihotri-694173253/"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="font-semibold text-foreground hover:text-primary transition-colors duration-200 inline-flex items-center gap-1"
                >
                  ARNAV AGNIHOTRI
                  <Linkedin className="w-3 h-3 text-primary/70" />
                </a>{' '}
                <span className="text-muted-foreground/60 font-mono text-[10px]">RA2411003011110</span>
              </p>
              <p className="text-[10px] text-muted-foreground/70 mt-0.5">
                Under the tutelage of{' '}
                <span className="font-medium text-foreground/70">Dr. K Deeba</span>{' '}
                &amp;{' '}
                <span className="font-medium text-foreground/70">Dr. Girirajan S</span>
                <span className="text-muted-foreground/50"> — Dept. of Computing Technologies</span>
              </p>
            </div>

            {/* Center — Title */}
            <div className="flex items-center gap-3 flex-shrink-0">
              <div className="relative">
                <Cpu className="w-8 h-8 text-primary animate-float" />
                <div className="absolute inset-0 animate-pulse-ring rounded-full" />
              </div>
              <h1 className="text-xl sm:text-2xl md:text-3xl font-bold text-foreground whitespace-nowrap tracking-tight">
                Turing Machine Simulator
              </h1>
            </div>

            {/* Right — Theme Toggle */}
            <div className="flex items-center gap-3 flex-shrink-0">
              <button
                onClick={toggleTheme}
                className="relative w-10 h-10 rounded-xl border border-border bg-secondary/50 hover:bg-secondary flex items-center justify-center transition-all duration-300 hover:scale-105 active:scale-95"
                aria-label="Toggle theme"
              >
                {isDark ? (
                  <Sun className="w-[18px] h-[18px] text-amber-400 transition-transform duration-300" />
                ) : (
                  <Moon className="w-[18px] h-[18px] text-indigo-500 transition-transform duration-300" />
                )}
              </button>
            </div>
          </div>
        </header>

        {/* ─── Example Selector ─── */}
        <div className="glass-card rounded-2xl p-6">
          <ExampleSelector 
            onSelectExample={handleSelectExample}
            onOpenEditor={handleOpenEditor}
            onSaveFile={handleSaveFile}
          />
        </div>

        {/* ─── Main Visualization: Tape + Controls ─── */}
        <div className="glass-card rounded-2xl p-6 md:p-8 space-y-8">
          <TuringTape
            tape={machineState.tape}
            headPosition={machineState.headPosition}
            blank={config.blank}
          />

          <ControlPanel
            isRunning={machineState.isRunning}
            isHalted={machineState.isHalted}
            step={machineState.step}
            speed={speed}
            onPlay={handlePlay}
            onPause={handlePause}
            onStep={handleStep}
            onReset={handleReset}
            onSpeedChange={handleSpeedChange}
            onCustomInput={handleCustomInput}
          />
        </div>

        {/* ─── Execution Log + State Diagram ─── */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
          <div className="glass-card rounded-2xl p-6">
            <ExecutionLog
              log={machineState.executionLog}
              currentEntry={machineState.executionLog[machineState.executionLog.length - 1]}
            />
          </div>

          <div className="glass-card rounded-2xl p-6">
            <StateDiagram
              states={config.states}
              currentState={machineState.currentState}
            />
          </div>
        </div>

        {/* ─── Computation Metrics ─── */}
        {machineState.metrics && (
          <div className="glass-card rounded-2xl p-6">
            <ComputationMetrics
              metrics={machineState.metrics}
              finalTape={machineState.tape}
            />
          </div>
        )}

        {/* ─── State Display ─── */}
        <div className="glass-card rounded-2xl p-6">
          <StateDisplay
            states={config.states}
            currentState={machineState.currentState}
            isHalted={machineState.isHalted}
            isAccepted={machineState.isAccepted}
          />
        </div>

        {/* ─── Transition Table ─── */}
        <div className="glass-card rounded-2xl p-6">
          <TransitionTable
            states={config.states}
            currentState={machineState.currentState}
          />
        </div>

        {/* ─── Footer ─── */}
        <footer className="text-center text-xs text-muted-foreground/50 py-6 space-y-1">
          <div>
            Quantum Tape Vision — Interactive Turing Machine Simulator
          </div>
          <div>
            Built by{' '}
            <a
              href="https://www.linkedin.com/in/arnav-agnihotri-694173253/"
              target="_blank"
              rel="noopener noreferrer"
              className="text-foreground/60 hover:text-primary transition-colors duration-200 font-medium inline-flex items-center gap-1"
            >
              Arnav Agnihotri
              <Linkedin className="w-3 h-3" />
            </a>
          </div>
        </footer>
      </div>

      {/* Tape Input Dialog */}
      <TapeInputDialog
        open={showTapeInput}
        onOpenChange={setShowTapeInput}
        onSubmit={handleTapeSubmit}
        currentTape={config.tape}
      />

      {/* Program Editor Dialog */}
      <ProgramEditorDialog
        open={showProgramEditor}
        onOpenChange={setShowProgramEditor}
        initialCode={editorInitialCode}
        onLoadCode={handleLoadConfig}
        onLoadLocal={handleLoadFile}
      />
    </div>
  );
};

export default Index;
