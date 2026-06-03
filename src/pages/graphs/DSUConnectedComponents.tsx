import React, { useEffect, useState } from 'react';
import { useVisualizationPlayer } from '../../hooks/useVisualizationPlayer';
import { dsuConnectedComponentsData } from '../../data/algorithms/graphs/dsuConnectedComponents';
import { GraphAlgorithmLayout } from '../../components/graph/GraphAlgorithmLayout';
import { generateRandomGraph } from '../../components/graph/GraphUtils';
import { GraphVisualState, GraphNode, GraphEdge, DebugMemoryEntry, HeapBlock } from '../../components/graph/GraphTypes';
import { GraphGenerationConfig } from '../../components/graph/GraphInputPanel';
import { AlgorithmState } from '../../types/AlgorithmState';

export const DSUConnectedComponents: React.FC = () => {
  const [states, setStates] = useState<AlgorithmState<GraphVisualState>[]>([]);
  const player = useVisualizationPlayer(states, 900);

  const generateSteps = (config: GraphGenerationConfig) => {
    // We explicitly want multiple components to demonstrate disjoint sets well
    const { nodes: initialNodes, edges: initialEdges } = generateRandomGraph(
      config.nodes, config.edges, false, false
    );

    const steps: GraphVisualState[] = [];
    const timeline: string[] = [];
    let currentNodes: GraphNode[] = JSON.parse(JSON.stringify(initialNodes));
    let currentEdges: GraphEdge[] = JSON.parse(JSON.stringify(initialEdges));
    
    const V = initialNodes.length;
    if (V === 0) return;

    const parent: number[] = Array.from({ length: V }, (_, i) => i);
    const rank: number[] = Array(V).fill(0);
    let numComponents = V;
    
    const addStep = (line: number, expr: string, calc: string, tlMsg?: string) => {
      if (tlMsg) timeline.push(tlMsg);
      const stack: DebugMemoryEntry[] = [
        { label: 'Components', value: String(numComponents) }
      ];
      
      const heap: HeapBlock[] = [
        { name: 'parent[]', address: '0x100', values: parent, reads: [], writes: [] },
        { name: 'rank[]', address: '0x1A0', values: rank, reads: [], writes: [] }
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

    const find = (i: number): number => {
      addStep(7, `if (parent[${i}] != ${i})`, `Checking if ${i} is root`);
      if (parent[i] === i) return i;
      
      const root = find(parent[i]);
      parent[i] = root; // path compression
      return root;
    };

    addStep(4, 'iota(parent.begin(), parent.end(), 0);', `Initialize components to ${V}`, 'Initialization');

    for (const e of initialEdges) {
      const u = parseInt(e.source);
      const v = parseInt(e.target);
      
      const edge = currentEdges.find(ce => ce.id === e.id)!;
      edge.state = 'active';
      
      addStep(23, `for (auto [u, v] : edges)`, `Process edge (${u}, ${v})`, `Process Edge (${u}, ${v})`);

      const root_u = find(u);
      const root_v = find(v);

      if (root_u !== root_v) {
        addStep(12, `int px = find(${u}), py = find(${v});`, `Roots: px=${root_u}, py=${root_v}`);
        
        if (rank[root_u] < rank[root_v]) {
          parent[root_u] = root_v;
          addStep(15, `parent[py] = px;`, `Union: Attach ${root_u} to ${root_v}`);
        } else if (rank[root_u] > rank[root_v]) {
          parent[root_v] = root_u;
          addStep(15, `parent[py] = px;`, `Union: Attach ${root_v} to ${root_u}`);
        } else {
          parent[root_v] = root_u;
          rank[root_u]++;
          addStep(16, `rank[px]++;`, `Union: Attach ${root_v} to ${root_u} (Rank increased)`);
        }
        numComponents--;
        edge.state = 'mst';
        addStep(25, `components--;`, `Merged into 1 component. Total remaining: ${numComponents}`, 'Union Success');
      } else {
        addStep(13, `if (px == py) return false;`, `Roots are same (${root_u}), cycle detected`, 'Skip Edge');
        edge.state = 'rejected';
      }
    }

    addStep(27, 'return components;', `Total components: ${numComponents}`, 'Complete');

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
      edges: 5, // Few edges so we might get multiple components
      isDirected: false,
      isWeighted: false,
      isConnected: false, // Explicitly false for DSU to show multiple components
      isDAG: false
    });
  }, []);

  return (
    <div className="leetcode-layout">
      <GraphAlgorithmLayout 
        algorithmId="dsu-connected-components" 
        codeSnippet={dsuConnectedComponentsData.codeExplanation.code}
        onGenerateGraph={generateSteps}
        player={player}
      />
    </div>
  );
};
