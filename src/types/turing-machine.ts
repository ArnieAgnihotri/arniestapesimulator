export type Direction = 'L' | 'R' | 'N';

export interface Transition {
  read: string;
  write: string;
  move: Direction;
  nextState: string;
}

export interface State {
  name: string;
  transitions: Map<string, Transition>;
  isAccept?: boolean;
  isReject?: boolean;
}

export interface TuringMachineConfig {
  states: Map<string, State>;
  initialState: string;
  blank: string;
  tape: string[];
}

export interface ExecutionLogEntry {
  step: number;
  currentState: string;
  headPosition: number;
  symbolRead: string;
  ruleFired: string;
  actionTaken: string;
}

export interface ComputationMetrics {
  totalSteps: number;
  tapeCellsUsed: number;
  finalState: string;
  isAccepted: boolean;
}

export interface TuringMachineState {
  tape: string[];
  headPosition: number;
  currentState: string;
  step: number;
  isRunning: boolean;
  isHalted: boolean;
  isAccepted: boolean;
  executionLog: ExecutionLogEntry[];
  metrics?: ComputationMetrics;
}
