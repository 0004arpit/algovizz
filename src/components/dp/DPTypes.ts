export interface DPVisualState {
  currentLine: number;
  expression: string;
  calculation: string;
  
  stack: { label: string; value: string }[];
  heap: { name: string; address: string; values: string[]; reads: number[]; writes: number[] }[];
  
  timeline: string[];
  currentTimelineIndex: number;

  // DP specific visualization structures
  array1d?: {
    name: string;
    values: string[];
    activeIndex?: number;
    compareIndices?: number[];
    labels?: string[];
  };

  grid2d?: {
    name: string;
    rows: string[];
    cols: string[];
    values: string[][];
    activeCell?: { r: number; c: number };
    compareCells?: { r: number; c: number }[];
  };

  graphData?: {
    nodes: any[];
    edges: any[];
  };

  formula?: string; // Current recurrence relation evaluation text
  
  // Custom specific inputs based on the algorithm (e.g. weights and values for Knapsack)
  inputs?: { label: string; value: string }[];
}

export interface DPGenerationConfig {
  inputArray?: string;
  inputString1?: string;
  inputString2?: string;
  target?: number;
  rows?: number;
  cols?: number;
  weightsArray?: string;
  valuesArray?: string;
}
