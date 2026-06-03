export interface DebugMemoryEntry {
  label: string;
  value: string;
}

export interface HeapBlock {
  name: string;
  address: string;
  values: (number | string | null)[];
  reads: number[];
  writes: number[];
}

export type CharState = 'default' | 'active' | 'match' | 'mismatch' | 'processed' | 'inactive';

export interface StringCharacter {
  char: string;
  state: CharState;
  index: number;
}

export interface StringVisualState {
  // Main string being processed
  text: StringCharacter[];
  
  // Pattern string (for matching algorithms)
  pattern?: StringCharacter[];
  
  // Auxiliary array (LPS for KMP, Z-array, P-array for Manacher's, etc.)
  auxArray?: {
    name: string;
    values: (number | string)[];
    activeIndex: number;
    compareIndex?: number;
  };

  // For Hash-based algorithms
  hashInfo?: {
    currentHash: number | string;
    targetHash: number | string;
    windowStart: number;
    windowEnd: number;
  };
  
  // For algorithms that visualize generic arrays (like Character Frequency or Rotations)
  genericArrays?: {
    name: string;
    values: (number | string)[];
    labels?: string[];
    activeIndex: number;
  }[];

  // For algorithms that need Graph visualization (Trie, Huffman)
  // We can reuse the Graph types for these
  graphData?: {
    nodes: any[];
    edges: any[];
  };

  // Pointers for generic algorithms
  pointers?: {
    name: string;
    index: number;
    target: 'text' | 'pattern' | 'aux';
  }[];

  // Optional Data Structure for visualization (Queue/Stack for Huffman)
  dataStructure?: {
    type: 'Queue' | 'Stack';
    elements: string[];
  };

  // Standard Debugger Info
  currentLine: number;
  expression: string | null;
  calculation: string | null;
  stack: DebugMemoryEntry[];
  heap: HeapBlock[];
  timeline: string[];
  currentTimelineIndex: number;
}
