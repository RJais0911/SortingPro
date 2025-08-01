export interface SortingStep {
  array: number[];
  comparing?: number[];
  swapping?: number[];
  sorted?: number[];
  pivot?: number;
  comparisons?: number;
  swaps?: number;
  merging?: number[];
}

export type AlgorithmState = 'idle' | 'running' | 'paused' | 'completed';