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
};
