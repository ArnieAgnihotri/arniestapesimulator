import { TuringMachineConfig, TuringMachineState, State, Transition } from '@/types/turing-machine';

export class TuringMachine {
  private config: TuringMachineConfig;
  private state: TuringMachineState;

  constructor(config: TuringMachineConfig, initialTape: string[]) {
    this.config = config;
    this.state = {
      tape: [...initialTape],
      headPosition: 0,
      currentState: config.initialState,
      step: 0,
      isRunning: false,
      isHalted: false,
      isAccepted: false,
    };
  }

  getState(): TuringMachineState {
    return { ...this.state };
  }

  step(): boolean {
    if (this.state.isHalted) return false;

    const currentState = this.config.states.get(this.state.currentState);
    if (!currentState) {
      this.state.isHalted = true;
      return false;
    }

    // Check if in accept/reject state
    if (currentState.isAccept) {
      this.state.isHalted = true;
      this.state.isAccepted = true;
      return false;
    }
    if (currentState.isReject) {
      this.state.isHalted = true;
      this.state.isAccepted = false;
      return false;
    }

    // Read current symbol
    const currentSymbol = this.state.tape[this.state.headPosition] || this.config.blank;
    const transition = currentState.transitions.get(currentSymbol);

    if (!transition) {
      this.state.isHalted = true;
      return false;
    }

    // Execute transition
    this.state.tape[this.state.headPosition] = transition.write;
    
    // Move head
    if (transition.move === 'L') {
      this.state.headPosition = Math.max(0, this.state.headPosition - 1);
    } else if (transition.move === 'R') {
      this.state.headPosition++;
      // Extend tape if needed
      if (this.state.headPosition >= this.state.tape.length) {
        this.state.tape.push(this.config.blank);
      }
    }

    // Change state
    this.state.currentState = transition.nextState;
    this.state.step++;

    return true;
  }

  reset(initialTape: string[]) {
    this.state = {
      tape: [...initialTape],
      headPosition: 0,
      currentState: this.config.initialState,
      step: 0,
      isRunning: false,
      isHalted: false,
      isAccepted: false,
    };
  }

  setRunning(running: boolean) {
    this.state.isRunning = running;
  }
}

// Predefined Turing Machine examples
export const EXAMPLES = {
  unaryAdder: (): TuringMachineConfig => {
    const states = new Map<string, State>();
    
    states.set('q0', {
      name: 'q0',
      transitions: new Map([
        ['1', { read: '1', write: '1', move: 'R', nextState: 'q0' }],
        ['_', { read: '_', write: '1', move: 'N', nextState: 'qaccept' }],
      ]),
    });

    states.set('qaccept', {
      name: 'qaccept',
      transitions: new Map(),
      isAccept: true,
    });

    return {
      states,
      initialState: 'q0',
      blank: '_',
      tape: ['1', '1', '1'],
    };
  },

  binaryIncrement: (): TuringMachineConfig => {
    const states = new Map<string, State>();
    
    states.set('q0', {
      name: 'q0',
      transitions: new Map([
        ['0', { read: '0', write: '0', move: 'R', nextState: 'q0' }],
        ['1', { read: '1', write: '1', move: 'R', nextState: 'q0' }],
        ['_', { read: '_', write: '_', move: 'L', nextState: 'q1' }],
      ]),
    });

    states.set('q1', {
      name: 'q1',
      transitions: new Map([
        ['0', { read: '0', write: '1', move: 'N', nextState: 'qaccept' }],
        ['1', { read: '1', write: '0', move: 'L', nextState: 'q1' }],
        ['_', { read: '_', write: '1', move: 'N', nextState: 'qaccept' }],
      ]),
    });

    states.set('qaccept', {
      name: 'qaccept',
      transitions: new Map(),
      isAccept: true,
    });

    return {
      states,
      initialState: 'q0',
      blank: '_',
      tape: ['1', '0', '1', '1'],
    };
  },

  palindrome: (): TuringMachineConfig => {
    const states = new Map<string, State>();
    
    states.set('q0', {
      name: 'q0',
      transitions: new Map([
        ['0', { read: '0', write: '_', move: 'R', nextState: 'q1' }],
        ['1', { read: '1', write: '_', move: 'R', nextState: 'q2' }],
        ['_', { read: '_', write: '_', move: 'N', nextState: 'qaccept' }],
      ]),
    });

    states.set('q1', {
      name: 'q1',
      transitions: new Map([
        ['0', { read: '0', write: '0', move: 'R', nextState: 'q1' }],
        ['1', { read: '1', write: '1', move: 'R', nextState: 'q1' }],
        ['_', { read: '_', write: '_', move: 'L', nextState: 'q3' }],
      ]),
    });

    states.set('q2', {
      name: 'q2',
      transitions: new Map([
        ['0', { read: '0', write: '0', move: 'R', nextState: 'q2' }],
        ['1', { read: '1', write: '1', move: 'R', nextState: 'q2' }],
        ['_', { read: '_', write: '_', move: 'L', nextState: 'q4' }],
      ]),
    });

    states.set('q3', {
      name: 'q3',
      transitions: new Map([
        ['0', { read: '0', write: '_', move: 'L', nextState: 'q5' }],
        ['_', { read: '_', write: '_', move: 'R', nextState: 'q0' }],
      ]),
    });

    states.set('q4', {
      name: 'q4',
      transitions: new Map([
        ['1', { read: '1', write: '_', move: 'L', nextState: 'q5' }],
        ['_', { read: '_', write: '_', move: 'R', nextState: 'q0' }],
      ]),
    });

    states.set('q5', {
      name: 'q5',
      transitions: new Map([
        ['0', { read: '0', write: '0', move: 'L', nextState: 'q5' }],
        ['1', { read: '1', write: '1', move: 'L', nextState: 'q5' }],
        ['_', { read: '_', write: '_', move: 'R', nextState: 'q0' }],
      ]),
    });

    states.set('qaccept', {
      name: 'qaccept',
      transitions: new Map(),
      isAccept: true,
    });

    return {
      states,
      initialState: 'q0',
      blank: '_',
      tape: ['1', '0', '1', '0', '1'],
    };
  },

  binaryCopier: (): TuringMachineConfig => {
    const states = new Map<string, State>();
    
    // Find start and mark first symbol
    states.set('q0', {
      name: 'q0',
      transitions: new Map([
        ['0', { read: '0', write: 'X', move: 'R', nextState: 'q1_0' }],
        ['1', { read: '1', write: 'X', move: 'R', nextState: 'q1_1' }],
        ['_', { read: '_', write: '_', move: 'L', nextState: 'q_restore' }],
      ]),
    });

    // Move to copy area for 0
    states.set('q1_0', {
      name: 'q1_0',
      transitions: new Map([
        ['0', { read: '0', write: '0', move: 'R', nextState: 'q1_0' }],
        ['1', { read: '1', write: '1', move: 'R', nextState: 'q1_0' }],
        ['X', { read: 'X', write: 'X', move: 'R', nextState: 'q1_0' }],
        ['_', { read: '_', write: '_', move: 'R', nextState: 'q2_0' }],
      ]),
    });

    // Move to end of copied section for 0
    states.set('q2_0', {
      name: 'q2_0',
      transitions: new Map([
        ['0', { read: '0', write: '0', move: 'R', nextState: 'q2_0' }],
        ['1', { read: '1', write: '1', move: 'R', nextState: 'q2_0' }],
        ['_', { read: '_', write: '0', move: 'L', nextState: 'q3' }],
      ]),
    });

    // Move to copy area for 1
    states.set('q1_1', {
      name: 'q1_1',
      transitions: new Map([
        ['0', { read: '0', write: '0', move: 'R', nextState: 'q1_1' }],
        ['1', { read: '1', write: '1', move: 'R', nextState: 'q1_1' }],
        ['X', { read: 'X', write: 'X', move: 'R', nextState: 'q1_1' }],
        ['_', { read: '_', write: '_', move: 'R', nextState: 'q2_1' }],
      ]),
    });

    // Move to end of copied section for 1
    states.set('q2_1', {
      name: 'q2_1',
      transitions: new Map([
        ['0', { read: '0', write: '0', move: 'R', nextState: 'q2_1' }],
        ['1', { read: '1', write: '1', move: 'R', nextState: 'q2_1' }],
        ['_', { read: '_', write: '1', move: 'L', nextState: 'q3' }],
      ]),
    });

    // Return to start
    states.set('q3', {
      name: 'q3',
      transitions: new Map([
        ['0', { read: '0', write: '0', move: 'L', nextState: 'q3' }],
        ['1', { read: '1', write: '1', move: 'L', nextState: 'q3' }],
        ['_', { read: '_', write: '_', move: 'L', nextState: 'q3' }],
        ['X', { read: 'X', write: 'X', move: 'R', nextState: 'q0' }],
      ]),
    });

    // Restore X marks to original symbols
    states.set('q_restore', {
      name: 'q_restore',
      transitions: new Map([
        ['X', { read: 'X', write: 'X', move: 'L', nextState: 'q_restore' }],
        ['_', { read: '_', write: '_', move: 'R', nextState: 'q_restore2' }],
      ]),
    });

    states.set('q_restore2', {
      name: 'q_restore2',
      transitions: new Map([
        ['X', { read: 'X', write: '1', move: 'R', nextState: 'q_restore2' }],
        ['_', { read: '_', write: '_', move: 'N', nextState: 'qaccept' }],
      ]),
    });

    states.set('qaccept', {
      name: 'qaccept',
      transitions: new Map(),
      isAccept: true,
    });

    return {
      states,
      initialState: 'q0',
      blank: '_',
      tape: ['1', '1', '0'],
    };
  },
};
