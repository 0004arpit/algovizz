import React, { useEffect, useState } from 'react';
import { useVisualizationPlayer } from '../../hooks/useVisualizationPlayer';
import { bellmanFordData } from '../../data/algorithms/graphs/bellmanFord';
import { GraphAlgorithmLayout } from '../../components/graph/GraphAlgorithmLayout';
import { generateRandomGraph } from '../../components/graph/GraphUtils';
import { GraphVisualState, GraphNode, GraphEdge, DebugMemoryEntry, HeapBlock } from '../../components/graph/GraphTypes';
import { GraphGenerationConfig } from '../../components/graph/GraphInputPanel';
import { AlgorithmState } from '../../types/AlgorithmState';

export const BellmanFord: React.FC = () => {
  const [states, setStates] = useState<AlgorithmState<GraphVisualState>[]>([]);
  const player = useVisualizationPlayer(states, 900);

  const generateSteps = (config: GraphGenerationConfig) => {
    const { nodes: initialNodes, edges: initialEdges } = generateRandomGraph(config.nodes, config.edges, true, true);
    const steps: GraphVisualState[] = [];
    const timeline: string[] = [];
    let currentNodes: GraphNode[] = JSON.parse(JSON.stringify(initialNodes));
    let currentEdges: GraphEdge[] = JSON.parse(JSON.stringify(initialEdges));
    const dist: Record<string, number> = {};
    initialNodes.forEach(n => dist[n.id] = Infinity);

    const addStep = (line: number, expr: string, calc: string, tlMsg?: string) => {
      if (tlMsg) timeline.push(tlMsg);
      const stack: DebugMemoryEntry[] = initialNodes.map(n => ({ label: `dist[${n.id}]`, value: dist[n.id] === Infinity ? '∞' : String(dist[n.id]) }));
      steps.push({ nodes: JSON.parse(JSON.stringify(currentNodes)), edges: JSON.parse(JSON.stringify(currentEdges)), currentLine: line, expression: expr, calculation: calc, stack, heap: [], timeline: [...timeline], currentTimelineIndex: timeline.length - 1 });
    };

    if (initialNodes.length === 0) return;
    const src = initialNodes[0].id;
    dist[src] = 0;
    currentNodes.find(n => n.id === src)!.distance = 0;
    addStep(2, 'dist[src] = 0;', `Initialize source ${src}`, 'Initialization');

    const V = initialNodes.length;
    for (let i = 0; i < V - 1; i++) {
      addStep(5, `for (int i = 0; i < V-1; i++)`, `Iteration ${i + 1} of ${V - 1}`, `Iteration ${i + 1}`);
      // Reset edge states
      currentEdges.forEach(e => e.state = 'default');

      for (const edge of initialEdges) {
        const u = edge.source, v = edge.target, w = edge.weight || 1;
        const edgeRef = currentEdges.find(e => e.id === edge.id)!;
        edgeRef.state = 'active';
        currentNodes.find(n => n.id === u)!.state = 'current';
        addStep(7, `dist[${u}] + ${w} < dist[${v}]`, `${dist[u] === Infinity ? '∞' : dist[u]} + ${w} < ${dist[v] === Infinity ? '∞' : dist[v]}?`);

        if (dist[u] !== Infinity && dist[u] + w < dist[v]) {
          dist[v] = dist[u] + w;
          currentNodes.find(n => n.id === v)!.distance = dist[v];
          currentNodes.find(n => n.id === v)!.state = 'processing';
          edgeRef.state = 'relaxed';
          addStep(8, `dist[${v}] = ${dist[u]} + ${w}`, `Relaxed to ${dist[v]}`, `Relax ${u}→${v}`);
        } else {
          edgeRef.state = 'default';
        }
        currentNodes.find(n => n.id === u)!.state = dist[u] !== Infinity ? 'visited' : 'default';
      }
    }

    // Mark all completed
    currentNodes.forEach(n => { if (dist[n.id] !== Infinity) n.state = 'completed'; });
    addStep(15, '}', 'Bellman-Ford complete', 'Complete');

    const algorithmStates = steps.map((s, idx) => ({ step: idx, title: s.timeline[s.currentTimelineIndex] || '', description: '', data: s }));
    setStates(algorithmStates);
    if (algorithmStates.length > 0) { player.jumpToStep(0); player.pause(); }
  };

  useEffect(() => { generateSteps({ nodes: 5, edges: 7, isDirected: true, isWeighted: true, isConnected: true, isDAG: false }); }, []);

  return (
    <div className="leetcode-layout">
      <GraphAlgorithmLayout algorithmId="bellman-ford" codeSnippet={bellmanFordData.codeExplanation.code} onGenerateGraph={generateSteps} player={player} />
    </div>
  );
};
