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

  const handleSelectExample = (example: 'unaryAdder' | 'binaryIncrement' | 'palindrome' | 'binaryCopier') => {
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
      unaryAdder: 'Unary Adder',
      binaryIncrement: 'Binary Increment',
      palindrome: 'Palindrome Checker',
      binaryCopier: 'Binary Copier',
    };
    toast.success(`Loaded ${exampleNames[example]} example`);
  };

  const handleLoadFile = async (file: File) => {
    try {
      const text = await file.text();
      const data = JSON.parse(text);
      
      // Convert arrays back to Maps
      const states = new Map<string, any>();
      for (const [name, state] of Object.entries(data.states as any)) {
        const stateData = state as any;
        states.set(name, {
          name: stateData.name,
          transitions: new Map(Object.entries(stateData.transitions)),
          isAccept: stateData.isAccept,
          isReject: stateData.isReject,
        });
      }
      
      const newConfig: TuringMachineConfig = {
        states,
        initialState: data.initialState,
        blank: data.blank,
        tape: data.tape,
      };
      
      if (intervalRef.current) {
        clearInterval(intervalRef.current);
        intervalRef.current = null;
      }
      
      setConfig(newConfig);
      const newMachine = new TuringMachine(newConfig, newConfig.tape);
      setMachine(newMachine);
      setMachineState(newMachine.getState());
      
      toast.success('Program loaded successfully');
    } catch (error) {
      toast.error('Failed to load program file');
    }
  };

  const handleSaveFile = () => {
    try {
      // Convert Maps to objects for JSON serialization
      const statesObj: any = {};
      config.states.forEach((state, name) => {
        const transitionsObj: any = {};
        state.transitions.forEach((transition, symbol) => {
          transitionsObj[symbol] = transition;
        });
        statesObj[name] = {
          ...state,
          transitions: transitionsObj,
        };
      });
      
      const data = {
        states: statesObj,
        initialState: config.initialState,
        blank: config.blank,
        tape: config.tape,
      };
      
      const blob = new Blob([JSON.stringify(data, null, 2)], { type: 'application/json' });
      const url = URL.createObjectURL(blob);
      const a = document.createElement('a');
      a.href = url;
      a.download = 'turing-machine-program.json';
      a.click();
      URL.revokeObjectURL(url);
      
      toast.success('Program saved successfully');
    } catch (error) {
      toast.error('Failed to save program file');
    }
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
          <ExampleSelector 
            onSelectExample={handleSelectExample}
            onLoadFile={handleLoadFile}
            onSaveFile={handleSaveFile}
          />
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
