import React, { useEffect, useState } from 'react';
import { useVisualizationPlayer } from '../../hooks/useVisualizationPlayer';
import { primData } from '../../data/algorithms/graphs/prim';
import { GraphAlgorithmLayout } from '../../components/graph/GraphAlgorithmLayout';
import { generateRandomGraph } from '../../components/graph/GraphUtils';
import { GraphVisualState, GraphNode, GraphEdge, DebugMemoryEntry, HeapBlock } from '../../components/graph/GraphTypes';
import { GraphGenerationConfig } from '../../components/graph/GraphInputPanel';
import { AlgorithmState } from '../../types/AlgorithmState';

export const Prim: React.FC = () => {
  const [states, setStates] = useState<AlgorithmState<GraphVisualState>[]>([]);
  const player = useVisualizationPlayer(states, 900);

  const generateSteps = (config: GraphGenerationConfig) => {
    const { nodes: initialNodes, edges: initialEdges } = generateRandomGraph(
      config.nodes, config.edges, false, true
    );

    const adj: Record<string, { target: string; weight: number }[]> = {};
    initialNodes.forEach(n => adj[n.id] = []);
    initialEdges.forEach(e => {
      adj[e.source].push({ target: e.target, weight: e.weight || 1 });
      adj[e.target].push({ target: e.source, weight: e.weight || 1 });
    });

    const steps: GraphVisualState[] = [];
    const timeline: string[] = [];
    let currentNodes: GraphNode[] = JSON.parse(JSON.stringify(initialNodes));
    let currentEdges: GraphEdge[] = JSON.parse(JSON.stringify(initialEdges));
    
    const V = initialNodes.length;
    if (V === 0) return;

    const key: number[] = Array(V).fill(Infinity);
    const inMST: boolean[] = Array(V).fill(false);
    const parent: number[] = Array(V).fill(-1);
    const pq: { w: number; u: number }[] = [];

    const addStep = (line: number, expr: string, calc: string, tlMsg?: string) => {
      if (tlMsg) timeline.push(tlMsg);
      const stack: DebugMemoryEntry[] = [
        { label: 'MST Nodes', value: String(inMST.filter(Boolean).length) }
      ];
      
      const heap: HeapBlock[] = [
        { name: 'key[]', address: '0x100', values: key.map(k => k === Infinity ? '∞' : String(k)), reads: [], writes: [] },
        { name: 'inMST[]', address: '0x1A0', values: inMST.map(b => b ? 'T' : 'F'), reads: [], writes: [] },
        { name: 'PQ (min-heap)', address: '0x200', values: pq.map(p => `(${p.w},${p.u})`), reads: [], writes: [] }
      ];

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

    const src = 0;
    key[src] = 0;
    pq.push({ w: 0, u: src });
    currentNodes.find(n => n.id === String(src))!.distance = 0;
    
    addStep(7, 'key[0] = 0;', 'Start at vertex 0', 'Initialization');

    while (pq.length > 0) {
      pq.sort((a, b) => a.w - b.w);
      const { w, u } = pq.shift()!;

      if (inMST[u]) {
        addStep(11, 'inMST[u] == true', `Skip node ${u} (already in MST)`);
        continue;
      }

      inMST[u] = true;
      currentNodes.find(n => n.id === String(u))!.state = 'completed';
      
      if (parent[u] !== -1) {
          const e = currentEdges.find(e => (e.source === String(parent[u]) && e.target === String(u)) || (e.target === String(parent[u]) && e.source === String(u)));
          if (e) e.state = 'mst';
      }

      addStep(12, 'inMST[u] = true;', `Include ${u} in MST`, `Add ${u} to MST`);

      for (const edge of adj[String(u)]) {
        const v = parseInt(edge.target);
        const weight = edge.weight;

        addStep(15, 'for (auto [v, w] : adj[u])', `Check neighbor ${v}`);

        if (!inMST[v] && weight < key[v]) {
          key[v] = weight;
          parent[v] = u;
          pq.push({ w: weight, u: v });
          currentNodes.find(n => n.id === String(v))!.distance = weight;
          addStep(17, 'key[v] = w;', `key[${v}] updated to ${weight}`, `Update key of ${v}`);
        }
      }
    }

    addStep(22, '}', 'Prim complete', 'Complete');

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
      nodes: 6,
      edges: 8,
      isDirected: false,
      isWeighted: true,
      isConnected: true,
      isDAG: false
    });
  }, []);

  return (
    <div className="leetcode-layout">
      <GraphAlgorithmLayout 
        algorithmId="prim" 
        codeSnippet={primData.codeExplanation.code}
        onGenerateGraph={generateSteps}
        player={player}
      />
    </div>
  );
};
