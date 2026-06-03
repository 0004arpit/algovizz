import React, { useEffect, useState } from 'react';
import { useVisualizationPlayer } from '../../hooks/useVisualizationPlayer';
import { dagTraversalData } from '../../data/algorithms/graphs/dagTraversal';
import { GraphAlgorithmLayout } from '../../components/graph/GraphAlgorithmLayout';
import { generateRandomGraph } from '../../components/graph/GraphUtils';
import { GraphVisualState, GraphNode, GraphEdge, DebugMemoryEntry, HeapBlock } from '../../components/graph/GraphTypes';
import { GraphGenerationConfig } from '../../components/graph/GraphInputPanel';
import { AlgorithmState } from '../../types/AlgorithmState';

export const DAGTraversal: React.FC = () => {
  const [states, setStates] = useState<AlgorithmState<GraphVisualState>[]>([]);
  const player = useVisualizationPlayer(states, 900);

  const generateSteps = (config: GraphGenerationConfig) => {
    // Generate DAG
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
    
    const V = initialNodes.length;
    if (V === 0) return;

    let visited = new Set<string>();
    const topoOrder: string[] = [];
    const callStack: string[] = [];
    const dist: number[] = Array(V).fill(Infinity);
    
    let isPhase2 = false;

    const formatArr = (arr: number[]) => arr.map(v => v === Infinity ? '∞' : String(v));

    const addStep = (line: number, expr: string, calc: string, tlMsg?: string) => {
      if (tlMsg) timeline.push(tlMsg);
      const dbgStack: DebugMemoryEntry[] = [
        { label: 'Phase', value: isPhase2 ? '2 (Relaxation)' : '1 (Topological Sort)' },
        { label: 'Call Stack', value: callStack.length > 0 ? `[${callStack.join(', ')}]` : '[]' }
      ];

      const heap: HeapBlock[] = [
        { name: 'dist[]', address: '0x100', values: formatArr(dist), reads: [], writes: [] }
      ];

      steps.push({
        nodes: JSON.parse(JSON.stringify(currentNodes)),
        edges: JSON.parse(JSON.stringify(currentEdges)),
        currentLine: line,
        expression: expr,
        calculation: calc,
        stack: dbgStack,
        heap: isPhase2 ? heap : [],
        timeline: [...timeline],
        currentTimelineIndex: timeline.length - 1,
        dataStructure: {
          type: 'Stack',
          elements: [...topoOrder].reverse() // Show top on left
        }
      });
    };

    // Phase 1: Topological Sort
    const dfs = (u: string) => {
      callStack.push(`dfs(${u})`);
      visited.add(u);
      currentNodes.find(n => n.id === u)!.state = 'current';
      
      addStep(7, `visited[${u}] = true;`, `Visit node ${u}`, `Topo Sort: Visit ${u}`);

      for (const edge of adj[u]) {
        const v = edge.target;
        const eObj = currentEdges.find(e => e.source === u && e.target === v);
        if (eObj) eObj.state = 'active';
        
        addStep(9, `if (!visited[${v}])`, `Checking if ${v} is visited`);
        
        if (!visited.has(v)) {
          if (eObj) eObj.state = 'mst';
          currentNodes.find(n => n.id === u)!.state = 'processing';
          dfs(v);
          currentNodes.find(n => n.id === u)!.state = 'current';
          addStep(9, `dfs(${v})`, `Returned to ${u}`);
        } else {
          if (eObj && eObj.state !== 'mst') eObj.state = 'rejected';
        }
      }

      topoOrder.push(u);
      currentNodes.find(n => n.id === u)!.state = 'completed';
      callStack.pop();
      addStep(10, `topoOrder.push(${u});`, `Push ${u} to topological stack`, `Push ${u} to Stack`);
    };

    addStep(3, 'vector<bool> visited(V, false);', 'Start Phase 1: Topological Sort', 'Start Phase 1');

    for (let i = 0; i < V; i++) {
      if (!visited.has(String(i))) {
        dfs(String(i));
      }
    }

    // Phase 2: Edge Relaxation
    isPhase2 = true;
    currentNodes.forEach(n => { n.state = 'default'; });
    currentEdges.forEach(e => { e.state = 'default'; });
    
    addStep(17, 'vector<int> dist(V, INT_MAX);', 'Initialize distances for Phase 2', 'Start Phase 2');

    // Assume source is the first node in topo order (or node 0, let's use node 0 if it's the root, but realistically topo order top is a good source)
    // Actually standard DAG traversal often takes a specific source. We'll use the top of the stack as source since it has 0 in-degree usually in our generated graph.
    const src = topoOrder[topoOrder.length - 1]; // Top of stack
    dist[parseInt(src)] = 0;
    currentNodes.find(n => n.id === src)!.distance = 0;
    
    addStep(18, `dist[${src}] = 0;`, `Set source ${src} distance to 0`, `Initialize Source`);

    while (topoOrder.length > 0) {
      const u = topoOrder.pop()!;
      currentNodes.find(n => n.id === u)!.state = 'current';
      
      addStep(21, `int u = topoOrder.top(); topoOrder.pop();`, `Process ${u} from topological order`, `Process ${u}`);

      const uIdx = parseInt(u);
      if (dist[uIdx] !== Infinity) {
        for (const edge of adj[u]) {
          const v = edge.target;
          const w = edge.weight;
          const vIdx = parseInt(v);
          
          const eObj = currentEdges.find(e => e.source === u && e.target === v);
          if (eObj) eObj.state = 'active';
          
          addStep(25, `for (auto [v, w] : adj[${u}])`, `Check edge ${u}→${v} (weight ${w})`);

          if (dist[uIdx] + w < dist[vIdx]) {
            dist[vIdx] = dist[uIdx] + w;
            currentNodes.find(n => n.id === v)!.distance = dist[vIdx];
            currentNodes.find(n => n.id === v)!.state = 'processing';
            if (eObj) eObj.state = 'relaxed';
            
            addStep(27, `dist[${v}] = dist[${u}] + ${w};`, `Updated dist[${v}] to ${dist[vIdx]}`, `Relax ${u}→${v}`);
          } else {
             if (eObj) eObj.state = 'default';
             addStep(26, `dist[${u}] + w >= dist[${v}]`, `No improvement`, `No relax ${u}→${v}`);
          }
          currentNodes.find(n => n.id === v)!.state = 'default';
        }
      } else {
         addStep(24, `if (dist[${u}] != INT_MAX)`, `Node ${u} is unreachable, skipping`);
      }
      
      currentNodes.find(n => n.id === u)!.state = 'completed';
    }

    addStep(31, 'return dist;', 'DAG Traversal complete', 'Complete');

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
      isWeighted: true,
      isConnected: true,
      isDAG: true // DAG Traversal needs a DAG
    });
  }, []);

  return (
    <div className="leetcode-layout">
      <GraphAlgorithmLayout 
        algorithmId="dag-traversal" 
        codeSnippet={dagTraversalData.codeExplanation.code}
        onGenerateGraph={generateSteps}
        player={player}
      />
    </div>
  );
};
