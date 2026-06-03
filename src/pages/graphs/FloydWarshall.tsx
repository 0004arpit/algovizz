import React, { useEffect, useState } from 'react';
import { useVisualizationPlayer } from '../../hooks/useVisualizationPlayer';
import { floydWarshallData } from '../../data/algorithms/graphs/floydWarshall';
import { GraphAlgorithmLayout } from '../../components/graph/GraphAlgorithmLayout';
import { generateRandomGraph } from '../../components/graph/GraphUtils';
import { GraphVisualState, GraphNode, GraphEdge, DebugMemoryEntry, HeapBlock } from '../../components/graph/GraphTypes';
import { GraphGenerationConfig } from '../../components/graph/GraphInputPanel';
import { AlgorithmState } from '../../types/AlgorithmState';

export const FloydWarshall: React.FC = () => {
  const [states, setStates] = useState<AlgorithmState<GraphVisualState>[]>([]);
  const player = useVisualizationPlayer(states, 900);

  const generateSteps = (config: GraphGenerationConfig) => {
    // Keep node count small for Floyd-Warshall to avoid too many steps
    const numNodes = Math.min(config.nodes, 4);
    const { nodes: initialNodes, edges: initialEdges } = generateRandomGraph(
      numNodes, config.edges, true, true
    );

    const steps: GraphVisualState[] = [];
    const timeline: string[] = [];
    let currentNodes: GraphNode[] = JSON.parse(JSON.stringify(initialNodes));
    let currentEdges: GraphEdge[] = JSON.parse(JSON.stringify(initialEdges));
    
    const V = initialNodes.length;
    const dist: number[][] = Array.from({ length: V }, () => Array(V).fill(Infinity));
    
    for (let i = 0; i < V; i++) dist[i][i] = 0;
    initialEdges.forEach(e => {
        const u = parseInt(e.source);
        const v = parseInt(e.target);
        if(!isNaN(u) && !isNaN(v) && u < V && v < V) {
             dist[u][v] = e.weight || 1;
             if(!config.isDirected) {
                 dist[v][u] = e.weight || 1;
             }
        }
    });

    const formatDist = (val: number) => val === Infinity ? '∞' : String(val);

    const addStep = (line: number, expr: string, calc: string, tlMsg?: string, k: number = -1, i: number = -1, j: number = -1) => {
      if (tlMsg) timeline.push(tlMsg);
      const stack: DebugMemoryEntry[] = [
        { label: 'k', value: k !== -1 ? String(k) : '-' },
        { label: 'i', value: i !== -1 ? String(i) : '-' },
        { label: 'j', value: j !== -1 ? String(j) : '-' }
      ];
      
      const heap: HeapBlock[] = dist.map((row, rIdx) => ({
        name: `dist[${rIdx}]`,
        address: `0x${(1000 + rIdx * 16).toString(16).toUpperCase()}`,
        values: row.map(formatDist),
        reads: (i === rIdx && j !== -1) ? [j] : [],
        writes: [] // Will set writes separately if needed
      }));

      steps.push({
        nodes: JSON.parse(JSON.stringify(currentNodes)),
        edges: JSON.parse(JSON.stringify(currentEdges)),
        currentLine: line,
        expression: expr,
        calculation: calc,
        stack,
        heap,
        timeline: [...timeline],
        currentTimelineIndex: timeline.length - 1
      });
    };

    if (V === 0) return;

    addStep(1, 'floydWarshall(dist, V)', `Initialize dist matrix`, 'Initialization');

    for (let k = 0; k < V; k++) {
      currentNodes.forEach(n => n.state = 'default');
      currentNodes.find(n => n.id === String(k))!.state = 'completed'; // k is intermediate
      addStep(2, `for (int k = 0; k < V; k++)`, `k = ${k}`, `Intermediate k=${k}`, k);

      for (let i = 0; i < V; i++) {
        currentNodes.forEach(n => {
           if (n.id !== String(k)) n.state = 'default';
        });
        currentNodes.find(n => n.id === String(i))!.state = 'current'; // i is source
        addStep(3, `for (int i = 0; i < V; i++)`, `i = ${i}`, `Source i=${i}`, k, i);

        for (let j = 0; j < V; j++) {
          currentNodes.find(n => n.id === String(j))!.state = 'processing'; // j is dest
          
          const d_ik = dist[i][k];
          const d_kj = dist[k][j];
          const d_ij = dist[i][j];

          let expr = `dist[${i}][${k}] + dist[${k}][${j}] < dist[${i}][${j}]`;
          let calc = `${formatDist(d_ik)} + ${formatDist(d_kj)} < ${formatDist(d_ij)}`;
          
          addStep(6, expr, calc, `Check path ${i}→${k}→${j}`, k, i, j);

          if (d_ik !== Infinity && d_kj !== Infinity) {
            if (d_ik + d_kj < d_ij) {
              dist[i][j] = d_ik + d_kj;
              
              const step = steps[steps.length - 1];
              if (step && step.heap[i]) {
                step.heap[i].writes = [j];
              }
              addStep(7, `dist[${i}][${j}] = dist[${i}][${k}] + dist[${k}][${j}]`, `Update: ${formatDist(dist[i][j])}`, `Relax ${i}→${j} via ${k}`, k, i, j);
            }
          }
          currentNodes.find(n => n.id === String(j))!.state = 'default';
        }
      }
    }

    currentNodes.forEach(n => n.state = 'default');
    addStep(11, '}', 'Floyd-Warshall complete', 'Complete');

    const algorithmStates: AlgorithmState<GraphVisualState>[] = steps.map((s, idx) => ({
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
    generateSteps({
      nodes: 4,
      edges: 5,
      isDirected: true,
      isWeighted: true,
      isConnected: true,
      isDAG: false
    });
  }, []);

  return (
    <div className="leetcode-layout">
      <GraphAlgorithmLayout 
        algorithmId="floyd-warshall" 
        codeSnippet={floydWarshallData.codeExplanation.code}
        onGenerateGraph={generateSteps}
        player={player}
      />
    </div>
  );
};
