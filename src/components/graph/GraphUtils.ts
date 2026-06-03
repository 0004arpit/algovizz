import { GraphNode, GraphEdge } from './GraphTypes';

export function generateRandomGraph(
  nodeCount: number,
  edgeCount: number,
  isDirected: boolean,
  isWeighted: boolean
): { nodes: GraphNode[]; edges: GraphEdge[] } {
  const nodes: GraphNode[] = [];
  const edges: GraphEdge[] = [];
  
  // Create nodes in a circular layout for aesthetics
  const centerX = 300;
  const centerY = 250;
  const radius = 180;
  
  for (let i = 0; i < nodeCount; i++) {
    const angle = (i / nodeCount) * 2 * Math.PI - Math.PI / 2;
    nodes.push({
      id: i.toString(),
      label: i.toString(),
      x: centerX + radius * Math.cos(angle),
      y: centerY + radius * Math.sin(angle),
      state: 'default'
    });
  }

  // Create random edges
  const maxEdges = isDirected ? nodeCount * (nodeCount - 1) : (nodeCount * (nodeCount - 1)) / 2;
  const targetEdgeCount = Math.min(edgeCount, maxEdges);
  const edgeSet = new Set<string>();

  while (edges.length < targetEdgeCount) {
    const u = Math.floor(Math.random() * nodeCount);
    const v = Math.floor(Math.random() * nodeCount);
    
    if (u === v) continue;
    
    const edgeKey = isDirected ? `${u}-${v}` : u < v ? `${u}-${v}` : `${v}-${u}`;
    if (!edgeSet.has(edgeKey)) {
      edgeSet.add(edgeKey);
      edges.push({
        id: edgeKey,
        source: u.toString(),
        target: v.toString(),
        isDirected,
        state: 'default',
        weight: isWeighted ? Math.floor(Math.random() * 20) + 1 : undefined
      });
    }
  }

  return { nodes, edges };
}
