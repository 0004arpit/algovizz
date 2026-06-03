export type NodeState = 'default' | 'current' | 'visited' | 'processing' | 'completed' | 'error' | 'queued' | 'backtracking';
export type EdgeState = 'default' | 'active' | 'relaxed' | 'rejected' | 'mst' | 'back' | 'thread';

export interface GraphNode {
  id: string;
  label?: string; // Optional custom label
  x: number;
  y: number;
  state: NodeState;
  distance?: number | string; // e.g. Dijkstra distance
  extraData?: string; // Generic extra label (e.g. discovery time, low link)
}

export interface GraphEdge {
  id: string; // e.g., "A-B"
  source: string; // Source Node ID
  target: string; // Target Node ID
  weight?: number;
  label?: string; // Optional string label for the edge
  isDirected: boolean;
  state: EdgeState;
}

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

export interface GraphVisualState {
  nodes: GraphNode[];
  edges: GraphEdge[];
  currentLine: number;
  expression: string | null;
  calculation: string | null;
  stack: DebugMemoryEntry[];
  heap: HeapBlock[];
  timeline: string[];
  currentTimelineIndex: number;
  dataStructure?: {
    type: 'Queue' | 'Stack';
    elements: string[];
  };
}
