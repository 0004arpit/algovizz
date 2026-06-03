import React, { useEffect, useState } from 'react';
import { useVisualizationPlayer } from '../../hooks/useVisualizationPlayer';
import { bitmaskDPData } from '../../data/algorithms/dp/bitmaskDP';
import { DPAlgorithmLayout } from '../../components/dp/DPAlgorithmLayout';
import { DPVisualState, DPGenerationConfig } from '../../components/dp/DPTypes';
import { AlgorithmState } from '../../types/AlgorithmState';

export const BitmaskDP: React.FC = () => {
  const [states, setStates] = useState<AlgorithmState<DPVisualState>[]>([]);
  const player = useVisualizationPlayer(states, 900);

  const generateSteps = (config: DPGenerationConfig) => {
    // Default distances for 4 cities
    const dist = [
      [0, 10, 15, 20],
      [10, 0, 35, 25],
      [15, 35, 0, 30],
      [20, 25, 30, 0]
    ];
    
    const n = dist.length;
    
    // Set up Graph nodes and edges for 4 cities
    const nodes = [
      { id: '0', label: 'City 0', x: 200, y: 50, className: 'node-default' },
      { id: '1', label: 'City 1', x: 400, y: 150, className: 'node-default' },
      { id: '2', label: 'City 2', x: 200, y: 250, className: 'node-default' },
      { id: '3', label: 'City 3', x: 50, y: 150, className: 'node-default' },
    ];
    
    const baseEdges: any[] = [];
    for (let i = 0; i < n; i++) {
      for (let j = i + 1; j < n; j++) {
        baseEdges.push({
          id: `${i}-${j}`,
          source: String(i),
          target: String(j),
          label: String(dist[i][j]),
          className: 'edge-default'
        });
      }
    }

    const VISITED_ALL = (1 << n) - 1;
    const steps: DPVisualState[] = [];
    const timeline: string[] = [];
    
    // DP array for string display
    const dpStr: string[][] = Array(1 << n).fill(null).map(() => Array(n).fill("\u221E"));
    const dpNum: number[][] = Array(1 << n).fill(null).map(() => Array(n).fill(Infinity));

    const addStep = (line: number, expr: string, calc: string, tlMsg: string, activeMask?: number, activeI?: number, activeJ?: number) => {
      if (tlMsg) timeline.push(tlMsg);
      
      const flatDp = dpStr.flat();

      const activeNodes: string[] = [];
      if (activeMask !== undefined) {
        for (let idx = 0; idx < n; idx++) {
          if (activeMask & (1 << idx)) {
            activeNodes.push(String(idx));
          }
        }
      }

      const activeEdges: string[] = [];
      if (activeI !== undefined && activeJ !== undefined) {
        const edgeId1 = `${activeI}-${activeJ}`;
        const edgeId2 = `${activeJ}-${activeI}`;
        activeEdges.push(edgeId1, edgeId2);
      }

      const currentNodes = nodes.map(node => ({
        ...node,
        className: activeNodes.includes(node.id) ? (node.id === String(activeJ) ? 'node-active' : 'node-visited') : 'node-default'
      }));

      const currentEdges = baseEdges.map(edge => ({
        ...edge,
        className: activeEdges.includes(edge.id) ? 'edge-active' : 'edge-default'
      }));

      steps.push({
        currentLine: line,
        expression: expr,
        calculation: calc,
        stack: [
          { label: 'n', value: String(n) },
          { label: 'mask', value: activeMask !== undefined ? `${activeMask.toString(2).padStart(n, '0')} (${activeMask})` : '-' },
          { label: 'i', value: activeI !== undefined ? String(activeI) : '-' },
          { label: 'j', value: activeJ !== undefined ? String(activeJ) : '-' },
        ],
        heap: [
          { name: 'dp[][]', address: '0x300', values: flatDp, reads: [], writes: activeMask !== undefined && activeJ !== undefined ? [activeMask * n + activeJ] : [] }
        ],
        timeline: [...timeline],
        currentTimelineIndex: timeline.length - 1,
        graphData: {
          nodes: currentNodes,
          edges: currentEdges
        },
        inputs: [
          { label: 'Cities', value: String(n) }
        ]
      });
    };

    addStep(2, `int n = dist.size();`, `n = ${n}`, `Initialize variables`);
    addStep(4, `vector<vector<int>> dp(1 << n, vector<int>(n, INT_MAX / 2));`, `Create ${1<<n}x${n} DP table`, `Initialize DP`);

    dpNum[1][0] = 0;
    dpStr[1][0] = "0";
    addStep(7, `dp[1][0] = 0;`, `Start at city 0`, `Base case initialized`, 1, 0, undefined);

    for (let mask = 1; mask < (1 << n); mask++) {
      for (let i = 0; i < n; i++) {
        if (mask & (1 << i)) {
          for (let j = 0; j < n; j++) {
            if (!(mask & (1 << j))) {
              const nextMask = mask | (1 << j);
              const cost = dpNum[mask][i] + dist[i][j];
              
              if (cost < dpNum[nextMask][j]) {
                dpNum[nextMask][j] = cost;
                dpStr[nextMask][j] = String(cost);
                addStep(17, `dp[nextMask][j] = min(..., dp[mask][i] + dist[i][j]);`, `dp[${nextMask.toString(2).padStart(n, '0')}][${j}] = ${dpNum[mask][i]} + ${dist[i][j]} = ${cost}`, `Travel from ${i} to ${j}`, nextMask, i, j);
              }
            }
          }
        }
      }
    }

    let minCost = Infinity;
    addStep(25, `int minCost = INT_MAX;`, `minCost = INF`, `Find minimum cycle cost`);

    for (let i = 1; i < n; i++) {
      const cycleCost = dpNum[VISITED_ALL][i] + dist[i][0];
      if (cycleCost < minCost) {
        minCost = cycleCost;
        addStep(27, `minCost = min(minCost, dp[VISITED_ALL][${i}] + dist[${i}][0]);`, `minCost = min(INF, ${dpNum[VISITED_ALL][i]} + ${dist[i][0]}) = ${minCost}`, `Check returning from ${i} to 0`, VISITED_ALL, i, 0);
      }
    }

    addStep(30, `return minCost;`, `return ${minCost}`, `Return final optimal cost`);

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
        algorithmId="tsp"
        codeSnippet={bitmaskDPData.codeExplanation.code}
        onGenerate={generateSteps}
        player={player}
        requiresArray={false}
      />
    </div>
  );
};
