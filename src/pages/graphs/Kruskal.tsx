import React, { useEffect, useState } from 'react';
import { useVisualizationPlayer } from '../../hooks/useVisualizationPlayer';
import { kruskalData } from '../../data/algorithms/graphs/kruskal';
import { GraphAlgorithmLayout } from '../../components/graph/GraphAlgorithmLayout';
import { generateRandomGraph } from '../../components/graph/GraphUtils';
import { GraphVisualState, GraphNode, GraphEdge, DebugMemoryEntry, HeapBlock } from '../../components/graph/GraphTypes';
import { GraphGenerationConfig } from '../../components/graph/GraphInputPanel';
import { AlgorithmState } from '../../types/AlgorithmState';

export const Kruskal: React.FC = () => {
  const [states, setStates] = useState<AlgorithmState<GraphVisualState>[]>([]);
  const player = useVisualizationPlayer(states, 900);

  const generateSteps = (config: GraphGenerationConfig) => {
    const { nodes: initialNodes, edges: initialEdges } = generateRandomGraph(
      config.nodes, config.edges, false, true
    );

    const steps: GraphVisualState[] = [];
    const timeline: string[] = [];
    
    let currentNodes: GraphNode[] = JSON.parse(JSON.stringify(initialNodes));
    let currentEdges: GraphEdge[] = JSON.parse(JSON.stringify(initialEdges));
    
    const V = initialNodes.length;
    if (V === 0) return;

    const parent: number[] = Array.from({ length: V }, (_, i) => i);
    const rank: number[] = Array(V).fill(0);
    let edges = [...currentEdges];
    
    const addStep = (line: number, expr: string, calc: string, tlMsg?: string, activeEdgeId?: string) => {
      if (tlMsg) timeline.push(tlMsg);
      const stack: DebugMemoryEntry[] = [
        { label: 'Edges Sorted', value: '...' }
      ];
      
      const heap: HeapBlock[] = [
        {
          name: 'parent[]',
          address: '0x100',
          values: parent,
          reads: [], writes: []
        },
        {
          name: 'rank[]',
          address: '0x1A0',
          values: rank,
          reads: [], writes: []
        }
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

    addStep(1, 'sort(edges.begin(), edges.end())', 'Sorting edges by weight', 'Sort Edges');
    edges.sort((a, b) => (a.weight || 0) - (b.weight || 0));

    const find = (i: number): number => {
      if (parent[i] === i) return i;
      return find(parent[i]);
    };

    const union = (i: number, j: number) => {
      let root_i = find(i);
      let root_j = find(j);
      if (root_i !== root_j) {
        if (rank[root_i] < rank[root_j]) {
          parent[root_i] = root_j;
        } else if (rank[root_i] > rank[root_j]) {
          parent[root_j] = root_i;
        } else {
          parent[root_j] = root_i;
          rank[root_i]++;
        }
      }
    };

    for (const e of edges) {
      currentEdges.find(ce => ce.id === e.id)!.state = 'active';
      addStep(6, `for (auto& e : edges)`, `Checking edge ${e.source}-${e.target} (w: ${e.weight})`, `Check Edge ${e.source}-${e.target}`);

      const u = parseInt(e.source);
      const v = parseInt(e.target);
      
      const root_u = find(u);
      const root_v = find(v);

      addStep(7, `find(${u}) != find(${v})`, `root(${u})=${root_u}, root(${v})=${root_v}`);

      if (root_u !== root_v) {
        union(u, v);
        currentEdges.find(ce => ce.id === e.id)!.state = 'mst';
        addStep(8, `unite(${u}, ${v})`, `Merged components`, `Add to MST`);
      } else {
        currentEdges.find(ce => ce.id === e.id)!.state = 'rejected';
        addStep(7, `find(${u}) == find(${v})`, `Cycle detected, discarding edge`, `Discard Edge`);
      }
    }

    addStep(12, 'return mst;', 'Kruskal complete', 'Complete');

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
      edges: 9,
      isDirected: false,
      isWeighted: true,
      isConnected: true,
      isDAG: false
    });
  }, []);

  return (
    <div className="leetcode-layout">
      <GraphAlgorithmLayout 
        algorithmId="kruskal" 
        codeSnippet={kruskalData.codeExplanation.code}
        onGenerateGraph={generateSteps}
        player={player}
      />
    </div>
  );
};
