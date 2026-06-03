import { GraphNode, GraphEdge } from '../graph/GraphTypes';

export interface DebugMemoryEntry {
  label: string;
  value: string;
}

export interface TreeVisualState {
  nodes: GraphNode[];
  edges: GraphEdge[];
  currentLine: number;
  expression: string | null;
  calculation: string | null;
  stack: DebugMemoryEntry[];
  heap: any[]; // Using array for any extra structure needed (not heavily used in trees, but kept for consistency)
  timeline: string[];
  currentTimelineIndex: number;
  dataStructure?: {
    type: 'Queue' | 'Stack' | 'Array';
    elements: string[];
  };
}
