import React, { useEffect, useState, useRef } from 'react';
import { TreeAlgorithmLayout } from '../../components/tree/TreeAlgorithmLayout';
import { TreeGenerationConfig } from '../../components/tree/TreeInputPanel';
import { useVisualizationPlayer } from '../../hooks/useVisualizationPlayer';
import { TreeVisualState } from '../../components/tree/TreeTypes';
import { AlgorithmState } from '../../types/AlgorithmState';
import { bstData } from '../../data/algorithms/trees/bst';
import { buildTreeLayout, parseTreeArray, TreeNodeData } from '../../utils/treeLayoutUtils';

export const BST: React.FC = () => {
  const [states, setStates] = useState<AlgorithmState<TreeVisualState>[]>([]);
  const player = useVisualizationPlayer(states, 900);

  const [currentRoot, setCurrentRoot] = useState<TreeNodeData | null>(null);
  const nodeIdCounter = useRef(100); // To ensure unique IDs on insert

  // Show a static representation when no operation is actively playing
  const showStaticTree = (root: TreeNodeData | null) => {
    const { nodes, edges } = buildTreeLayout(root);
    setStates([{ step: 1, title: 'Ready', description: 'Waiting for operation', data: {
      nodes,
      edges,
      currentLine: 1,
      expression: 'Waiting for operation',
      calculation: '',
      stack: [],
      heap: [],
      timeline: ['Ready'],
      currentTimelineIndex: 0
    } }]);
    player.reset();
  };

  const generateInitialTree = (treeStr: string) => {
    const root = parseTreeArray(treeStr);
    setCurrentRoot(root);
    showStaticTree(root);
  };

  const handleSearch = (valStr: string) => {
    const target = parseInt(valStr);
    if (isNaN(target)) return;

    const steps: AlgorithmState<TreeVisualState>[] = [];
    const timeline: string[] = [];
    let currentNodes = buildTreeLayout(currentRoot).nodes;
    let currentEdges = buildTreeLayout(currentRoot).edges;

    const addStep = (line: number, expr: string, calc: string, tlMsg: string, activeNodeId: string | null = null, foundNodeId: string | null = null) => {
      let stepNodes = currentNodes.map(n => {
        if (n.id === foundNodeId) return { ...n, state: 'completed' as const };
        if (n.id === activeNodeId) return { ...n, state: 'current' as const };
        return { ...n, state: 'default' as const };
      });

      const activeNode = activeNodeId ? stepNodes.find(n => n.id === activeNodeId) : null;

      timeline.push(tlMsg);
      steps.push({
        step: steps.length + 1,
        title: tlMsg || "Step",
        description: calc || "",
        data: {
        nodes: stepNodes,
        edges: currentEdges,
        currentLine: line,
        expression: expr,
        calculation: calc,
        stack: [
          { label: 'Target', value: String(target) },
          { label: 'Current Node', value: activeNode ? activeNode.label! : 'null' }
        ],
        heap: [],
        timeline: [...timeline],
        currentTimelineIndex: timeline.length - 1
        }
      });
    };

    addStep(1, `search(root, ${target})`, `Start search for ${target}`, `Initialization`);

    let curr = currentRoot;
    while (curr) {
      addStep(2, `curr != nullptr`, `Node is ${curr.val}`, `Visit ${curr.val}`, curr.id);
      
      const val = parseInt(curr.val);
      if (val === target) {
        addStep(3, `curr->val == target`, `Found ${target}!`, `Target Found`, null, curr.id);
        break;
      } else if (target < val) {
        addStep(6, `target < curr->val`, `${target} < ${val}, moving left`, `Move Left`, curr.id);
        curr = curr.left || null;
      } else {
        addStep(8, `target > curr->val`, `${target} > ${val}, moving right`, `Move Right`, curr.id);
        curr = curr.right || null;
      }
    }

    if (!curr) {
      addStep(12, `return nullptr`, `Target ${target} not found`, `Not Found`);
    }

    setStates(steps);
    player.play();
  };

  const handleInsert = (valStr: string) => {
    const target = parseInt(valStr);
    if (isNaN(target)) return;

    // We will deep clone the tree to keep state immutable across steps
    const cloneTree = (node: TreeNodeData | null): TreeNodeData | null => {
      if (!node) return null;
      return { ...node, left: cloneTree(node.left || null), right: cloneTree(node.right || null) };
    };

    let simulatedRoot = cloneTree(currentRoot);
    const steps: AlgorithmState<TreeVisualState>[] = [];
    const timeline: string[] = [];

    const addStep = (line: number, expr: string, calc: string, tlMsg: string, activeId: string | null, activeRoot: TreeNodeData | null) => {
      const { nodes, edges } = buildTreeLayout(activeRoot);
      const stepNodes = nodes.map(n => n.id === activeId ? { ...n, state: 'current' as const } : n);
      const activeNode = activeId ? stepNodes.find(n => n.id === activeId) : null;

      timeline.push(tlMsg);
      steps.push({
        step: steps.length + 1,
        title: tlMsg || "Step",
        description: calc || "",
        data: {
        nodes: stepNodes,
        edges: edges,
        currentLine: line,
        expression: expr,
        calculation: calc,
        stack: [
          { label: 'Value to Insert', value: String(target) },
          { label: 'Current Node', value: activeNode ? activeNode.label! : 'null' }
        ],
        heap: [],
        timeline: [...timeline],
        currentTimelineIndex: timeline.length - 1
        }
      });
    };

    addStep(1, `insert(root, ${target})`, `Start insertion`, `Init Insert`, null, simulatedRoot);

    if (!simulatedRoot) {
      const newNode: TreeNodeData = { id: `node-i-${nodeIdCounter.current++}`, val: String(target) };
      simulatedRoot = newNode;
      addStep(2, `root == nullptr`, `Tree is empty, creating root`, `Create Root`, newNode.id, simulatedRoot);
      setCurrentRoot(simulatedRoot);
      setStates(steps);
      player.play();
      return;
    }

    let curr: TreeNodeData | null = simulatedRoot;
    let parent: TreeNodeData | null = null;
    let isLeft = false;

    while (curr) {
      addStep(6, `val < root->val?`, `Comparing ${target} with ${curr.val}`, `Compare ${target} & ${curr.val}`, curr.id, simulatedRoot);
      parent = curr;
      const val = parseInt(curr.val);
      if (target < val) {
        addStep(7, `root->left = insert(...)`, `Moving left`, `Traverse Left`, curr.id, simulatedRoot);
        curr = curr.left || null;
        isLeft = true;
      } else {
        addStep(9, `root->right = insert(...)`, `Moving right`, `Traverse Right`, curr.id, simulatedRoot);
        curr = curr.right || null;
        isLeft = false;
      }
    }

    const newNode: TreeNodeData = { id: `node-i-${nodeIdCounter.current++}`, val: String(target) };
    if (parent) {
      if (isLeft) parent.left = newNode;
      else parent.right = newNode;
    }

    addStep(3, `return new TreeNode(val)`, `Inserted ${target}`, `Insert Complete`, newNode.id, simulatedRoot);

    setCurrentRoot(simulatedRoot);
    setStates(steps);
    player.play();
  };

  useEffect(() => {
    generateInitialTree("[10, 5, 15, 3, 7, null, 18]");
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  return (
    <div className="leetcode-layout">
      <TreeAlgorithmLayout
        algorithmId="bst"
        codeSnippet={bstData.codeExplanation.code}
        onGenerateTree={(config: TreeGenerationConfig) => generateInitialTree(config.treeArray)}
        onRandomTree={() => {
          // Generate a random valid BST array
          const generateRandomBSTArray = () => {
            const rootVal = Math.floor(Math.random() * 20) + 10;
            return `[${rootVal}, ${rootVal - 5}, ${rootVal + 5}, ${rootVal - 8}, ${rootVal - 2}, ${rootVal + 2}, ${rootVal + 8}]`;
          };
          generateInitialTree(generateRandomBSTArray());
        }}
        player={player}
        customActions={[
          { label: 'Search', onClick: handleSearch, requiresInput: true },
          { label: 'Insert', onClick: handleInsert, requiresInput: true }
        ]}
      />
    </div>
  );
};
