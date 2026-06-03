import React, { useEffect, useState } from 'react';
import { useVisualizationPlayer } from '../../hooks/useVisualizationPlayer';
import { huffmanData } from '../../data/algorithms/strings/huffman';
import { StringAlgorithmLayout } from '../../components/string/StringAlgorithmLayout';
import { StringVisualState, StringCharacter, DebugMemoryEntry } from '../../components/string/StringTypes';
import { StringGenerationConfig } from '../../components/string/StringInputPanel';
import { AlgorithmState } from '../../types/AlgorithmState';
import { GraphNode, GraphEdge } from '../../components/graph/GraphTypes';

export const HuffmanCoding: React.FC = () => {
  const [states, setStates] = useState<AlgorithmState<StringVisualState>[]>([]);
  const player = useVisualizationPlayer(states, 900);

  const generateSteps = (config: StringGenerationConfig) => {
    const txt = config.text;
    if (!txt) return;

    const steps: StringVisualState[] = [];
    const timeline: string[] = [];
    
    const textChars: StringCharacter[] = txt.split('').map((c, i) => ({ char: c, state: 'default', index: i }));
    
    // Calculate Frequencies
    const freqMap: Record<string, number> = {};
    for (const char of txt) {
        freqMap[char] = (freqMap[char] || 0) + 1;
    }
    const uniqueChars = Object.keys(freqMap).sort();

    let nodes: GraphNode[] = [];
    let edges: GraphEdge[] = [];
    
    let nextNodeId = 1;
    
    class HuffNode {
        id: string;
        char: string;
        freq: number;
        left: HuffNode | null = null;
        right: HuffNode | null = null;
        
        constructor(char: string, freq: number) {
            this.id = String(nextNodeId++);
            this.char = char;
            this.freq = freq;
        }
    }

    // A simple function to layout a binary tree
    const updateLayout = (rootNodes: HuffNode[]) => {
        // Just spread trees horizontally. If a tree has children, layout recursively
        const LEVEL_HEIGHT = 70;
        let startX = 50;
        
        const traverse = (node: HuffNode, depth: number): number => {
            if (!node.left && !node.right) {
                const myX = startX;
                startX += 60;
                
                const gNode = nodes.find(n => n.id === node.id);
                if (gNode) {
                    gNode.x = myX;
                    gNode.y = 300 - depth * LEVEL_HEIGHT; // Draw upwards or downwards? Let's draw standard tree downwards, so root at top
                    // wait, huffman merges bottom-up. Leaf nodes should be at bottom.
                    // Instead, we just assign y = depth * LEVEL_HEIGHT, and figure out max depth later to offset?
                    // Let's just do top-down standard tree for the final merged tree, but during construction we have multiple roots.
                }
                return myX;
            }
            
            let leftX = 0, rightX = 0;
            if (node.left) leftX = traverse(node.left, depth + 1);
            if (node.right) rightX = traverse(node.right, depth + 1);
            
            let myX = (leftX + rightX) / 2;
            if (!node.left) myX = rightX;
            if (!node.right) myX = leftX;
            
            const gNode = nodes.find(n => n.id === node.id);
            if (gNode) {
                gNode.x = myX;
                gNode.y = depth * LEVEL_HEIGHT + 50;
            }
            return myX;
        };

        // For multiple independent trees (the priority queue)
        startX = 50;
        rootNodes.forEach(rn => {
             // to make it look right during construction, maybe we just space them out
             traverse(rn, 0);
             startX += 30; // buffer between trees
        });
        
        // Since we want leaf nodes at the bottom, and we build bottom-up, the root is actually at y=0, but we want it nicely centered.
        // For simplicity, GraphRenderer can handle generic positions.
    };

    const addStep = (line: number, expr: string, calc: string, tlMsg?: string, vars?: any) => {
      if (tlMsg) timeline.push(tlMsg);
      const stack: DebugMemoryEntry[] = [
        { label: 'Unique Chars', value: String(uniqueChars.length) },
        { label: 'Queue Size', value: String(vars?.qSize ?? '-') },
        { label: 'Extracted 1', value: vars?.left ? `${vars.left.char}(${vars.left.freq})` : '-' },
        { label: 'Extracted 2', value: vars?.right ? `${vars.right.char}(${vars.right.freq})` : '-' },
        { label: 'Merged Node', value: vars?.merged ? `${vars.merged.char}(${vars.merged.freq})` : '-' }
      ];

      const clonedNodes = JSON.parse(JSON.stringify(nodes));
      const clonedEdges = JSON.parse(JSON.stringify(edges));

      clonedNodes.forEach((n: any) => n.state = 'default');
      clonedEdges.forEach((e: any) => e.state = 'default');
      
      if (vars?.activeNodeIds) {
          vars.activeNodeIds.forEach((id: string) => {
              const nd = clonedNodes.find((n: any) => n.id === id);
              if (nd) nd.state = 'current';
          });
      }

      steps.push({
        text: JSON.parse(JSON.stringify(textChars)),
        graphData: {
            nodes: clonedNodes,
            edges: clonedEdges
        },
        genericArrays: [{
            name: 'Character Frequencies',
            values: uniqueChars.map(c => freqMap[c]),
            labels: uniqueChars,
            activeIndex: -1
        }],
        currentLine: line,
        expression: expr,
        calculation: calc,
        stack,
        heap: [],
        timeline: [...timeline],
        currentTimelineIndex: timeline.length - 1,
        dataStructure: vars?.pq ? {
            type: 'Queue',
            elements: vars.pq.map((n: HuffNode) => `${n.char}(${n.freq})`)
        } : undefined
      });
    };

    addStep(1, `// Count frequencies`, `Freq Map Computed`, `Calculate Frequencies`);

    // Min Priority Queue simulation
    let pq: HuffNode[] = [];
    
    addStep(31, `priority_queue<Node*, ...> minHeap;`, `Initialize MinHeap`, `Init Queue`, { qSize: 0 });

    for (const char of uniqueChars) {
        const node = new HuffNode(char, freqMap[char]);
        pq.push(node);
        nodes.push({ id: node.id, label: `${char}(${node.freq})`, x: 0, y: 0, state: 'default' });
    }
    
    // sort PQ descending to pop from end (lowest freq)
    pq.sort((a, b) => b.freq - a.freq);
    updateLayout(pq);

    addStep(34, `minHeap.push(new Node(data[i], freq[i]));`, `Added all leaves`, `Push Leaves`, { qSize: pq.length, pq: [...pq].reverse() });

    while (pq.length > 1) {
        // Extract two minimums
        const left = pq.pop()!;
        addStep(37, `left = minHeap.top(); minHeap.pop();`, `Extracted ${left.char}(${left.freq})`, `Extract Min 1`, { qSize: pq.length, left, pq: [...pq].reverse(), activeNodeIds: [left.id] });
        
        const right = pq.pop()!;
        addStep(40, `right = minHeap.top(); minHeap.pop();`, `Extracted ${right.char}(${right.freq})`, `Extract Min 2`, { qSize: pq.length, left, right, pq: [...pq].reverse(), activeNodeIds: [left.id, right.id] });
        
        const merged = new HuffNode('$', left.freq + right.freq);
        merged.left = left;
        merged.right = right;
        
        nodes.push({ id: merged.id, label: `(${merged.freq})`, x: 0, y: 0, state: 'default' });
        edges.push({ id: `${merged.id}-${left.id}`, source: merged.id, target: left.id, isDirected: true, state: 'default', label: '0' });
        edges.push({ id: `${merged.id}-${right.id}`, source: merged.id, target: right.id, isDirected: true, state: 'default', label: '1' });
        
        pq.push(merged);
        pq.sort((a, b) => b.freq - a.freq);
        updateLayout(pq);
        
        addStep(44, `minHeap.push(top);`, `Merged ${left.freq} + ${right.freq} = ${merged.freq}`, `Merge Nodes`, { qSize: pq.length, left, right, merged, pq: [...pq].reverse(), activeNodeIds: [merged.id] });
    }

    // Tree complete
    // Let's generate codes for display
    const codes: Record<string, string> = {};
    const root = pq[0];
    
    const generateCodes = (node: HuffNode, str: string) => {
        if (!node) return;
        if (node.char !== '$') {
            codes[node.char] = str;
        }
        if (node.left) generateCodes(node.left, str + "0");
        if (node.right) generateCodes(node.right, str + "1");
    };
    
    if (root) generateCodes(root, "");
    
    const codeValues = uniqueChars.map(c => codes[c] || '');
    
    // Add final step with codes in generic array
    steps.push({
        text: JSON.parse(JSON.stringify(textChars)),
        graphData: {
            nodes: nodes,
            edges: edges
        },
        genericArrays: [
            {
                name: 'Character Frequencies',
                values: uniqueChars.map(c => freqMap[c]),
                labels: uniqueChars,
                activeIndex: -1
            },
            {
                name: 'Generated Huffman Codes',
                values: codeValues,
                labels: uniqueChars,
                activeIndex: -1
            }
        ],
        currentLine: 47,
        expression: `printCodes(minHeap.top(), "");`,
        calculation: `Huffman tree constructed`,
        stack: [{ label: 'Root Freq', value: String(root?.freq ?? 0) }],
        heap: [],
        timeline: [...timeline, 'Complete'],
        currentTimelineIndex: timeline.length,
    });

    const algorithmStates: AlgorithmState<StringVisualState>[] = steps.map((s, idx) => ({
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
      text: 'BANANA',
      isCustom: false
    });
  }, []);

  return (
    <div className="leetcode-layout">
      <StringAlgorithmLayout 
        algorithmId="huffman" 
        codeSnippet={huffmanData.codeExplanation.code}
        onGenerate={generateSteps}
        player={player}
        requiresPattern={false}
      />
    </div>
  );
};
