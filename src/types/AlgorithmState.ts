export interface AlgorithmState<T = unknown> {
  label: string;
  description: string;
  payload?: T;
  metadata?: Record<string, string>;
}
