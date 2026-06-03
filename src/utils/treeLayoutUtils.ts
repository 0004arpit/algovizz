import { GraphNode, GraphEdge } from '../components/graph/GraphTypes';

export interface TreeLayoutOptions {
  nodeRadius?: number;
  levelHeight?: number;
  horizontalSpacing?: number;
}

export interface TreeNodeData {
  id: string;
  val: string;
  left?: TreeNodeData | null;
  right?: TreeNodeData | null;
  // Metadata for GraphRenderer
  state?: 'default' | 'current' | 'visited' | 'processing' | 'completed' | 'error' | 'queued' | 'backtracking';
}

/**
 * Builds a simple hierarchical layout for a binary tree.
 * Assigns X and Y coordinates to avoid overlapping.
 */
export function buildTreeLayout(
  root: TreeNodeData | null,
  options: TreeLayoutOptions = {}
): { nodes: GraphNode[]; edges: GraphEdge[] } {
  const {
    levelHeight = 60,
    horizontalSpacing = 40,
  } = options;

  const nodes: GraphNode[] = [];
  const edges: GraphEdge[] = [];

  if (!root) return { nodes, edges };

  // Calculate coordinates using an inorder traversal to assign X rank
  let currentRank = 0;

  function traverse(node: TreeNodeData, depth: number) {
    if (node.left) {
      traverse(node.left, depth + 1);
    }

    const rank = currentRank++;
    
    // Y is strictly based on depth
    // X is based on inorder rank (horizontalSpacing)
    const x = rank * horizontalSpacing;
    const y = depth * levelHeight;

    nodes.push({
      id: node.id,
      label: node.val,
      x,
      y,
      state: node.state || 'default',
    });

    if (node.left) {
      edges.push({
        id: `${node.id}-${node.left.id}`,
        source: node.id,
        target: node.left.id,
        isDirected: true,
        state: 'default'
      });
    }

    if (node.right) {
      edges.push({
        id: `${node.id}-${node.right.id}`,
        source: node.id,
        target: node.right.id,
        isDirected: true,
        state: 'default'
      });
      traverse(node.right, depth + 1);
    }
  }

  traverse(root, 0);

  // Center the layout
  if (nodes.length > 0) {
    const minX = Math.min(...nodes.map(n => n.x));
    const maxX = Math.max(...nodes.map(n => n.x));
    const minY = Math.min(...nodes.map(n => n.y));
    const maxY = Math.max(...nodes.map(n => n.y));

    // Desired center of the view box is 300, 150 (since viewbox is 600x500 typically, top part)
    const graphWidth = maxX - minX;
    const graphHeight = maxY - minY;
    
    const offsetX = 300 - (graphWidth / 2) - minX;
    const offsetY = 100 - minY;

    nodes.forEach(n => {
      n.x += offsetX;
      n.y += offsetY;
    });
  }

  return { nodes, edges };
}

/**
 * Helper to parse an array representation of a binary tree
 * e.g., ["10", "5", "15", "3", "7", "null", "18"]
 * Note: Uses level-order construction logic standard in LeetCode.
 */
export function parseTreeArray(arrStr: string): TreeNodeData | null {
  try {
    const cleanStr = arrStr.trim().replace(/^\[|\]$/g, '');
    if (!cleanStr) return null;
    
    const parts = cleanStr.split(',').map(s => s.trim());
    if (parts.length === 0 || parts[0] === 'null' || parts[0] === '') return null;

    const root: TreeNodeData = { id: 'node-0', val: parts[0] };
    const queue: TreeNodeData[] = [root];
    let i = 1;
    let idCounter = 1;

    while (queue.length > 0 && i < parts.length) {
      const current = queue.shift()!;

      // Left child
      if (i < parts.length) {
        if (parts[i] !== 'null') {
          current.left = { id: `node-${idCounter++}`, val: parts[i] };
          queue.push(current.left);
        }
        i++;
      }

      // Right child
      if (i < parts.length) {
        if (parts[i] !== 'null') {
          current.right = { id: `node-${idCounter++}`, val: parts[i] };
          queue.push(current.right);
        }
        i++;
      }
    }

    return root;
  } catch (e) {
    console.error("Error parsing tree array", e);
    return null;
  }
}
