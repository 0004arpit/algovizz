import React, { useEffect, useState } from 'react';
import { useVisualizationPlayer } from '../../hooks/useVisualizationPlayer';
import { knapsackDPData } from '../../data/algorithms/dp/knapsackDP';
import { DPAlgorithmLayout } from '../../components/dp/DPAlgorithmLayout';
import { DPVisualState, DPGenerationConfig } from '../../components/dp/DPTypes';
import { AlgorithmState } from '../../types/AlgorithmState';

export const KnapsackDP: React.FC = () => {
  const [states, setStates] = useState<AlgorithmState<DPVisualState>[]>([]);
  const player = useVisualizationPlayer(states, 900);

  const generateSteps = (config: DPGenerationConfig) => {
    let W = config.target !== undefined ? config.target : 5;
    let wStr = config.weightsArray || "1, 2, 3";
    let vStr = config.valuesArray || "60, 100, 120";
    
    let weights = wStr.split(',').map(s => parseInt(s.trim())).filter(n => !isNaN(n));
    let values = vStr.split(',').map(s => parseInt(s.trim())).filter(n => !isNaN(n));
    
    if (weights.length === 0) weights = [1, 2, 3];
    if (values.length === 0) values = [60, 100, 120];
    
    // Make lengths match
    const n = Math.min(weights.length, values.length, 6); // max 6 items for visualizer
    if (W > 10) W = 10; // limit capacity
    
    weights = weights.slice(0, n);
    values = values.slice(0, n);
    
    const steps: DPVisualState[] = [];
    const timeline: string[] = [];
    
    const dp: string[][] = Array(n + 1).fill(null).map(() => Array(W + 1).fill("-"));

    const addStep = (line: number, expr: string, calc: string, tlMsg: string, i?: number, w?: number, compareCells: {r: number, c: number}[] = []) => {
      if (tlMsg) timeline.push(tlMsg);
      
      const flatDp = dp.flat();

      steps.push({
        currentLine: line,
        expression: expr,
        calculation: calc,
        stack: [
          { label: 'n', value: String(n) },
          { label: 'W', value: String(W) },
          { label: 'i', value: i !== undefined ? String(i) : '-' },
          { label: 'w', value: w !== undefined ? String(w) : '-' },
        ],
        heap: [
          { name: 'weights[]', address: '0x100', values: weights.map(String), reads: i !== undefined && i > 0 ? [i - 1] : [], writes: [] },
          { name: 'values[]', address: '0x1A0', values: values.map(String), reads: i !== undefined && i > 0 ? [i - 1] : [], writes: [] },
          { name: 'dp[][]', address: '0x300', values: flatDp, reads: [], writes: i !== undefined && w !== undefined ? [i * (W+1) + w] : [] }
        ],
        timeline: [...timeline],
        currentTimelineIndex: timeline.length - 1,
        grid2d: {
          name: 'Knapsack DP Table',
          rows: ['0', ...weights.map((wt, idx) => `Item ${idx+1} (w:${wt}, v:${values[idx]})`)],
          cols: Array.from({length: W + 1}, (_, idx) => String(idx)),
          values: dp.map(r => [...r]),
          activeCell: i !== undefined && w !== undefined ? { r: i, c: w } : undefined,
          compareCells: compareCells
        },
        inputs: [
          { label: 'Capacity (W)', value: String(W) },
          { label: 'Weights', value: JSON.stringify(weights) },
          { label: 'Values', value: JSON.stringify(values) }
        ]
      });
    };

    addStep(2, `int n = weights.size();`, `n = ${n}`, `Initialize variables`);
    addStep(3, `vector<vector<int>> dp(n + 1, vector<int>(W + 1, 0));`, `Create ${n+1}x${W+1} grid`, `Initialize DP table`);

    for (let i = 0; i <= n; i++) dp[i][0] = "0";
    for (let w = 0; w <= W; w++) dp[0][w] = "0";
    addStep(3, `Initialize base cases to 0`, `Row 0 and Col 0 set to 0`, `Set base cases (0s)`);

    for (let i = 1; i <= n; i++) {
      for (let w = 1; w <= W; w++) {
        const wt = weights[i - 1];
        const val = values[i - 1];
        
        addStep(7, `if (weights[${i - 1}] <= w)`, `${wt} <= ${w} ? ${wt <= w}`, `Check if item ${i} fits`, i, w);

        if (wt <= w) {
          const skipVal = parseInt(dp[i - 1][w]);
          const takeVal = val + parseInt(dp[i - 1][w - wt]);
          const maxVal = Math.max(skipVal, takeVal);
          
          dp[i][w] = String(maxVal);
          addStep(8, `dp[${i}][${w}] = max(skip, take);`, `max(${skipVal}, ${val} + ${parseInt(dp[i - 1][w - wt])}) = ${maxVal}`, `Item fits: max of skip/take`, i, w, [
            {r: i-1, c: w}, // skip
            {r: i-1, c: w - wt} // take
          ]);
        } else {
          dp[i][w] = dp[i - 1][w];
          addStep(11, `dp[${i}][${w}] = dp[${i - 1}][${w}];`, `Item too heavy -> Inherit ${dp[i-1][w]}`, `Item doesn't fit: skip`, i, w, [{r: i-1, c: w}]);
        }
      }
    }

    addStep(16, `return dp[n][W];`, `return ${dp[n][W]}`, `Return final answer`);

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
        algorithmId="knapsack"
        codeSnippet={knapsackDPData.codeExplanation.code}
        onGenerate={generateSteps}
        player={player}
        requiresTarget={true}
        requiresWeightsValues={true}
      />
    </div>
  );
};
