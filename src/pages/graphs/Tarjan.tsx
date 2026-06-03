import React, { useEffect, useState } from 'react';
import { useVisualizationPlayer } from '../../hooks/useVisualizationPlayer';
import { tarjanData } from '../../data/algorithms/graphs/tarjan';
import { GraphAlgorithmLayout } from '../../components/graph/GraphAlgorithmLayout';
import { generateRandomGraph } from '../../components/graph/GraphUtils';
import { GraphVisualState, GraphNode, GraphEdge, DebugMemoryEntry, HeapBlock } from '../../components/graph/GraphTypes';
import { GraphGenerationConfig } from '../../components/graph/GraphInputPanel';
import { AlgorithmState } from '../../types/AlgorithmState';

export const Tarjan: React.FC = () => {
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

    let timer = 0;
    const disc: number[] = Array(V).fill(-1);
    const low: number[] = Array(V).fill(-1);
    const onStack: boolean[] = Array(V).fill(false);
    const st: string[] = [];
    const sccs: string[][] = [];
    const callStack: string[] = [];
    
    const formatArr = (arr: (number|boolean)[]) => arr.map(v => v === -1 ? '-' : v === true ? 'T' : v === false ? 'F' : String(v));

    const addStep = (line: number, expr: string, calc: string, tlMsg?: string) => {
      if (tlMsg) timeline.push(tlMsg);
      const dbgStack: DebugMemoryEntry[] = [
        { label: 'Timer', value: String(timer) },
        { label: 'Call Stack', value: callStack.length > 0 ? `[${callStack.join(', ')}]` : '[]' },
        { label: 'SCCs Found', value: String(sccs.length) }
      ];

      const heap: HeapBlock[] = [
        { name: 'disc[]', address: '0x100', values: formatArr(disc), reads: [], writes: [] },
        { name: 'low[]', address: '0x150', values: formatArr(low), reads: [], writes: [] },
        { name: 'onStack[]', address: '0x1A0', values: formatArr(onStack), reads: [], writes: [] }
      ];

      steps.push({
        nodes: JSON.parse(JSON.stringify(currentNodes)),
        edges: JSON.parse(JSON.stringify(currentEdges)),
        currentLine: line,
        expression: expr,
        calculation: calc,
        stack: dbgStack,
        heap,
        timeline: [...timeline],
        currentTimelineIndex: timeline.length - 1,
        dataStructure: {
          type: 'Stack',
          elements: [...st].reverse()
        }
      });
    };

    const dfs = (u: string) => {
      callStack.push(`tarjanDFS(${u})`);
      
      const uIdx = parseInt(u);
      disc[uIdx] = low[uIdx] = timer++;
      st.push(u);
      onStack[uIdx] = true;
      
      const node = currentNodes.find(n => n.id === u)!;
      node.state = 'current';
      node.extraData = `d:${disc[uIdx]} l:${low[uIdx]}`;
      
      addStep(4, `disc[${u}] = low[${u}] = timer++;`, `Timer=${timer-1}`, `Visit ${u}`);

      for (const v of adj[u]) {
        const vIdx = parseInt(v);
        const edge = currentEdges.find(e => e.source === u && e.target === v);
        if (edge) edge.state = 'active';
        
        addStep(8, `if (disc[${v}] == -1)`, `Checking neighbor ${v}`);
        
        if (disc[vIdx] === -1) {
          if (edge) edge.state = 'mst'; // Tree edge
          node.state = 'processing';
          dfs(v);
          node.state = 'current';
          addStep(10, `tarjanDFS(${v})`, `Returned to ${u}`);
          
          low[uIdx] = Math.min(low[uIdx], low[vIdx]);
          node.extraData = `d:${disc[uIdx]} l:${low[uIdx]}`;
          addStep(11, `low[${u}] = min(low[${u}], low[${v}])`, `Updated low[${u}] to ${low[uIdx]}`, `Update Low (Tree Edge)`);
        } else if (onStack[vIdx]) {
          if (edge && edge.state !== 'mst') edge.state = 'rejected'; // Back edge
          low[uIdx] = Math.min(low[uIdx], disc[vIdx]);
          node.extraData = `d:${disc[uIdx]} l:${low[uIdx]}`;
          addStep(13, `low[${u}] = min(low[${u}], disc[${v}])`, `Updated low[${u}] to ${low[uIdx]}`, `Update Low (Back Edge)`);
        } else {
            if (edge && edge.state !== 'mst') edge.state = 'default'; // Cross edge
        }
      }

      addStep(17, `if (low[${u}] == disc[${u}])`, `Check if ${u} is root of SCC: ${low[uIdx]} == ${disc[uIdx]}`);
      
      if (low[uIdx] === disc[uIdx]) {
        const comp: string[] = [];
        let popped: string;
        do {
          popped = st.pop()!;
          const poppedIdx = parseInt(popped);
          onStack[poppedIdx] = false;
          comp.push(popped);
          
          const poppedNode = currentNodes.find(n => n.id === popped)!;
          poppedNode.state = 'completed';
          poppedNode.extraData = `SCC ${sccs.length + 1}`;
          
          addStep(21, `int v = st.top(); st.pop();`, `Popped ${popped} for SCC`);
        } while (popped !== u);
        
        sccs.push(comp);
        addStep(25, `sccs.push_back(comp);`, `Found SCC: {${comp.join(', ')}}`, `SCC Found`);
      } else {
        node.state = 'visited'; // Not a root, but done for now
      }
      
      callStack.pop();
    };

    addStep(1, 'int timer = 0;', 'Initialization', 'Initialize');

    for (let i = 0; i < V; i++) {
      if (disc[i] === -1) {
        dfs(String(i));
      }
    }

    addStep(27, '}', `Found ${sccs.length} Strongly Connected Components`, 'Complete');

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
      isDAG: false // Cycles needed for SCCs
    });
  }, []);

  return (
    <div className="leetcode-layout">
      <GraphAlgorithmLayout 
        algorithmId="tarjan" 
        codeSnippet={tarjanData.codeExplanation.code}
        onGenerateGraph={generateSteps}
        player={player}
      />
    </div>
  );
};
