import React, { useEffect, useState } from 'react';
import { useVisualizationPlayer } from '../../hooks/useVisualizationPlayer';
import { digitDPData } from '../../data/algorithms/dp/digitDP';
import { DPAlgorithmLayout } from '../../components/dp/DPAlgorithmLayout';
import { DPVisualState, DPGenerationConfig } from '../../components/dp/DPTypes';
import { AlgorithmState } from '../../types/AlgorithmState';

export const DigitDP: React.FC = () => {
  const [states, setStates] = useState<AlgorithmState<DPVisualState>[]>([]);
  const player = useVisualizationPlayer(states, 1200);

  const generateSteps = (config: DPGenerationConfig) => {
    let RStr = config.inputString1 || "20";
    let targetSum = config.target !== undefined ? config.target : 5;
    
    // Limit bounds to avoid massive trees in visualizer
    if (RStr.length > 3) RStr = RStr.substring(0, 3);
    if (targetSum > 20) targetSum = 20;

    const R = RStr;
    const target = targetSum;
    
    const steps: DPVisualState[] = [];
    const timeline: string[] = [];
    
    // Build tree structure on the fly
    const nodes: any[] = [];
    const edges: any[] = [];
    
    let nodeIdCounter = 0;

    // A map to simulate DP memoization
    const dp: Record<string, number> = {};

    const addStep = (line: number, expr: string, calc: string, tlMsg: string, activeNodeId: string | null = null) => {
      if (tlMsg) timeline.push(tlMsg);
      
      const currentNodes = nodes.map(node => ({
        ...node,
        className: node.id === activeNodeId ? 'node-active' : 'node-default'
      }));

      steps.push({
        currentLine: line,
        expression: expr,
        calculation: calc,
        stack: [
          { label: 'R', value: R },
          { label: 'target', value: String(target) }
        ],
        heap: [], 
        timeline: [...timeline],
        currentTimelineIndex: timeline.length - 1,
        graphData: {
          nodes: currentNodes,
          edges: [...edges]
        },
        inputs: [
          { label: 'Upper Bound (R)', value: R },
          { label: 'Target Sum', value: String(target) }
        ]
      });
    };

    addStep(23, `R = "${R}";\ntarget = ${target};`, `R = ${R}, target = ${target}`, `Initialize bounds`);
    addStep(26, `memset(dp, -1, sizeof(dp));`, `Clear DP table`, `Clear memo table`);
    
    addStep(27, `return dfs(0, 0, 1);`, `Call dfs(0, 0, 1)`, `Start DFS from root`);

    const dfs = (idx: number, sum: number, tight: number, parentId: string | null = null, edgeLabel: string = ""): number => {
      const currentId = `node-${nodeIdCounter++}`;
      
      // Calculate coordinates simply by pushing to an array and using typical tree layout logic (simplified for dynamic build)
      // Since it's dynamic, we just place nodes roughly.
      nodes.push({
        id: currentId,
        label: `idx:${idx}\nsum:${sum}\nt:${tight}`,
        x: 50 + (nodes.length % 5) * 150, // very naive layout just to show them
        y: 50 + idx * 120,
        className: 'node-default'
      });

      if (parentId) {
        edges.push({
          id: `edge-${parentId}-${currentId}`,
          source: parentId,
          target: currentId,
          label: edgeLabel
        });
      }

      addStep(5, `int dfs(int idx, int sum, int tight)`, `dfs(${idx}, ${sum}, ${tight})`, `Visiting dfs(${idx}, ${sum}, ${tight})`, currentId);

      if (sum > target) {
        addStep(6, `if (sum > target) return 0;`, `${sum} > ${target} -> return 0`, `Pruning: Sum exceeded target`, currentId);
        return 0;
      }

      if (idx === R.length) {
        const res = sum === target ? 1 : 0;
        addStep(7, `if (idx == R.length()) return sum == target;`, `${idx} == ${R.length} -> return ${sum} == ${target} -> ${res}`, `Base case reached. Valid = ${res}`, currentId);
        return res;
      }

      const dpKey = `${idx}-${sum}-${tight}`;
      if (dp[dpKey] !== undefined) {
        addStep(9, `if (dp[idx][sum][tight] != -1) return dp...;`, `Cache hit for ${dpKey} -> ${dp[dpKey]}`, `Memoization hit`, currentId);
        return dp[dpKey];
      }

      const R_digit = parseInt(R[idx]);
      const limit = tight ? R_digit : 9;
      
      addStep(12, `int limit = tight ? R[idx] - '0' : 9;`, `tight=${tight} ? ${R_digit} : 9 = ${limit}`, `Determine limit is ${limit}`, currentId);
      
      let ans = 0;
      addStep(13, `int ans = 0;`, `ans = 0`, `Initialize accumulator`, currentId);

      for (let d = 0; d <= limit; d++) {
        const newTight = (tight && d === limit) ? 1 : 0;
        addStep(15, `for (int d = 0; d <= limit; d++)`, `Trying digit d = ${d}`, `Branching with digit ${d}`, currentId);
        
        const childRes = dfs(idx + 1, sum + d, newTight, currentId, `d=${d}`);
        ans += childRes;
        
        addStep(17, `ans += dfs(idx + 1, sum + d, newTight);`, `ans = ans + ${childRes} = ${ans}`, `Accumulated from child`, currentId);
      }

      dp[dpKey] = ans;
      addStep(20, `return dp[idx][sum][tight] = ans;`, `Cache and return ${ans}`, `State computed and memoized`, currentId);
      
      return ans;
    };

    dfs(0, 0, 1);

    const algorithmStates: AlgorithmState<DPVisualState>[] = steps.map((s, idx) => ({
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
    generateSteps({});
  }, []);

  return (
    <div className="leetcode-layout">
      <DPAlgorithmLayout
        algorithmId="count-digit-sum"
        codeSnippet={digitDPData.codeExplanation.code}
        onGenerate={generateSteps}
        player={player}
        requiresString1={true}
        requiresTarget={true}
      />
    </div>
  );
};
