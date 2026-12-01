import React, { useEffect, useState } from 'react';
import { useVisualizationPlayer } from '../../hooks/useVisualizationPlayer';
import { bitmaskDPData } from '../../data/algorithms/dp/bitmaskDP';
import { DPAlgorithmLayout } from '../../components/dp/DPAlgorithmLayout';
import { DPVisualState, DPGenerationConfig } from '../../components/dp/DPTypes';
import { AlgorithmState } from '../../types/AlgorithmState';
import type { GraphEdge, GraphNode } from '../../components/graph/GraphTypes';

export const BitmaskDP: React.FC = () => {
  const [states, setStates] = useState<AlgorithmState<DPVisualState>[]>([]);
  const player = useVisualizationPlayer(states, 900);

  const generateSteps = (config: DPGenerationConfig) => {
    // Default distances for 4 cities
    let dist = [
      [0, 10, 15, 20],
      [10, 0, 35, 25],
      [15, 35, 0, 30],
      [20, 25, 30, 0]
    ];

    if (config.inputArray) {
      try {
        const parsed = JSON.parse(config.inputArray);
        if (Array.isArray(parsed) && parsed.length > 0 && Array.isArray(parsed[0])) {
          dist = parsed;
        } else {
          const nums = config.inputArray.split(',').map(s => parseInt(s.trim())).filter(n => !isNaN(n));
          const size = Math.floor(Math.sqrt(nums.length));
          if (size * size === nums.length && size > 1) {
            const newDist = [];
            for (let i = 0; i < size; i++) {
              newDist.push(nums.slice(i * size, (i + 1) * size));
            }
            dist = newDist;
          }
        }
      } catch (e) {
        const nums = config.inputArray.split(',').map(s => parseInt(s.trim())).filter(n => !isNaN(n));
        const size = Math.floor(Math.sqrt(nums.length));
        if (size * size === nums.length && size > 1) {
          const newDist = [];
          for (let i = 0; i < size; i++) {
            newDist.push(nums.slice(i * size, (i + 1) * size));
          }
          dist = newDist;
        }
      }
    }
    
    const n = dist.length;
    
    // Set up Graph nodes and edges
    const nodes: (Pick<GraphNode, 'id' | 'label' | 'x' | 'y'> & { className: string })[] = [];
    const radius = 180;
    const centerX = 300;
    const centerY = 250;
    
    for (let i = 0; i < n; i++) {
      const angle = (i / n) * 2 * Math.PI - Math.PI / 2;
      nodes.push({ 
        id: String(i), 
        label: `City ${i}`, 
        x: centerX + radius * Math.cos(angle), 
        y: centerY + radius * Math.sin(angle), 
        className: 'node-default' 
      });
    }
    
    const baseEdges: (Pick<GraphEdge, 'id' | 'source' | 'target' | 'label'> & { className: string })[] = [];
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
        state: activeNodes.includes(node.id) ? (node.id === String(activeJ) ? 'active' : 'relaxed') : 'default'
      }));

      const currentEdges = baseEdges.map(edge => ({
        ...edge,
        state: activeEdges.includes(edge.id) ? 'active' : 'default',
        isDirected: true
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
        grid2d: {
          name: 'DP Table (Masks x End City)',
          rows: Array.from({length: 1<<n}, (_, idx) => `Mask ${idx.toString(2).padStart(n, '0')}`),
          cols: Array.from({length: n}, (_, idx) => `City ${idx}`),
          values: dpStr.map(r => [...r]),
          activeCell: activeMask !== undefined ? { r: activeMask, c: activeJ !== undefined ? activeJ : (activeI !== undefined ? activeI : 0) } : undefined,
          compareCells: activeMask !== undefined && activeJ !== undefined && activeI !== undefined ? [{ r: activeMask ^ (1 << activeJ), c: activeI }] : []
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

  const handleRandomize = (): Partial<DPGenerationConfig> => {
    const n = Math.floor(Math.random() * 3) + 3; // 3 to 5 cities
    const newDist = Array(n).fill(0).map(() => Array(n).fill(0));
    for (let i = 0; i < n; i++) {
      for (let j = i + 1; j < n; j++) {
        const d = Math.floor(Math.random() * 40) + 10;
        newDist[i][j] = d;
        newDist[j][i] = d;
      }
    }
    return { inputArray: JSON.stringify(newDist) };
  };

  return (
    <div className="leetcode-layout">
      <DPAlgorithmLayout
        algorithmId="bitmask-dp"
        codeSnippet={bitmaskDPData.codeExplanation.code}
        onGenerate={generateSteps}
        onRandomize={handleRandomize}
        player={player}
        requiresArray={true}
      />
    </div>
  );
};
