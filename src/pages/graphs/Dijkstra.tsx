import React, { useEffect, useState } from 'react';
import { useVisualizationPlayer } from '../../hooks/useVisualizationPlayer';
import { dijkstraData } from '../../data/algorithms/graphs/dijkstra';
import { GraphAlgorithmLayout } from '../../components/graph/GraphAlgorithmLayout';
import { generateRandomGraph } from '../../components/graph/GraphUtils';
import { GraphVisualState, GraphNode, GraphEdge, DebugMemoryEntry, HeapBlock } from '../../components/graph/GraphTypes';
import { GraphGenerationConfig } from '../../components/graph/GraphInputPanel';
import { AlgorithmState } from '../../types/AlgorithmState';

export const Dijkstra: React.FC = () => {
  const [states, setStates] = useState<AlgorithmState<GraphVisualState>[]>([]);
  const player = useVisualizationPlayer(states, 900);

  const generateSteps = (config: GraphGenerationConfig) => {
    const { nodes: initialNodes, edges: initialEdges } = generateRandomGraph(
      config.nodes, config.edges, true, true
    );

    const adj: Record<string, { target: string; weight: number }[]> = {};
    initialNodes.forEach(n => adj[n.id] = []);
    initialEdges.forEach(e => {
      adj[e.source].push({ target: e.target, weight: e.weight || 1 });
    });

    const steps: GraphVisualState[] = [];
    const timeline: string[] = [];
    let currentNodes: GraphNode[] = JSON.parse(JSON.stringify(initialNodes));
    let currentEdges: GraphEdge[] = JSON.parse(JSON.stringify(initialEdges));
    const dist: Record<string, number> = {};
    initialNodes.forEach(n => dist[n.id] = Infinity);
    const pq: { dist: number; node: string }[] = [];

    const addStep = (line: number, expr: string, calc: string, tlMsg?: string) => {
      if (tlMsg) timeline.push(tlMsg);
      const stack: DebugMemoryEntry[] = initialNodes.map(n => ({
        label: `dist[${n.id}]`, value: dist[n.id] === Infinity ? '∞' : String(dist[n.id])
      }));
      const heap: HeapBlock[] = [{
        name: 'PQ (min-heap)', address: '0x4A0',
        values: pq.map(p => `(${p.dist},${p.node})`), reads: [], writes: []
      }];
      steps.push({
        nodes: JSON.parse(JSON.stringify(currentNodes)),
        edges: JSON.parse(JSON.stringify(currentEdges)),
        currentLine: line, expression: expr, calculation: calc,
        stack, heap, timeline: [...timeline],
        currentTimelineIndex: timeline.length - 1
      });
    };

    if (initialNodes.length === 0) return;

    const src = initialNodes[0].id;
    dist[src] = 0;
    pq.push({ dist: 0, node: src });
    currentNodes.find(n => n.id === src)!.distance = 0;
    addStep(3, 'dist[src] = 0;', `Initialize source ${src} with distance 0`, 'Initialization');

    while (pq.length > 0) {
      pq.sort((a, b) => a.dist - b.dist);
      const { dist: d, node: u } = pq.shift()!;

      if (d > dist[u]) {
        addStep(10, `d > dist[u]`, `Skip stale entry (${d} > ${dist[u]})`, `Skip stale ${u}`);
        continue;
      }

      currentNodes.find(n => n.id === u)!.state = 'current';
      addStep(7, `auto [d, u] = pq.top();`, `Extract min: node ${u}, dist ${d}`, `Process ${u}`);

      for (const { target: v, weight: w } of adj[u]) {
        const edge = currentEdges.find(e => e.source === u && e.target === v);
        if (edge) edge.state = 'active';
        addStep(12, `for (auto [v, w] : adj[${u}])`, `Check neighbor ${v}, weight ${w}`);

        const newDist = dist[u] + w;
        if (newDist < dist[v]) {
          dist[v] = newDist;
          currentNodes.find(n => n.id === v)!.distance = newDist;
          currentNodes.find(n => n.id === v)!.state = 'processing';
          if (edge) edge.state = 'relaxed';
          pq.push({ dist: newDist, node: v });
          addStep(14, `dist[${v}] = dist[${u}] + ${w}`, `Relax: ${dist[u]} + ${w} = ${newDist} < ${dist[v] === newDist ? '∞' : dist[v]}`, `Relax ${u}→${v}`);
        } else {
          if (edge) edge.state = 'default';
          addStep(14, `dist[${u}] + ${w} >= dist[${v}]`, `No improvement: ${newDist} >= ${dist[v]}`, `No relax ${u}→${v}`);
        }
      }

      currentNodes.find(n => n.id === u)!.state = 'completed';
      addStep(18, '}', `Finished processing ${u}`);
    }

    addStep(20, '}', 'Dijkstra complete', 'Complete');

    const algorithmStates = steps.map((s, idx) => ({ step: idx, title: s.timeline[s.currentTimelineIndex] || '', description: '', data: s }));
    setStates(algorithmStates);
    if (algorithmStates.length > 0) { player.jumpToStep(0); player.pause(); }
  };

  useEffect(() => {
    generateSteps({ nodes: 6, edges: 8, isDirected: true, isWeighted: true, isConnected: true, isDAG: false });
  }, []);

  return (
    <div className="leetcode-layout">
      <GraphAlgorithmLayout algorithmId="dijkstra" codeSnippet={dijkstraData.codeExplanation.code} onGenerateGraph={generateSteps} player={player} />
    </div>
  );
};
