import React, { useEffect } from 'react';
import { TreeAlgorithmLayout } from '../../components/tree/TreeAlgorithmLayout';
import { TreeGenerationConfig } from '../../components/tree/TreeInputPanel';
import { useVisualizationPlayer } from '../../hooks/useVisualizationPlayer';
import { TreeVisualState } from '../../components/tree/TreeTypes';
import { AlgorithmState } from '../../types/AlgorithmState';
import { useState } from 'react';
import { morrisData } from '../../data/algorithms/trees/morris';
import { buildTreeLayout, parseTreeArray, TreeNodeData } from '../../utils/treeLayoutUtils';
import { GraphEdge } from '../../components/graph/GraphTypes';

export const Morris: React.FC = () => {
  const [states, setStates] = useState<AlgorithmState<TreeVisualState>[]>([]);
  const player = useVisualizationPlayer(states, 900);

  const generateMorris = (treeStr: string) => {
    const root = parseTreeArray(treeStr);
    const { nodes, edges } = buildTreeLayout(root);
    
    const steps: AlgorithmState<TreeVisualState>[] = [];
    const timeline: string[] = [];
    
    let currentNodes = [...nodes];
    let currentEdges = [...edges];
    
    let result: string[] = [];

    const addStep = (
      line: number,
      expr: string,
      calc: string,
      tlMsg: string,
      currId: string | null = null,
      preId: string | null = null
    ) => {
      // Recompute node states
      let stepNodes = currentNodes.map(n => {
        if (n.id === currId) return { ...n, state: 'current' as const };
        if (n.id === preId) return { ...n, state: 'processing' as const };
        if (result.includes(n.label!)) return { ...n, state: 'completed' as const };
        return { ...n, state: 'default' as const };
      });

      const currNode = currId ? stepNodes.find(n => n.id === currId) : null;
      const preNode = preId ? stepNodes.find(n => n.id === preId) : null;
      
      const stackFrame = [
        { label: 'Current (curr)', value: currNode ? currNode.label! : 'null' },
        { label: 'Predecessor (pre)', value: preNode ? preNode.label! : 'null' },
        { label: 'Result', value: `[${result.join(', ')}]` }
      ];

      timeline.push(tlMsg);

      steps.push({
        step: steps.length + 1,
        title: tlMsg || "Step",
        description: calc || "",
        data: {
        nodes: stepNodes,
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

    addStep(1, `morrisInorder(root)`, `Start Morris Traversal`, `Initialization`);
    
    if (!root) {
      addStep(2, `curr = nullptr`, `Tree is empty`, `Return`);
      addStep(24, `Done`, `Traversal Completed`, `Complete`);
      setStates(steps);
      player.play();
      return;
    }

    let curr: TreeNodeData | null = root;
    addStep(2, `curr = root`, `Initialize curr to root`, `Set curr = ${root.val}`, root.id);

    while (curr) {
      addStep(4, `curr != nullptr`, `curr is ${curr.val}`, `Visit ${curr.val}`, curr.id);

      if (!curr.left) {
        addStep(5, `curr->left == nullptr`, `No left child for ${curr.val}`, `No left child`, curr.id);
        
        result.push(curr.val);
        addStep(6, `result.push_back(curr->val)`, `Add ${curr.val} to result`, `Output ${curr.val}`, curr.id);
        
        const nextNode: TreeNodeData | null = curr.right || null;
        addStep(7, `curr = curr->right`, `Move curr to right`, `Move right to ${nextNode ? nextNode.val : 'null'}`, curr.id);
        
        // Actually traverse thread if it exists visually
        const maybeThread = currentEdges.find(e => e.source === curr!.id && e.state === 'thread');
        curr = nextNode;
        // If we traversed a thread, it means we went back to parent. We handle this next.
      } else {
        addStep(8, `curr->left != nullptr`, `Has left child`, `Find predecessor`, curr.id);
        
        let pre: TreeNodeData = curr.left;
        addStep(9, `pre = curr->left`, `Start predecessor at ${pre.val}`, `pre = ${pre.val}`, curr.id, pre.id);

        while (pre.right && pre.right.id !== curr.id) {
          addStep(10, `pre->right != nullptr && pre->right != curr`, `Moving pre right`, `pre moves right`, curr.id, pre.id);
          pre = pre.right;
          addStep(11, `pre = pre->right`, `pre is now ${pre.val}`, `pre = ${pre.val}`, curr.id, pre.id);
        }

        addStep(10, `Loop terminates`, `Found predecessor ${pre.val}`, `Predecessor found`, curr.id, pre.id);

        if (!pre.right) {
          addStep(14, `pre->right == nullptr`, `Thread doesn't exist yet`, `Thread check`, curr.id, pre.id);
          
          // Create thread
          const threadEdge: GraphEdge = {
            id: `thread-${pre.id}-${curr.id}`,
            source: pre.id,
            target: curr.id,
            isDirected: true,
            state: 'thread'
          };
          currentEdges.push(threadEdge);

          addStep(15, `pre->right = curr`, `Create thread from ${pre.val} to ${curr.val}`, `Create Thread`, curr.id, pre.id);
          
          const nextNode = curr.left || null;
          addStep(16, `curr = curr->left`, `Move curr to left`, `Move left to ${nextNode ? nextNode.val : 'null'}`, curr.id, pre.id);
          
          // In actual Morris we modify pre->right, but for simplicity of simulation we just mock the tree shape
          // To make it behave like C++ loop, we manually inject the back pointer
          if (curr) pre.right = curr as any;
          curr = curr ? curr.left || null : null;
        } else {
          // pre.right === curr
          addStep(17, `pre->right == curr`, `Thread exists`, `Thread found`, curr.id, pre.id);
          
          // Remove thread
          currentEdges = currentEdges.filter(e => e.id !== `thread-${pre.id}-${curr!.id}`);
          pre.right = undefined; // unlink in our mock tree
          
          addStep(18, `pre->right = nullptr`, `Remove thread from ${pre.val} to ${curr.val}`, `Remove Thread`, curr.id, pre.id);
          
          result.push(curr.val);
          addStep(19, `result.push_back(curr->val)`, `Add ${curr.val} to result`, `Output ${curr.val}`, curr.id, pre.id);
          
          const nextNode = curr.right || null;
          addStep(20, `curr = curr->right`, `Move curr to right`, `Move right to ${nextNode ? nextNode.val : 'null'}`, curr.id, pre.id);
          curr = curr.right || null;
        }
      }
    }

    addStep(24, `Done`, `Traversal Completed`, `Complete`);

    setStates(steps);
    player.play();
  };

  useEffect(() => {
    generateMorris("[1, 2, 3, 4, 5, 6, 7]");
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  return (
    <div className="leetcode-layout">
      <TreeAlgorithmLayout
        algorithmId="morris"
        codeSnippet={morrisData.codeExplanation.code}
        onGenerateTree={(config: TreeGenerationConfig) => generateMorris(config.treeArray)}
        onRandomTree={() => {
          const randomArr = Array.from({length: 10}, () => Math.floor(Math.random() * 50)).join(", ");
          generateMorris(`[${randomArr}]`);
        }}
        player={player}
      />
    </div>
  );
};
