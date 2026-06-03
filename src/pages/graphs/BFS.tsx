import React, { useEffect, useState } from 'react';
import { useVisualizationPlayer } from '../../hooks/useVisualizationPlayer';
import { bfsData } from '../../data/algorithms/graphs/bfs';
import AlgorithmPageLayout from '../../components/algorithm/AlgorithmPageLayout';
import { GraphAlgorithmLayout } from '../../components/graph/GraphAlgorithmLayout';
import { generateRandomGraph } from '../../components/graph/GraphUtils';
import { GraphVisualState, GraphNode, GraphEdge, DebugMemoryEntry, HeapBlock } from '../../components/graph/GraphTypes';
import { GraphGenerationConfig } from '../../components/graph/GraphInputPanel';

import { AlgorithmState } from '../../types/AlgorithmState';

export const BFS: React.FC = () => {
  const [states, setStates] = useState<AlgorithmState<GraphVisualState>[]>([]);
  const player = useVisualizationPlayer(states, 900);

  const generateSteps = (config: GraphGenerationConfig) => {
    const { nodes: initialNodes, edges: initialEdges } = generateRandomGraph(
      config.nodes, config.edges, config.isDirected, config.isWeighted
    );
    
    // Create adjacency list
    const adj: Record<string, string[]> = {};
    initialNodes.forEach(n => adj[n.id] = []);
    initialEdges.forEach(e => {
      adj[e.source].push(e.target);
      if (!e.isDirected) adj[e.target].push(e.source);
    });

    const steps: GraphVisualState[] = [];
    const timeline: string[] = [];
    
    // Initial state clones
    let currentNodes: GraphNode[] = JSON.parse(JSON.stringify(initialNodes));
    let currentEdges: GraphEdge[] = JSON.parse(JSON.stringify(initialEdges));
    
    const visited = new Set<string>();
    const queue: string[] = [];

    const addStep = (
      line: number,
      expr: string,
      calc: string,
      tlMsg?: string,
      overrideNodes?: GraphNode[],
      overrideEdges?: GraphEdge[]
    ) => {
      if (tlMsg) timeline.push(tlMsg);
      
      const stack: DebugMemoryEntry[] = [
        { label: 'Start Node', value: '0' },
        { label: 'Visited Set', value: `{${Array.from(visited).join(', ')}}` }
      ];
      
      const heap: HeapBlock[] = [
        {
          name: 'Queue (q)',
          address: '0x3F2',
          values: queue,
          reads: [],
          writes: queue.length > 0 ? [queue.length - 1] : [] // highlight last pushed
        }
      ];

      steps.push({
        nodes: JSON.parse(JSON.stringify(overrideNodes || currentNodes)),
        edges: JSON.parse(JSON.stringify(overrideEdges || currentEdges)),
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

    // BFS Algorithm Execution
    if (initialNodes.length === 0) return;

    addStep(2, 'vector<bool> visited(n, false);', 'Initialize visited array', 'Initialization');
    
    const startNode = currentNodes[0].id;
    visited.add(startNode);
    currentNodes.find(n => n.id === startNode)!.state = 'queued';
    addStep(6, `visited[${startNode}] = true;`, `Mark node ${startNode} as visited`, `Visit Node ${startNode}`);
    
    queue.push(startNode);
    addStep(7, `q.push(${startNode});`, `Push node ${startNode} to queue`, `Push Queue ${startNode}`);

    while (queue.length > 0) {
      addStep(9, '!q.empty()', `Queue size is ${queue.length}`, `Check Queue`);
      
      const u = queue[0];
      addStep(10, 'int u = q.front();', `u = ${u}`);
      
      queue.shift(); // pop
      addStep(11, 'q.pop();', `Pop node ${u}`, `Pop Queue ${u}`);

      // Mark u as current
      currentNodes.find(n => n.id === u)!.state = 'current';
      addStep(13, '// Process node u', `Currently exploring neighbors of ${u}`);

      for (const v of adj[u]) {
        addStep(15, `for (int v : adj[u])`, `Checking neighbor ${v} of ${u}`);
        
        // Highlight edge
        const edge = currentEdges.find(e => 
          (e.source === u && e.target === v) || 
          (!config.isDirected && e.source === v && e.target === u)
        );
        if (edge) edge.state = 'active';
        
        addStep(16, `!visited[${v}]`, `Is ${v} visited? ${visited.has(v) ? 'Yes' : 'No'}`);
        
        if (!visited.has(v)) {
          visited.add(v);
          currentNodes.find(n => n.id === v)!.state = 'queued'; // It's discovered
          addStep(17, `visited[${v}] = true;`, `Mark ${v} visited`, `Visit Node ${v}`);
          
          if (edge) edge.state = 'mst'; // Highlight traversal tree

          queue.push(v);
          addStep(18, `q.push(${v});`, `Push ${v} to queue`, `Push Queue ${v}`);
        } else {
          if (edge) edge.state = 'default';
        }
      }
      
      // Node u is fully processed
      currentNodes.find(n => n.id === u)!.state = 'completed';
      addStep(20, '}', `Finished exploring ${u}`);
    }

    addStep(22, '}', 'BFS traversal complete', 'Complete');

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

  // Run once on mount with default config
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
        algorithmId="bfs" 
        codeSnippet={bfsData.codeExplanation.code}
        onGenerateGraph={generateSteps}
        player={player}
      />
    </div>
  );
};
