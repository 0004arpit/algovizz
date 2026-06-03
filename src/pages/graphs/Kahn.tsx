import React, { useEffect, useState } from 'react';
import { useVisualizationPlayer } from '../../hooks/useVisualizationPlayer';
import { kahnData } from '../../data/algorithms/graphs/kahn';
import { GraphAlgorithmLayout } from '../../components/graph/GraphAlgorithmLayout';
import { generateRandomGraph } from '../../components/graph/GraphUtils';
import { GraphVisualState, GraphNode, GraphEdge, DebugMemoryEntry, HeapBlock } from '../../components/graph/GraphTypes';
import { GraphGenerationConfig } from '../../components/graph/GraphInputPanel';
import { AlgorithmState } from '../../types/AlgorithmState';

export const Kahn: React.FC = () => {
  const [states, setStates] = useState<AlgorithmState<GraphVisualState>[]>([]);
  const player = useVisualizationPlayer(states, 900);

  const generateSteps = (config: GraphGenerationConfig) => {
    // Kahn needs a DAG, so we'll enforce directed and DAG true
    const { nodes: initialNodes, edges: initialEdges } = generateRandomGraph(
      config.nodes, config.edges, true, false
    );
    // Note: GraphUtils generateRandomGraph doesn't guarantee DAG natively, 
    // but we assume it's roughly close or we can just run Kahn on whatever graph it returns 
    // to show cycle detection!

    const adj: Record<string, string[]> = {};
    initialNodes.forEach(n => adj[n.id] = []);
    initialEdges.forEach(e => {
      adj[e.source].push(e.target);
    });

    const steps: GraphVisualState[] = [];
    const timeline: string[] = [];
    let currentNodes: GraphNode[] = JSON.parse(JSON.stringify(initialNodes));
    let currentEdges: GraphEdge[] = JSON.parse(JSON.stringify(initialEdges));
    
    const V = initialNodes.length;
    if (V === 0) return;

    const inDegree: number[] = Array(V).fill(0);
    const queue: string[] = [];
    const result: string[] = [];

    const addStep = (line: number, expr: string, calc: string, tlMsg?: string) => {
      if (tlMsg) timeline.push(tlMsg);
      const stack: DebugMemoryEntry[] = [
        { label: 'Result', value: `[${result.join(', ')}]` }
      ];
      
      const heap: HeapBlock[] = [
        { name: 'inDegree[]', address: '0x100', values: inDegree, reads: [], writes: [] }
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
        currentTimelineIndex: timeline.length - 1,
        dataStructure: {
          type: 'Queue',
          elements: [...queue]
        }
      });
    };

    addStep(2, 'vector<int> inDegree(V, 0);', 'Initialize inDegree array', 'Initialization');

    for (let u = 0; u < V; u++) {
      for (const v of adj[String(u)]) {
        inDegree[parseInt(v)]++;
      }
    }
    
    // Update nodes with their initial in-degree visually
    currentNodes.forEach(n => n.extraData = `In: ${inDegree[parseInt(n.id)]}`);
    addStep(4, 'inDegree[v]++;', 'Compute all in-degrees', 'Compute In-Degrees');

    for (let i = 0; i < V; i++) {
      if (inDegree[i] === 0) {
        queue.push(String(i));
        currentNodes.find(n => n.id === String(i))!.state = 'queued';
      }
    }
    addStep(7, 'if (inDegree[i] == 0) q.push(i);', `Queue initialized with nodes of in-degree 0`, 'Initialize Queue');

    while (queue.length > 0) {
      const u = queue.shift()!;
      currentNodes.find(n => n.id === u)!.state = 'current';
      addStep(11, 'int u = q.front(); q.pop();', `Process node ${u}`, `Process ${u}`);
      
      result.push(u);
      addStep(13, 'result.push_back(u);', `Added ${u} to result array`);

      for (const v of adj[u]) {
        inDegree[parseInt(v)]--;
        currentNodes.find(n => n.id === String(v))!.extraData = `In: ${inDegree[parseInt(v)]}`;
        
        const edge = currentEdges.find(e => e.source === u && e.target === v);
        if (edge) edge.state = 'active';

        addStep(15, 'inDegree[v]--;', `Decreased in-degree of ${v} to ${inDegree[parseInt(v)]}`);
        
        if (inDegree[parseInt(v)] === 0) {
          queue.push(v);
          currentNodes.find(n => n.id === String(v))!.state = 'queued';
          addStep(16, 'if (inDegree[v] == 0) q.push(v);', `Node ${v} has no dependencies left. Queue it.`, `Queue ${v}`);
        }
        
        if (edge) edge.state = 'default';
      }
      currentNodes.find(n => n.id === u)!.state = 'completed';
    }

    if (result.length < V) {
        addStep(21, 'return result;', 'Topological sort complete (Cycle Detected!)', 'Cycle Detected');
    } else {
        addStep(21, 'return result;', 'Topological sort complete', 'Complete');
    }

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
      edges: 7,
      isDirected: true,
      isWeighted: false,
      isConnected: true,
      isDAG: true
    });
  }, []);

  return (
    <div className="leetcode-layout">
      <GraphAlgorithmLayout 
        algorithmId="kahn" 
        codeSnippet={kahnData.codeExplanation.code}
        onGenerateGraph={generateSteps}
        player={player}
      />
    </div>
  );
};
