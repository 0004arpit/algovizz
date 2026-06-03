import React, { useEffect, useState } from 'react';
import { useVisualizationPlayer } from '../../hooks/useVisualizationPlayer';
import { kosarajuData } from '../../data/algorithms/graphs/kosaraju';
import { GraphAlgorithmLayout } from '../../components/graph/GraphAlgorithmLayout';
import { generateRandomGraph } from '../../components/graph/GraphUtils';
import { GraphVisualState, GraphNode, GraphEdge, DebugMemoryEntry } from '../../components/graph/GraphTypes';
import { GraphGenerationConfig } from '../../components/graph/GraphInputPanel';
import { AlgorithmState } from '../../types/AlgorithmState';

export const Kosaraju: React.FC = () => {
  const [states, setStates] = useState<AlgorithmState<GraphVisualState>[]>([]);
  const player = useVisualizationPlayer(states, 900);

  const generateSteps = (config: GraphGenerationConfig) => {
    // Generate directed graph (with cycles)
    const { nodes: initialNodes, edges: initialEdges } = generateRandomGraph(
      config.nodes, config.edges, true, false
    );

    const adj: Record<string, string[]> = {};
    const radj: Record<string, string[]> = {};
    initialNodes.forEach(n => {
        adj[n.id] = [];
        radj[n.id] = [];
    });
    initialEdges.forEach(e => {
      adj[e.source].push(e.target);
      radj[e.target].push(e.source);
    });

    const steps: GraphVisualState[] = [];
    const timeline: string[] = [];
    let currentNodes: GraphNode[] = JSON.parse(JSON.stringify(initialNodes));
    let currentEdges: GraphEdge[] = JSON.parse(JSON.stringify(initialEdges));
    
    const V = initialNodes.length;
    if (V === 0) return;

    let visited = new Set<string>();
    const order: string[] = [];
    const callStack: string[] = [];
    const sccs: string[][] = [];
    let currentSCC: string[] = [];
    
    let isPhase2 = false;

    const addStep = (line: number, expr: string, calc: string, tlMsg?: string) => {
      if (tlMsg) timeline.push(tlMsg);
      const dbgStack: DebugMemoryEntry[] = [
        { label: 'Phase', value: isPhase2 ? '2 (Reverse Graph DFS)' : '1 (Original Graph DFS)' },
        { label: 'Call Stack', value: callStack.length > 0 ? `[${callStack.join(', ')}]` : '[]' },
        { label: 'SCCs Found', value: String(sccs.length) }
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
          elements: [...order].reverse()
        }
      });
    };

    const dfs1 = (u: string) => {
      callStack.push(`dfs1(${u})`);
      visited.add(u);
      currentNodes.find(n => n.id === u)!.state = 'current';
      
      addStep(2, `visited[${u}] = true;`, `Phase 1: Visit node ${u}`, `Phase 1: Visit ${u}`);

      for (const v of adj[u]) {
        const edge = currentEdges.find(e => e.source === u && e.target === v);
        if (edge) edge.state = 'active';
        
        addStep(4, `if (!visited[${v}])`, `Checking if neighbor ${v} is visited`);
        
        if (!visited.has(v)) {
          if (edge) edge.state = 'mst';
          currentNodes.find(n => n.id === u)!.state = 'processing';
          dfs1(v);
          currentNodes.find(n => n.id === u)!.state = 'current';
          addStep(4, `dfs1(${v})`, `Returned to ${u}`);
        } else {
          if (edge && edge.state !== 'mst') edge.state = 'rejected';
        }
      }

      order.push(u);
      currentNodes.find(n => n.id === u)!.state = 'completed';
      callStack.pop();
      addStep(5, `order.push(${u});`, `Push ${u} to stack based on finish time`, `Push ${u} to Stack`);
    };

    const dfs2 = (u: string) => {
        callStack.push(`dfs2(${u})`);
        visited.add(u);
        currentSCC.push(u);
        
        // Give node a color based on SCC index to visualize components
        const colorClasses = ['scc-1', 'scc-2', 'scc-3', 'scc-4', 'scc-5', 'scc-6'];
        const sccColor = colorClasses[sccs.length % colorClasses.length];
        
        const node = currentNodes.find(n => n.id === u)!;
        node.state = 'current';
        // Hack to visually show SCC group in extraData if we can't easily inject classes
        node.extraData = `SCC ${sccs.length + 1}`;
        
        addStep(9, `visited[${u}] = true;`, `Phase 2: Visit node ${u} for SCC ${sccs.length + 1}`, `Phase 2: Visit ${u}`);
  
        for (const v of radj[u]) {
          const edge = currentEdges.find(e => e.source === v && e.target === u); // original edge was v->u
          if (edge) edge.state = 'active';
          
          addStep(12, `if (!visited[${v}])`, `Checking reverse neighbor ${v}`);
          
          if (!visited.has(v)) {
            if (edge) edge.state = 'mst';
            node.state = 'processing';
            dfs2(v);
            node.state = 'current';
            addStep(12, `dfs2(${v})`, `Returned to ${u}`);
          } else {
            if (edge && edge.state !== 'mst') edge.state = 'rejected';
          }
        }
  
        node.state = 'completed';
        callStack.pop();
    };

    addStep(17, 'vector<bool> visited(V, false);', 'Start Phase 1', 'Start Phase 1');

    for (let i = 0; i < V; i++) {
      if (!visited.has(String(i))) {
        dfs1(String(i));
      }
    }

    addStep(28, 'fill(visited.begin(), visited.end(), false);', 'Reverse Graph and reset visited array for Phase 2', 'Start Phase 2');
    
    isPhase2 = true;
    visited.clear();
    currentNodes.forEach(n => { n.state = 'default'; n.extraData = undefined; });
    currentEdges.forEach(e => e.state = 'default'); // For simplicity, we just reuse edges but traverse reverse direction

    while (order.length > 0) {
        const u = order.pop()!;
        addStep(31, `int u = order.top(); order.pop();`, `Popped ${u} from stack`, `Pop ${u}`);
        if (!visited.has(u)) {
            currentSCC = [];
            addStep(32, `if (!visited[${u}])`, `Starting new SCC from root ${u}`);
            dfs2(u);
            sccs.push([...currentSCC]);
            addStep(35, `sccs.push_back(comp);`, `Found SCC: {${currentSCC.join(', ')}}`, `SCC Found`);
        } else {
            addStep(32, `if (!visited[${u}])`, `Node ${u} already visited, skipping`);
        }
    }

    addStep(38, 'return sccs;', `Found ${sccs.length} Strongly Connected Components`, 'Complete');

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
      isDirected: true,
      isWeighted: false,
      isConnected: true,
      isDAG: false // Need cycles for SCCs
    });
  }, []);

  return (
    <div className="leetcode-layout">
      <GraphAlgorithmLayout 
        algorithmId="kosaraju" 
        codeSnippet={kosarajuData.codeExplanation.code}
        onGenerateGraph={generateSteps}
        player={player}
      />
    </div>
  );
};
