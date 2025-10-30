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

export interface TuringMachineState {
  tape: string[];
  headPosition: number;
  currentState: string;
  step: number;
  isRunning: boolean;
  isHalted: boolean;
  isAccepted: boolean;
}
