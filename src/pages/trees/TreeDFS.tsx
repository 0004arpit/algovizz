import React, { useEffect } from 'react';
import { TreeAlgorithmLayout } from '../../components/tree/TreeAlgorithmLayout';
import { TreeGenerationConfig } from '../../components/tree/TreeInputPanel';
import { useVisualizationPlayer } from '../../hooks/useVisualizationPlayer';
import { TreeVisualState } from '../../components/tree/TreeTypes';
import { AlgorithmState } from '../../types/AlgorithmState';
import { useState } from 'react';
import { treeDFSData } from '../../data/algorithms/trees/dfs';
import { buildTreeLayout, parseTreeArray, TreeNodeData } from '../../utils/treeLayoutUtils';
import { GraphNode, GraphEdge } from '../../components/graph/GraphTypes';

export const TreeDFS: React.FC = () => {
  const [states, setStates] = useState<AlgorithmState<TreeVisualState>[]>([]);
  const player = useVisualizationPlayer(states, 900);

  const generateDFS = (treeStr: string) => {
    const root = parseTreeArray(treeStr);
    const { nodes, edges } = buildTreeLayout(root);
    
    const steps: AlgorithmState<TreeVisualState>[] = [];
    const timeline: string[] = [];
    
    let currentNodes = [...nodes];
    let currentEdges = [...edges];
    
    let preorder: string[] = [];
    let inorder: string[] = [];
    let postorder: string[] = [];

    const addStep = (
      line: number,
      expr: string,
      calc: string,
      tlMsg: string,
      activeNodeId: string | null = null,
      completedNodeId: string | null = null
    ) => {
      if (activeNodeId) {
        currentNodes = currentNodes.map(n => 
          n.id === activeNodeId ? { ...n, state: 'current' } : (n.state === 'current' ? { ...n, state: 'visited' } : n)
        );
      }
      if (completedNodeId) {
        currentNodes = currentNodes.map(n => 
          n.id === completedNodeId ? { ...n, state: 'completed' } : n
        );
      }

      const activeNode = activeNodeId ? currentNodes.find(n => n.id === activeNodeId) : null;
      
      const stackFrame = [
        { label: 'Current Node', value: activeNode ? activeNode.label! : 'null' },
        { label: 'Preorder', value: `[${preorder.join(', ')}]` },
        { label: 'Inorder', value: `[${inorder.join(', ')}]` },
        { label: 'Postorder', value: `[${postorder.join(', ')}]` }
      ];

      timeline.push(tlMsg);

      steps.push({
        step: steps.length + 1,
        title: tlMsg || "Step",
        description: calc || "",
        data: {
        nodes: [...currentNodes],
        edges: [...currentEdges],
        currentLine: line,
        expression: expr,
        calculation: calc,
        stack: stackFrame,
        heap: [],
        timeline: [...timeline],
        currentTimelineIndex: timeline.length - 1
        }
      });
    };

    // Initial state
    addStep(1, 'dfs(root)', 'Start DFS Traversal', 'Initialization');

    function dfs(node: TreeNodeData | null, parentId: string | null) {
      addStep(2, `node == nullptr`, `Checking if ${node ? node.val : 'null'} is null`, `Visit ${node ? node.val : 'null'}`);
      if (!node) return;

      const nId = node.id;

      // Highlight edge from parent if exists
      if (parentId) {
        currentEdges = currentEdges.map(e => 
          e.source === parentId && e.target === nId ? { ...e, state: 'active' } : e
        );
      }

      addStep(5, `preorder.push_back(${node.val})`, `Add ${node.val} to Preorder`, `Preorder processing node ${node.val}`, nId);
      preorder.push(node.val);

      addStep(8, `dfs(node->left)`, `Traversing left child of ${node.val}`, `Traverse left from ${node.val}`, nId);
      dfs(node.left || null, nId);

      addStep(11, `inorder.push_back(${node.val})`, `Add ${node.val} to Inorder`, `Inorder processing node ${node.val}`, nId);
      inorder.push(node.val);

      addStep(14, `dfs(node->right)`, `Traversing right child of ${node.val}`, `Traverse right from ${node.val}`, nId);
      dfs(node.right || null, nId);

      addStep(17, `postorder.push_back(${node.val})`, `Add ${node.val} to Postorder`, `Postorder processing node ${node.val}`, null, nId);
      postorder.push(node.val);
      
      // Un-highlight edge when backtracking
      if (parentId) {
        addStep(17, `return`, `Backtracking to parent`, `Backtrack from ${node.val}`);
        currentEdges = currentEdges.map(e => 
          e.source === parentId && e.target === nId ? { ...e, state: 'default' } : e
        );
      }
    }

    dfs(root, null);
    
    addStep(18, 'Done', 'Traversal Completed', 'Complete');

    setStates(steps);
    player.play();
  };

  useEffect(() => {
    generateDFS("[10, 5, 15, 3, 7, null, 18]");
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  return (
    <div className="leetcode-layout">
      <TreeAlgorithmLayout
        algorithmId="dfs"
        codeSnippet={treeDFSData.codeExplanation.code}
        onGenerateTree={(config: TreeGenerationConfig) => generateDFS(config.treeArray)}
        onRandomTree={() => {
          const randomArr = Array.from({length: 7}, () => Math.floor(Math.random() * 50)).join(", ");
          generateDFS(`[${randomArr}]`);
        }}
        player={player}
      />
    </div>
  );
};
