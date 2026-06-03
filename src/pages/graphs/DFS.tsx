import React, { useEffect, useState } from 'react';
import { useVisualizationPlayer } from '../../hooks/useVisualizationPlayer';
import { dfsData } from '../../data/algorithms/graphs/dfs';
import AlgorithmPageLayout from '../../components/algorithm/AlgorithmPageLayout';
import { GraphAlgorithmLayout } from '../../components/graph/GraphAlgorithmLayout';
import { generateRandomGraph } from '../../components/graph/GraphUtils';
import { GraphVisualState, GraphNode, GraphEdge, DebugMemoryEntry } from '../../components/graph/GraphTypes';
import { GraphGenerationConfig } from '../../components/graph/GraphInputPanel';

import { AlgorithmState } from '../../types/AlgorithmState';

export const DFS: React.FC = () => {
  const [states, setStates] = useState<AlgorithmState<GraphVisualState>[]>([]);
  const player = useVisualizationPlayer(states, 900);

  const generateSteps = (config: GraphGenerationConfig) => {
    const { nodes: initialNodes, edges: initialEdges } = generateRandomGraph(
      config.nodes, config.edges, config.isDirected, config.isWeighted
    );
    
    const adj: Record<string, string[]> = {};
    initialNodes.forEach(n => adj[n.id] = []);
    initialEdges.forEach(e => {
      adj[e.source].push(e.target);
      if (!e.isDirected) adj[e.target].push(e.source);
    });

    const steps: GraphVisualState[] = [];
    const timeline: string[] = [];
    
    let currentNodes: GraphNode[] = JSON.parse(JSON.stringify(initialNodes));
    let currentEdges: GraphEdge[] = JSON.parse(JSON.stringify(initialEdges));
    
    const visited = new Set<string>();
    const callStack: string[] = [];

    const addStep = (
      line: number,
      expr: string,
      calc: string,
      tlMsg?: string
    ) => {
      if (tlMsg) timeline.push(tlMsg);
      
      const stack: DebugMemoryEntry[] = [
        { label: 'Call Stack', value: callStack.length > 0 ? `[${callStack.join(', ')}]` : '[]' },
        { label: 'Visited Set', value: `{${Array.from(visited).join(', ')}}` }
      ];
      
      steps.push({
        nodes: JSON.parse(JSON.stringify(currentNodes)),
        edges: JSON.parse(JSON.stringify(currentEdges)),
        currentLine: line,
        expression: expr,
        calculation: calc,
        stack,
        heap: [], // No heap array used in basic DFS
        timeline: [...timeline],
        currentTimelineIndex: timeline.length - 1,
        dataStructure: {
          type: 'Stack',
          elements: callStack.map(call => call.replace('dfs(', '').replace(')', ''))
        }
      });
    };

    if (initialNodes.length === 0) return;

    addStep(15, 'vector<bool> visited(n, false);', 'Initialize visited array', 'Initialization');
    
    const startNode = currentNodes[0].id;
    
    // Recursive DFS function closure to generate steps
    const runDfs = (u: string) => {
      callStack.push(`dfs(${u})`);
      addStep(1, `dfs(${u})`, `Entering dfs for node ${u}`, `Call dfs(${u})`);
      
      visited.add(u);
      currentNodes.find(n => n.id === u)!.state = 'current';
      addStep(2, `visited[${u}] = true;`, `Mark node ${u} as visited`, `Visit Node ${u}`);
      
      addStep(4, `// Process node ${u}`, `Currently processing node ${u}`);

      for (const v of adj[u]) {
        addStep(6, `for (int v : adj[u])`, `Checking neighbor ${v} of ${u}`);
        
        const edge = currentEdges.find(e => 
          (e.source === u && e.target === v) || 
          (!config.isDirected && e.source === v && e.target === u)
        );
        
        if (edge) edge.state = 'active';
        addStep(7, `!visited[${v}]`, `Is ${v} visited? ${visited.has(v) ? 'Yes' : 'No'}`);
        
        if (!visited.has(v)) {
          if (edge) edge.state = 'mst'; // Tree edge
          addStep(8, `dfs(${v})`, `Going deeper into ${v}`);
          
          currentNodes.find(n => n.id === u)!.state = 'processing';
          
          runDfs(v);
          
          // Returned from recursion
          currentNodes.find(n => n.id === u)!.state = 'backtracking'; // Back to u
          addStep(9, `}`, `Returned to dfs(${u}) from dfs(${v})`, `Backtrack to ${u}`);
          currentNodes.find(n => n.id === u)!.state = 'current';
        } else {
          // Already visited, could be a back edge or cross edge
          if (edge && edge.state !== 'mst') edge.state = 'rejected';
        }
      }

      currentNodes.find(n => n.id === u)!.state = 'completed';
      callStack.pop();
      addStep(11, `}`, `Finished processing node ${u}`);
    };

    addStep(16, `dfs(${startNode}, adj, visited);`, 'Start recursive traversal');
    runDfs(startNode);
    addStep(17, '}', 'DFS complete', 'Complete');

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
      isDirected: false,
      isWeighted: false,
      isConnected: true,
      isDAG: false
    });
  }, []);

  return (
    <div className="leetcode-layout">
      <GraphAlgorithmLayout 
        algorithmId="dfs" 
        codeSnippet={dfsData.codeExplanation.code}
        onGenerateGraph={generateSteps}
        player={player}
      />
    </div>
  );
};
