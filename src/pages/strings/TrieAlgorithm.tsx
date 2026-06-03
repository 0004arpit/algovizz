import React, { useEffect, useState } from 'react';
import { useVisualizationPlayer } from '../../hooks/useVisualizationPlayer';
import { trieData } from '../../data/algorithms/strings/trie';
import { StringAlgorithmLayout } from '../../components/string/StringAlgorithmLayout';
import { StringVisualState, StringCharacter, DebugMemoryEntry } from '../../components/string/StringTypes';
import { StringGenerationConfig } from '../../components/string/StringInputPanel';
import { AlgorithmState } from '../../types/AlgorithmState';
import { GraphNode, GraphEdge } from '../../components/graph/GraphTypes';

export const TrieAlgorithm: React.FC = () => {
  const [states, setStates] = useState<AlgorithmState<StringVisualState>[]>([]);
  const player = useVisualizationPlayer(states, 900);

  const generateSteps = (config: StringGenerationConfig) => {
    // We treat the input as a comma separated list of words to insert, and maybe a word to search
    // But since the config provides text and pattern, we'll use text as words to insert, pattern to search
    const wordsStr = config.text || "app,apple,ape,bat";
    const words = wordsStr.split(',').map(w => w.trim()).filter(w => w.length > 0);
    const searchWord = config.pattern || "app";

    const steps: StringVisualState[] = [];
    const timeline: string[] = [];
    
    let nodes: GraphNode[] = [{ id: '0', label: 'ROOT', x: 400, y: 50, state: 'default' }];
    let edges: GraphEdge[] = [];
    
    let nextNodeId = 1;
    
    // Simple Trie implementation for layout calculation
    class TrieNodeData {
        id: string;
        char: string;
        children: { [key: string]: TrieNodeData } = {};
        isEnd: boolean = false;
        
        constructor(id: string, char: string) {
            this.id = id;
            this.char = char;
        }
    }
    
    const root = new TrieNodeData('0', '');
    
    // Function to calculate layout recursively (very basic tree layout)
    const updateLayout = () => {
        const LEVEL_HEIGHT = 80;
        let currentX = 50;
        
        const traverse = (node: TrieNodeData, depth: number) => {
            const childrenKeys = Object.keys(node.children);
            
            // Assign x position (leaf nodes increment currentX, parent centers over children)
            let myX = 0;
            if (childrenKeys.length === 0) {
                myX = currentX;
                currentX += 80;
            } else {
                let sumX = 0;
                childrenKeys.forEach(k => {
                    traverse(node.children[k], depth + 1);
                    sumX += nodes.find(n => n.id === node.children[k].id)!.x;
                });
                myX = sumX / childrenKeys.length;
            }
            
            const graphNode = nodes.find(n => n.id === node.id);
            if (graphNode) {
                graphNode.x = myX;
                graphNode.y = 50 + depth * LEVEL_HEIGHT;
                if (node.isEnd) {
                    graphNode.extraData = "END";
                }
            }
        };
        
        traverse(root, 0);
        
        // Ensure root is somewhat centered if small tree
        const rootNode = nodes.find(n => n.id === '0');
        if (rootNode && rootNode.x < 400 && Object.keys(root.children).length > 0) {
           const shift = 400 - rootNode.x;
           nodes.forEach(n => n.x += shift);
        }
    };

    const addStep = (line: number, expr: string, calc: string, tlMsg?: string, vars?: any) => {
      if (tlMsg) timeline.push(tlMsg);
      const stack: DebugMemoryEntry[] = [
        { label: 'Operation', value: vars?.op || '-' },
        { label: 'Word', value: vars?.word || '-' },
        { label: 'Current Char', value: vars?.char || '-' },
        { label: 'Index (i)', value: String(vars?.i ?? '-') }
      ];

      // Clone nodes/edges to break reference
      const clonedNodes = JSON.parse(JSON.stringify(nodes));
      const clonedEdges = JSON.parse(JSON.stringify(edges));

      // Reset states
      clonedNodes.forEach((n: any) => n.state = 'default');
      clonedEdges.forEach((e: any) => e.state = 'default');
      
      if (vars?.currentNodeId !== undefined) {
          const activeNode = clonedNodes.find((n: any) => n.id === vars.currentNodeId);
          if (activeNode) activeNode.state = 'current';
      }
      
      if (vars?.pathEdgeId !== undefined) {
          const activeEdge = clonedEdges.find((e: any) => e.id === vars.pathEdgeId);
          if (activeEdge) activeEdge.state = 'active';
      }
      
      let textChars: StringCharacter[] = [];
      if (vars?.word) {
         textChars = vars.word.split('').map((c: string, idx: number) => ({
             char: c,
             state: idx === vars.i ? 'active' : (idx < (vars.i || 0) ? 'processed' : 'default'),
             index: idx
         }));
      }

      steps.push({
        text: textChars.length > 0 ? textChars : [],
        graphData: {
            nodes: clonedNodes,
            edges: clonedEdges
        },
        currentLine: line,
        expression: expr,
        calculation: calc,
        stack,
        heap: [],
        timeline: [...timeline],
        currentTimelineIndex: timeline.length - 1
      });
    };

    addStep(7, `TrieNode* root = new TrieNode();`, `Initialize Root`, `Initialize Trie`, { op: 'Init' });

    // Insert all words
    for (const word of words) {
        addStep(12, `void insert(TrieNode* root, string key)`, `Inserting: ${word}`, `Insert '${word}'`, { op: 'Insert', word, i: 0 });
        
        let pCrawl = root;
        let currId = '0';
        
        for (let i = 0; i < word.length; i++) {
            const char = word[i];
            addStep(14, `int index = key[i] - 'a';`, `char = '${char}'`, undefined, { op: 'Insert', word, char, i, currentNodeId: currId });
            
            if (!pCrawl.children[char]) {
                const newId = String(nextNodeId++);
                pCrawl.children[char] = new TrieNodeData(newId, char);
                
                nodes.push({ id: newId, label: char, x: 0, y: 0, state: 'default' });
                const edgeId = `${currId}-${newId}`;
                edges.push({ id: edgeId, source: currId, target: newId, isDirected: true, state: 'default' });
                
                updateLayout();
                
                addStep(16, `pCrawl->children[index] = new TrieNode();`, `Created node for '${char}'`, `Create Node '${char}'`, { op: 'Insert', word, char, i, currentNodeId: currId, pathEdgeId: edgeId });
            } else {
                const childId = pCrawl.children[char].id;
                const edgeId = `${currId}-${childId}`;
                addStep(15, `if (!pCrawl->children[index])`, `Node '${char}' already exists`, `Traverse '${char}'`, { op: 'Insert', word, char, i, currentNodeId: currId, pathEdgeId: edgeId });
            }
            
            currId = pCrawl.children[char].id;
            pCrawl = pCrawl.children[char];
            
            addStep(17, `pCrawl = pCrawl->children[index];`, `Moved to node '${char}'`, undefined, { op: 'Insert', word, char, i, currentNodeId: currId });
        }
        
        pCrawl.isEnd = true;
        const finalNode = nodes.find(n => n.id === currId);
        if (finalNode) finalNode.extraData = "END";
        
        addStep(19, `pCrawl->isEndOfWord = true;`, `Mark end of word`, `Mark End`, { op: 'Insert', word, i: word.length, currentNodeId: currId });
    }

    // Search phase
    if (searchWord) {
        addStep(22, `bool search(TrieNode* root, string key)`, `Searching: ${searchWord}`, `Search '${searchWord}'`, { op: 'Search', word: searchWord, i: 0 });
        
        let pCrawl = root;
        let currId = '0';
        let found = true;
        
        for (let i = 0; i < searchWord.length; i++) {
            const char = searchWord[i];
            addStep(24, `int index = key[i] - 'a';`, `char = '${char}'`, undefined, { op: 'Search', word: searchWord, char, i, currentNodeId: currId });
            
            if (!pCrawl.children[char]) {
                addStep(27, `return false;`, `Node '${char}' not found!`, `Search Failed`, { op: 'Search', word: searchWord, char, i, currentNodeId: currId });
                found = false;
                break;
            }
            
            const childId = pCrawl.children[char].id;
            const edgeId = `${currId}-${childId}`;
            addStep(25, `if (!pCrawl->children[index])`, `Node '${char}' exists`, undefined, { op: 'Search', word: searchWord, char, i, currentNodeId: currId, pathEdgeId: edgeId });
            
            currId = childId;
            pCrawl = pCrawl.children[char];
            
            addStep(28, `pCrawl = pCrawl->children[index];`, `Moved to node '${char}'`, `Traverse '${char}'`, { op: 'Search', word: searchWord, char, i, currentNodeId: currId });
        }
        
        if (found) {
            if (pCrawl.isEnd) {
                addStep(30, `return pCrawl->isEndOfWord;`, `isEnd is true. Found!`, `Search Success`, { op: 'Search', word: searchWord, i: searchWord.length, currentNodeId: currId });
            } else {
                addStep(30, `return pCrawl->isEndOfWord;`, `isEnd is false. Not a complete word.`, `Prefix Found Only`, { op: 'Search', word: searchWord, i: searchWord.length, currentNodeId: currId });
            }
        }
    }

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
      text: 'app,apple,ape,bat',
      pattern: 'app',
      isCustom: false
    });
  }, []);

  return (
    <div className="leetcode-layout">
      <StringAlgorithmLayout 
        algorithmId="trie" 
        codeSnippet={trieData.codeExplanation.code}
        onGenerate={generateSteps}
        player={player}
        requiresPattern={true}
      />
    </div>
  );
};
