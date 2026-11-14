import { TuringMachineConfig, State, Direction } from '@/types/turing-machine';

export function configToCode(config: TuringMachineConfig): string {
  let code = '# Turing Machine Program\n\n';
  code += `initial: ${config.initialState}\n`;
  code += `blank: ${config.blank}\n`;
  code += `tape: ${config.tape.join('')}\n\n`;
  
  code += '# Transition Rules\n';
  const acceptStates: string[] = [];
  const rejectStates: string[] = [];
  
  config.states.forEach((state, stateName) => {
    if (state.isAccept) acceptStates.push(stateName);
    if (state.isReject) rejectStates.push(stateName);
    
    state.transitions.forEach((transition, readSymbol) => {
      code += `${stateName}, ${readSymbol} -> ${transition.write}, ${transition.move}, ${transition.nextState}\n`;
    });
  });
  
  code += '\n# Accept/Reject States\n';
  acceptStates.forEach(state => code += `${state}: accept\n`);
  rejectStates.forEach(state => code += `${state}: reject\n`);
  
  return code;
}

export function parseCodeToConfig(code: string): TuringMachineConfig {
  const lines = code.split('\n');
  
  let initialState = '';
  let blank = '_';
  let tape: string[] = [];
  const states = new Map<string, State>();
  
  const getState = (name: string) => {
    if (!states.has(name)) {
      states.set(name, { name, transitions: new Map(), isAccept: false, isReject: false });
    }
    return states.get(name)!;
  };
  
  for (let i = 0; i < lines.length; i++) {
    let line = lines[i];
    // Trim first, then skip pure comment lines (lines whose first non-whitespace
    // character is '#').  Do NOT strip inline '#' — it is a valid tape symbol
    // used in programs like x#x (Problem 60) and must not be treated as a
    // comment when it appears inside a transition rule or tape declaration.
    line = line.trim();
    if (!line) continue;
    if (line.startsWith('#')) continue; // pure comment line
    
    if (line.startsWith('initial:')) {
      initialState = line.substring('initial:'.length).trim();
    } else if (line.startsWith('blank:')) {
      blank = line.substring('blank:'.length).trim();
    } else if (line.startsWith('tape:')) {
      tape = line.substring('tape:'.length).trim().split('');
    } else if (line.includes('->')) {
      // Transition rule: q0, 1 -> 1, R, q0
      const [left, right] = line.split('->').map(s => s.trim());
      const leftParts = left.split(',').map(s => s.trim());
      const rightParts = right.split(',').map(s => s.trim());
      
      if (leftParts.length !== 2 || rightParts.length !== 3) {
        throw new Error(`Invalid transition rule on line ${i + 1}: ${line}`);
      }
      
      const [stateName, readSymbol] = leftParts;
      const [writeSymbol, moveStr, nextStateName] = rightParts;
      
      if (!['L', 'R', 'N'].includes(moveStr)) {
        throw new Error(`Invalid direction "${moveStr}" on line ${i + 1}`);
      }
      
      const state = getState(stateName);
      state.transitions.set(readSymbol, {
        read: readSymbol,
        write: writeSymbol,
        move: moveStr as Direction,
        nextState: nextStateName
      });
      // Ensure next state exists
      getState(nextStateName);
    } else if (line.includes(':')) {
      const [stateName, type] = line.split(':').map(s => s.trim());
      if (type === 'accept') {
        getState(stateName).isAccept = true;
      } else if (type === 'reject') {
        getState(stateName).isReject = true;
      }
    } else {
      throw new Error(`Syntax error on line ${i + 1}: ${line}`);
    }
  }
  
  if (!initialState) throw new Error("Missing initial state (e.g. 'initial: q0')");

  // ── Auto-flag implicit halt states by conventional name ──────────────────
  // The student assignment syntax does not require "qaccept: accept" lines.
  // Any state whose name is exactly "qaccept" (or starts with "accept") is
  // automatically an accept state; any named "qreject" (or starts with
  // "reject") is automatically a reject state, unless the program already set
  // an explicit flag via "state: accept / state: reject" declarations.
  for (const [name, state] of states) {
    if (!state.isAccept && !state.isReject) {
      const lower = name.toLowerCase();
      if (lower === 'qaccept' || lower === 'accept' || lower.startsWith('qaccept')) {
        state.isAccept = true;
      } else if (lower === 'qreject' || lower === 'reject' || lower.startsWith('qreject')) {
        state.isReject = true;
      }
    }
  }

  return {
    initialState,
    blank,
    tape,
    states
  };
}
