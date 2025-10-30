import { useState, useEffect, useRef } from 'react';
import { TuringMachine, EXAMPLES } from '@/lib/turing-machine';
import { TuringMachineConfig } from '@/types/turing-machine';
import { TuringTape } from '@/components/TuringTape';
import { StateDisplay } from '@/components/StateDisplay';
import { ControlPanel } from '@/components/ControlPanel';
import { TransitionTable } from '@/components/TransitionTable';
import { ExampleSelector } from '@/components/ExampleSelector';
import { toast } from 'sonner';
import { Cpu } from 'lucide-react';

const Index = () => {
  const [config, setConfig] = useState<TuringMachineConfig>(EXAMPLES.binaryIncrement());
  const [machine, setMachine] = useState<TuringMachine>(
    new TuringMachine(config, config.tape)
  );
  const [machineState, setMachineState] = useState(machine.getState());
  const intervalRef = useRef<number | null>(null);

  useEffect(() => {
    return () => {
      if (intervalRef.current) {
        clearInterval(intervalRef.current);
      }
    };
  }, []);

  const handlePlay = () => {
    if (machineState.isHalted) {
      toast.error('Machine has halted. Reset to continue.');
      return;
    }

    machine.setRunning(true);
    setMachineState({ ...machine.getState(), isRunning: true });

    intervalRef.current = window.setInterval(() => {
      const canContinue = machine.step();
      const newState = machine.getState();
      setMachineState(newState);

      if (!canContinue || newState.isHalted) {
        if (intervalRef.current) {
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
    }, 500);
  };

  const handlePause = () => {
    if (intervalRef.current) {
      clearInterval(intervalRef.current);
      intervalRef.current = null;
    }
    machine.setRunning(false);
    setMachineState({ ...machine.getState(), isRunning: false });
    toast.info('Paused');
  };

  const handleStep = () => {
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
  };

  const handleReset = () => {
    if (intervalRef.current) {
      clearInterval(intervalRef.current);
      intervalRef.current = null;
    }
    
    machine.reset(config.tape);
    setMachineState(machine.getState());
    toast.info('Machine reset');
  };

  const handleSelectExample = (example: 'binaryIncrement' | 'palindrome') => {
    if (intervalRef.current) {
      clearInterval(intervalRef.current);
      intervalRef.current = null;
    }

    const newConfig = EXAMPLES[example]();
    setConfig(newConfig);
    
    const newMachine = new TuringMachine(newConfig, newConfig.tape);
    setMachine(newMachine);
    setMachineState(newMachine.getState());
    
    const exampleNames = {
      binaryIncrement: 'Binary Increment',
      palindrome: 'Palindrome Checker',
    };
    toast.success(`Loaded ${exampleNames[example]} example`);
  };

  return (
    <div className="min-h-screen p-6 md:p-8">
      <div className="max-w-7xl mx-auto space-y-8">
        {/* Header */}
        <header className="text-center space-y-4">
          <div className="flex items-center justify-center gap-3">
            <Cpu className="w-12 h-12 text-primary animate-pulse-slow glow-primary" />
            <h1 className="text-5xl md:text-6xl font-bold text-foreground">
              Turing Machine
            </h1>
          </div>
          <p className="text-xl text-muted-foreground max-w-2xl mx-auto">
            Interactive simulator with beautiful visualizations and dynamic animations
          </p>
        </header>

        {/* Example Selector */}
        <div className="bg-card/50 backdrop-blur rounded-xl p-6 border border-border">
          <ExampleSelector onSelectExample={handleSelectExample} />
        </div>

        {/* Main Visualization */}
        <div className="bg-card/50 backdrop-blur rounded-xl p-6 border border-border space-y-8">
          <TuringTape
            tape={machineState.tape}
            headPosition={machineState.headPosition}
            blank={config.blank}
          />

          <ControlPanel
            isRunning={machineState.isRunning}
            isHalted={machineState.isHalted}
            step={machineState.step}
            onPlay={handlePlay}
            onPause={handlePause}
            onStep={handleStep}
            onReset={handleReset}
          />
        </div>

        {/* State Display */}
        <div className="bg-card/50 backdrop-blur rounded-xl p-6 border border-border">
          <StateDisplay
            states={config.states}
            currentState={machineState.currentState}
            isHalted={machineState.isHalted}
            isAccepted={machineState.isAccepted}
          />
        </div>

        {/* Transition Table */}
        <div className="bg-card/50 backdrop-blur rounded-xl p-6 border border-border">
          <TransitionTable
            states={config.states}
            currentState={machineState.currentState}
          />
        </div>
      </div>
    </div>
  );
};

export default Index;
