import React, { useEffect, useState } from 'react';
import { useVisualizationPlayer } from '../../hooks/useVisualizationPlayer';
import { treeDPData } from '../../data/algorithms/dp/treeDP';
import { DPAlgorithmLayout } from '../../components/dp/DPAlgorithmLayout';
import { DPVisualState, DPGenerationConfig } from '../../components/dp/DPTypes';
import { AlgorithmState } from '../../types/AlgorithmState';

export const TreeDP: React.FC = () => {
  const [states, setStates] = useState<AlgorithmState<DPVisualState>[]>([]);
  const player = useVisualizationPlayer(states, 1500);

  const generateSteps = (config: DPGenerationConfig) => {
    let arrStr = config.inputArray || "-10, 9, 20, null, null, 15, 7";
    let arr = arrStr.split(',').map(s => {
      s = s.trim();
      if (s === 'null' || s === 'n' || s === '') return null;
      const n = parseInt(s);
      return isNaN(n) ? null : n;
    });

    if (arr.length === 0 || arr[0] === null) {
      arr = [-10, 9, 20, null, null, 15, 7];
    }

    const n = arr.length;
    
    // Construct tree nodes and edges for GraphRenderer
    // To make it look like a tree, we can assign x, y coordinates based on depth and position
    const nodes: any[] = [];
    const edges: any[] = [];
    
    // Simple level order coordinate assignment
    const getCoords = (index: number) => {
      const depth = Math.floor(Math.log2(index + 1));
      const posInLevel = index - (Math.pow(2, depth) - 1);
      const totalInLevel = Math.pow(2, depth);
      const x = 50 + (posInLevel - totalInLevel / 2 + 0.5) * (800 / totalInLevel);
      const y = 50 + depth * 100;
      return { x, y };
    };

    for (let i = 0; i < n; i++) {
      if (arr[i] !== null) {
        const coords = getCoords(i);
        nodes.push({
          id: String(i),
          label: String(arr[i]),
          x: coords.x,
          y: coords.y,
          className: 'node-default'
        });
        
        // Add edge to parent
        if (i > 0) {
          const parentIndex = Math.floor((i - 1) / 2);
          if (arr[parentIndex] !== null) {
            edges.push({
              id: `${parentIndex}-${i}`,
              source: String(parentIndex),
              target: String(i)
            });
          }
        }
      }
    }

    const steps: DPVisualState[] = [];
    const timeline: string[] = [];
    
    let globalMax = -Infinity;

    const addStep = (line: number, expr: string, calc: string, tlMsg: string, currentNodeId: string | null = null, activeNodes: string[] = [], activeEdges: string[] = []) => {
      if (tlMsg) timeline.push(tlMsg);
      
      const currentNodes = nodes.map(node => ({
        ...node,
        className: node.id === currentNodeId ? 'node-active' : (activeNodes.includes(node.id) ? 'node-visited' : 'node-default')
      }));

      const currentEdges = edges.map(edge => ({
        ...edge,
        className: activeEdges.includes(edge.id) ? 'edge-active' : ''
      }));

      steps.push({
        currentLine: line,
        expression: expr,
        calculation: calc,
        stack: [
          { label: 'globalMax', value: globalMax === -Infinity ? '-INF' : String(globalMax) },
        ],
        heap: [], // No array to show in heap, just the graph
        timeline: [...timeline],
        currentTimelineIndex: timeline.length - 1,
        graphData: {
          nodes: currentNodes,
          edges: currentEdges
        },
        inputs: [
          { label: 'Tree Array', value: JSON.stringify(arr) }
        ]
      });
    };

    addStep(4, `globalMax = INT_MIN;`, `globalMax = -INF`, `Initialize globalMax`);
    addStep(5, `dfs(root);`, `Call dfs on root`, `Start DFS`);

    // Helper for DFS
    const dfs = (index: number): number => {
      if (index >= n || arr[index] === null) {
        // We won't add a visual step for null nodes unless requested, to keep it clean.
        return 0;
      }
      
      const val = arr[index]!;
      const nodeId = String(index);
      
      addStep(9, `int dfs(TreeNode* node)`, `Visit node ${val}`, `Visiting node ${val}`, nodeId);
      
      const leftIdx = 2 * index + 1;
      const rightIdx = 2 * index + 2;
      
      addStep(12, `int left = max(0, dfs(node->left));`, `Call dfs on left child of ${val}`, `Going left from ${val}`, nodeId);
      let left = dfs(leftIdx);
      left = Math.max(0, left);
      addStep(12, `int left = max(0, dfs(node->left));`, `left of ${val} is max(0, ${left}) = ${left}`, `Left of ${val} returns ${left}`, nodeId, leftIdx < n && arr[leftIdx] !== null ? [String(leftIdx)] : []);
      
      addStep(13, `int right = max(0, dfs(node->right));`, `Call dfs on right child of ${val}`, `Going right from ${val}`, nodeId);
      let right = dfs(rightIdx);
      right = Math.max(0, right);
      addStep(13, `int right = max(0, dfs(node->right));`, `right of ${val} is max(0, ${right}) = ${right}`, `Right of ${val} returns ${right}`, nodeId, rightIdx < n && arr[rightIdx] !== null ? [String(rightIdx)] : []);
      
      const curMax = val + left + right;
      const oldGlobalMax = globalMax;
      globalMax = Math.max(globalMax, curMax);
      
      addStep(15, `globalMax = max(globalMax, node->val + left + right);`, `max(${oldGlobalMax === -Infinity ? '-INF' : oldGlobalMax}, ${val} + ${left} + ${right}) = ${globalMax}`, `Update globalMax to ${globalMax}`, nodeId);
      
      const returnVal = val + Math.max(left, right);
      addStep(17, `return node->val + max(left, right);`, `return ${val} + max(${left}, ${right}) = ${returnVal}`, `Node ${val} returns ${returnVal} to parent`, nodeId);
      
      return returnVal;
    };

    if (arr.length > 0 && arr[0] !== null) {
      dfs(0);
    }

    addStep(6, `return globalMax;`, `return ${globalMax}`, `Return final answer`, null);

    const algorithmStates: AlgorithmState<DPVisualState>[] = steps.map((s, idx) => ({
      step: idx,
      title: s.timeline[s.currentTimelineIndex] || '',
      description: '',
      data: s
    }));

    setStates(algorithmStates);
    if (algorithmStates.length > 0) {
      player.jumpToStep(0);
      player.pause();
    }
  };

  useEffect(() => {
    generateSteps({});
  }, []);

  return (
    <div className="leetcode-layout">
      <DPAlgorithmLayout
        algorithmId="max-path-sum"
        codeSnippet={treeDPData.codeExplanation.code}
        onGenerate={generateSteps}
        player={player}
        requiresArray={true}
      />
    </div>
  );
};
