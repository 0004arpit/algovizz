import React, { useEffect, useState } from 'react';
import { TreeAlgorithmLayout } from '../../components/tree/TreeAlgorithmLayout';
import { TreeGenerationConfig } from '../../components/tree/TreeInputPanel';
import { useVisualizationPlayer } from '../../hooks/useVisualizationPlayer';
import { TreeVisualState } from '../../components/tree/TreeTypes';
import { AlgorithmState } from '../../types/AlgorithmState';
import { lcaData } from '../../data/algorithms/trees/lca';
import { buildTreeLayout, parseTreeArray, TreeNodeData } from '../../utils/treeLayoutUtils';

export const LCA: React.FC = () => {
  const [states, setStates] = useState<AlgorithmState<TreeVisualState>[]>([]);
  const player = useVisualizationPlayer(states, 900);

  const [currentRoot, setCurrentRoot] = useState<TreeNodeData | null>(null);
  const [pVal, setPVal] = useState("5");
  const [qVal, setQVal] = useState("1");

  const generateInitialTree = (treeStr: string) => {
    const root = parseTreeArray(treeStr);
    setCurrentRoot(root);
  };

  useEffect(() => {
    if (!currentRoot) return;

    const steps: AlgorithmState<TreeVisualState>[] = [];
    const timeline: string[] = [];
    let currentNodes = buildTreeLayout(currentRoot).nodes;
    let currentEdges = buildTreeLayout(currentRoot).edges;

    const addStep = (
      line: number,
      expr: string,
      calc: string,
      tlMsg: string,
      activeId: string | null = null,
      returnedNodeId: string | null = null
    ) => {
      let stepNodes: import("../../components/graph/GraphTypes").GraphNode[] = currentNodes.map(n => {
        if (n.id === returnedNodeId) return { ...n, state: 'completed' as const };
        if (n.id === activeId) return { ...n, state: 'current' as const };
        return { ...n, state: 'default' as const };
      });

      // Highlight the target nodes consistently if found
      stepNodes = stepNodes.map(n => {
        if (n.label === pVal || n.label === qVal) {
          if (n.state === 'default') return { ...n, state: 'processing' as const };
        }
        return n;
      });

      const activeNode = activeId ? stepNodes.find(n => n.id === activeId) : null;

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
          { label: 'Target p', value: pVal },
          { label: 'Target q', value: qVal },
          { label: 'Current Node', value: activeNode ? activeNode.label! : 'null' }
        ],
        heap: [],
        timeline: [...timeline],
        currentTimelineIndex: timeline.length - 1
        }
      });
    };

    addStep(1, `lowestCommonAncestor(root, p, q)`, `Start LCA Search`, `Init Search`);

    function lca(node: TreeNodeData | null, parentId: string | null): TreeNodeData | null {
      addStep(2, `root == nullptr || root == p || root == q`, `Checking node ${node ? node.val : 'null'}`, `Visit ${node ? node.val : 'null'}`, node ? node.id : null);
      
      if (!node) return null;
      
      if (node.val === pVal || node.val === qVal) {
        addStep(3, `return root`, `Node ${node.val} matches a target!`, `Target matched ${node.val}`, node.id);
        return node;
      }

      addStep(6, `left = lowestCommonAncestor(...)`, `Traversing left child`, `Traverse Left`, node.id);
      const left = lca(node.left || null, node.id);

      addStep(7, `right = lowestCommonAncestor(...)`, `Traversing right child`, `Traverse Right`, node.id);
      const right = lca(node.right || null, node.id);

      addStep(9, `if (left != nullptr && right != nullptr)`, `Checking results for ${node.val}`, `Check Subtrees`, node.id);
      
      if (left && right) {
        addStep(10, `return root`, `Found LCA! Both subtrees returned non-null.`, `LCA is ${node.val}`, null, node.id);
        return node;
      }

      const res = left ? left : right;
      addStep(13, `return left != nullptr ? left : right`, `Returning ${res ? res.val : 'null'} upwards`, `Return ${res ? res.val : 'null'}`, node.id);
      return res;
    }

    const finalRes = lca(currentRoot, null);
    if (finalRes) {
      addStep(13, `Done`, `Overall LCA is ${finalRes.val}`, `Complete`, null, finalRes.id);
    } else {
      addStep(13, `Done`, `Targets not found in tree`, `Complete`);
    }

    setStates(steps);
    player.reset();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [currentRoot, pVal, qVal]);

  useEffect(() => {
    generateInitialTree("[3, 5, 1, 6, 2, 0, 8, null, null, 7, 4]");
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  return (
    <div className="leetcode-layout">
      <TreeAlgorithmLayout
        algorithmId="lca"
        codeSnippet={lcaData.codeExplanation.code}
        onGenerateTree={(config: TreeGenerationConfig) => generateInitialTree(config.treeArray)}
        onRandomTree={() => {
          const randomArr = Array.from({length: 15}, () => Math.floor(Math.random() * 50)).join(", ");
          generateInitialTree(`[${randomArr}]`);
        }}
        player={player}
        customInputs={[
          { label: 'p =', value: pVal, onChange: setPVal },
          { label: 'q =', value: qVal, onChange: setQVal }
        ]}
      />
    </div>
  );
};
