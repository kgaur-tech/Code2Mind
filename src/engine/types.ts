export interface ExecutionStep<TState> {
  stepNumber: number;
  operation: string;
  explanation: string;
  state: TState;
  highlights: string[];
}

export interface BinarySearchState {
  array: number[];
  left: number;
  right: number;
  mid: number | null;
  target: number;
  comparedValue: number | null;
  resultIndex: number | null;
  status: "ready" | "searching" | "found" | "not_found";
}

export interface BinarySearchTrace {
  steps: ExecutionStep<BinarySearchState>[];
  resultIndex: number | null;
}
