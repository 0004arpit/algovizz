import React, { useEffect } from 'react';
import { TreeAlgorithmLayout } from '../../components/tree/TreeAlgorithmLayout';
import { TreeGenerationConfig } from '../../components/tree/TreeInputPanel';
import { useVisualizationPlayer } from '../../hooks/useVisualizationPlayer';
import { TreeVisualState } from '../../components/tree/TreeTypes';
import { AlgorithmState } from '../../types/AlgorithmState';
import { useState } from 'react';
import { treeBFSData } from '../../data/algorithms/trees/bfs';
import { buildTreeLayout, parseTreeArray, TreeNodeData } from '../../utils/treeLayoutUtils';

export const TreeBFS: React.FC = () => {
  const [states, setStates] = useState<AlgorithmState<TreeVisualState>[]>([]);
  const player = useVisualizationPlayer(states, 900);

  const generateBFS = (treeStr: string) => {
    const root = parseTreeArray(treeStr);
    const { nodes, edges } = buildTreeLayout(root);
    
    const steps: AlgorithmState<TreeVisualState>[] = [];
    const timeline: string[] = [];
    
    let currentNodes = [...nodes];
    const currentEdges = [...edges];
    
    let queue: TreeNodeData[] = [];
    let queueElements: string[] = [];
    let result: string[][] = [];
    let currentLevel = 0;

    const addStep = (
      line: number,
      expr: string,
      calc: string,
      tlMsg: string,
      activeNodeId: string | null = null,
      completedNodeId: string | null = null,
      queuedNodeIds: string[] = []
    ) => {
      // Recompute node states
      currentNodes = currentNodes.map(n => {
        if (n.id === activeNodeId) return { ...n, state: 'current' };
        if (completedNodeId && n.id === completedNodeId) return { ...n, state: 'completed' };
        if (queuedNodeIds.includes(n.id)) return { ...n, state: 'queued' };
        return n;
      });

      const activeNode = activeNodeId ? currentNodes.find(n => n.id === activeNodeId) : null;
      
      const stackFrame = [
        { label: 'Current Level', value: String(currentLevel) },
        { label: 'Current Node', value: activeNode ? activeNode.label! : 'null' },
        { label: 'Queue Size', value: String(queue.length) },
        { label: 'Result', value: `[${result.map(lvl => `[${lvl.join(', ')}]`).join(', ')}]` }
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
        currentTimelineIndex: timeline.length - 1,
        dataStructure: {
          type: 'Queue',
          elements: [...queueElements]
        }
        }
      });
    };

    addStep(1, 'levelOrder(root)', 'Start BFS Traversal', 'Initialization');
    
    if (!root) {
      addStep(2, `root == nullptr`, `Tree is empty`, `Return`);
      addStep(21, `Done`, `Traversal Completed`, `Complete`);
      setStates(steps);
      player.play();
      return;
    }

    addStep(4, `queue<TreeNode*> q`, `Initialize empty queue`, `Init Queue`);
    
    queue.push(root);
    queueElements.push(root.val);
    addStep(5, `q.push(root)`, `Enqueue root ${root.val}`, `Enqueue ${root.val}`, null, null, [root.id]);
    
    addStep(7, `int level = 0`, `Set level = 0`, `Init Level`);

    while (queue.length > 0) {
      const size = queue.length;
      addStep(8, `!q.empty()`, `Queue has ${size} elements`, `Queue check`);
      addStep(9, `int size = q.size()`, `Level size is ${size}`, `Size = ${size}`);
      
      result.push([]);

      for (let i = 0; i < size; i++) {
        const curr = queue.shift()!;
        queueElements.shift();

        addStep(13, `curr = q.front(); q.pop()`, `Dequeue ${curr.val}`, `Dequeue ${curr.val}`, curr.id);
        
        result[currentLevel].push(curr.val);
        addStep(16, `result[level].push_back(curr->val)`, `Add ${curr.val} to level ${currentLevel} result`, `Add to result`, curr.id);

        if (curr.left) {
          queue.push(curr.left);
          queueElements.push(curr.left.val);
          addStep(18, `q.push(curr->left)`, `Enqueue left child ${curr.left.val}`, `Enqueue left`, curr.id, null, queue.map(n => n.id));
        }

        if (curr.right) {
          queue.push(curr.right);
          queueElements.push(curr.right.val);
          addStep(19, `q.push(curr->right)`, `Enqueue right child ${curr.right.val}`, `Enqueue right`, curr.id, null, queue.map(n => n.id));
        }

        addStep(12, `for (...)`, `Done processing ${curr.val}`, `Complete ${curr.val}`, null, curr.id);
      }
      
      currentLevel++;
      addStep(21, `level++`, `Level becomes ${currentLevel}`, `Increment level`);
    }

    addStep(23, `Done`, `Traversal Completed`, `Complete`);

    setStates(steps);
    player.play();
  };

  useEffect(() => {
    generateBFS("[10, 5, 15, 3, 7, null, 18]");
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  return (
    <div className="leetcode-layout">
      <TreeAlgorithmLayout
        algorithmId="bfs"
        codeSnippet={treeBFSData.codeExplanation.code}
        onGenerateTree={(config: TreeGenerationConfig) => generateBFS(config.treeArray)}
        onRandomTree={() => {
          const randomArr = Array.from({length: 10}, () => Math.floor(Math.random() * 50)).join(", ");
          generateBFS(`[${randomArr}]`);
        }}
        player={player}
      />
    </div>
  );
};
