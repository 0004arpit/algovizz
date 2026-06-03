export interface AlgorithmState<T = unknown> {
  step: number;
  title: string;
  description: string;
  data?: T;
  notes?: string;
}
