import React, { useEffect, useState } from 'react';
import { useVisualizationPlayer } from '../../hooks/useVisualizationPlayer';
import { dfsTopologicalSortData } from '../../data/algorithms/graphs/dfsTopologicalSort';
import { GraphAlgorithmLayout } from '../../components/graph/GraphAlgorithmLayout';
import { generateRandomGraph } from '../../components/graph/GraphUtils';
import { GraphVisualState, GraphNode, GraphEdge, DebugMemoryEntry } from '../../components/graph/GraphTypes';
import { GraphGenerationConfig } from '../../components/graph/GraphInputPanel';
import { AlgorithmState } from '../../types/AlgorithmState';

export const DFSTopologicalSort: React.FC = () => {
  const [states, setStates] = useState<AlgorithmState<GraphVisualState>[]>([]);
  const player = useVisualizationPlayer(states, 900);

  const generateSteps = (config: GraphGenerationConfig) => {
    const { nodes: initialNodes, edges: initialEdges } = generateRandomGraph(
      config.nodes, config.edges, true, false
    );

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

    const visited = new Set<string>();
    const stack: string[] = [];
    const callStack: string[] = [];
    
    const addStep = (line: number, expr: string, calc: string, tlMsg?: string) => {
      if (tlMsg) timeline.push(tlMsg);
      const dbgStack: DebugMemoryEntry[] = [
        { label: 'Call Stack', value: callStack.length > 0 ? `[${callStack.join(', ')}]` : '[]' },
        { label: 'Visited', value: `{${Array.from(visited).join(', ')}}` }
      ];

      steps.push({
        nodes: JSON.parse(JSON.stringify(currentNodes)),
        edges: JSON.parse(JSON.stringify(currentEdges)),
        currentLine: line,
        expression: expr,
        calculation: calc,
        stack: dbgStack,
        heap: [],
        timeline: [...timeline],
        currentTimelineIndex: timeline.length - 1,
        dataStructure: {
          type: 'Stack',
          elements: [...stack].reverse() // show top on left
        }
      });
    };

    const dfs = (u: string) => {
      callStack.push(`dfs(${u})`);
      visited.add(u);
      currentNodes.find(n => n.id === u)!.state = 'current';
      
      addStep(2, `visited[${u}] = true;`, `Visiting node ${u}`, `Visit ${u}`);

      for (const v of adj[u]) {
        const edge = currentEdges.find(e => e.source === u && e.target === v);
        if (edge) edge.state = 'active';
        
        addStep(4, `if (!visited[${v}])`, `Checking if neighbor ${v} is visited`);
        
        if (!visited.has(v)) {
          if (edge) edge.state = 'mst';
          currentNodes.find(n => n.id === u)!.state = 'processing';
          dfs(v);
          currentNodes.find(n => n.id === u)!.state = 'current';
          addStep(9, `}`, `Returned to ${u}`, `Backtrack to ${u}`);
        } else {
          if (edge && edge.state !== 'mst') edge.state = 'rejected';
        }
      }

      stack.push(u);
      currentNodes.find(n => n.id === u)!.state = 'completed';
      callStack.pop();
      addStep(6, `st.push(${u});`, `Push ${u} to topological stack`, `Push ${u}`);
    };

    addStep(11, 'vector<bool> visited(V, false);', 'Initialization', 'Initialize');

    for (let i = 0; i < V; i++) {
      if (!visited.has(String(i))) {
        dfs(String(i));
      }
    }

    addStep(19, 'while (!st.empty())', 'DFS complete. Final stack is the topological order.', 'Complete');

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
        algorithmId="dfs-topological-sort" 
        codeSnippet={dfsTopologicalSortData.codeExplanation.code}
        onGenerateGraph={generateSteps}
        player={player}
      />
    </div>
  );
};
