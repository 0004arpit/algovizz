import React, { useEffect, useState } from 'react';
import { useVisualizationPlayer } from '../../hooks/useVisualizationPlayer';
import { intervalDPData } from '../../data/algorithms/dp/intervalDP';
import { DPAlgorithmLayout } from '../../components/dp/DPAlgorithmLayout';
import { DPVisualState, DPGenerationConfig } from '../../components/dp/DPTypes';
import { AlgorithmState } from '../../types/AlgorithmState';

export const IntervalDP: React.FC = () => {
  const [states, setStates] = useState<AlgorithmState<DPVisualState>[]>([]);
  const player = useVisualizationPlayer(states, 900);

  const generateSteps = (config: DPGenerationConfig) => {
    let arrStr = config.inputArray || "10, 20, 30, 40, 30";
    let arr = arrStr.split(',').map(s => parseInt(s.trim())).filter(n => !isNaN(n));
    if (arr.length < 2) arr = [10, 20, 30, 40, 30];
    if (arr.length > 6) arr = arr.slice(0, 6); // limit for visualizer space
    
    const n = arr.length;
    const steps: DPVisualState[] = [];
    const timeline: string[] = [];
    
    const dp: string[][] = Array(n).fill(null).map(() => Array(n).fill("-"));

    const addStep = (line: number, expr: string, calc: string, tlMsg: string, i?: number, j?: number, k?: number, compareCells: {r: number, c: number}[] = []) => {
      if (tlMsg) timeline.push(tlMsg);
      
      const flatDp = dp.flat();

      steps.push({
        currentLine: line,
        expression: expr,
        calculation: calc,
        stack: [
          { label: 'n', value: String(n) },
          { label: 'i', value: i !== undefined ? String(i) : '-' },
          { label: 'j', value: j !== undefined ? String(j) : '-' },
          { label: 'k', value: k !== undefined ? String(k) : '-' },
        ],
        heap: [
          { name: 'arr[]', address: '0x100', values: arr.map(String), reads: k !== undefined && i !== undefined && j !== undefined ? [i-1, k, j] : [], writes: [] },
          { name: 'dp[][]', address: '0x300', values: flatDp, reads: [], writes: i !== undefined && j !== undefined ? [i * n + j] : [] }
        ],
        timeline: [...timeline],
        currentTimelineIndex: timeline.length - 1,
        grid2d: {
          name: 'MCM Cost Table',
          rows: Array.from({length: n}, (_, idx) => `i=${idx}`),
          cols: Array.from({length: n}, (_, idx) => `j=${idx}`),
          values: dp.map(r => [...r]),
          activeCell: i !== undefined && j !== undefined ? { r: i, c: j } : undefined,
          compareCells: compareCells
        },
        inputs: [
          { label: 'Dimensions Array', value: JSON.stringify(arr) }
        ]
      });
    };

    addStep(2, `int n = arr.size();`, `n = ${n}`, `Initialize lengths`);
    addStep(3, `vector<vector<int>> dp(n, vector<int>(n, 0));`, `Create ${n}x${n} grid`, `Initialize DP table`);

    for (let i = 1; i < n; i++) dp[i][i] = "0";
    addStep(3, `Initialize diagonal to 0`, `dp[i][i] = 0`, `Base cases (Length 1)`);

    for (let length = 2; length < n; length++) {
      addStep(6, `for (int length = 2; length < n; length++)`, `length = ${length}`, `Process interval length ${length}`);
      
      for (let i = 1; i < n - length + 1; i++) {
        let j = i + length - 1;
        dp[i][j] = "\u221E";
        addStep(8, `dp[${i}][${j}] = INT_MAX;`, `Initialize to Infinity`, `Start interval [${i}, ${j}]`, i, j);

        let minCostForIJ = Infinity;

        for (let k = i; k < j; k++) {
          addStep(11, `for (int k = i; k < j; k++)`, `k = ${k}`, `Try split at k=${k}`, i, j, k);

          const leftCost = parseInt(dp[i][k]);
          const rightCost = parseInt(dp[k + 1][j]);
          const multCost = arr[i - 1] * arr[k] * arr[j];
          const totalCost = leftCost + rightCost + multCost;
          
          const calcStr = `${leftCost} + ${rightCost} + (${arr[i-1]}*${arr[k]}*${arr[j]}) = ${totalCost}`;
          addStep(11, `int cost = dp[i][k] + dp[k+1][j] + (arr[i-1]*arr[k]*arr[j]);`, calcStr, `Calculate cost for split ${k}`, i, j, k, [
            {r: i, c: k}, 
            {r: k+1, c: j}
          ]);

          if (totalCost < minCostForIJ) {
            minCostForIJ = totalCost;
            dp[i][j] = String(minCostForIJ);
            addStep(14, `dp[${i}][${j}] = cost;`, `New minimum: ${minCostForIJ}`, `Update minimum cost`, i, j, k);
          }
        }
      }
    }

    addStep(19, `return dp[1][n - 1];`, `return ${dp[1][n - 1]}`, `Return final answer`);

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
        algorithmId="mcm"
        codeSnippet={intervalDPData.codeExplanation.code}
        onGenerate={generateSteps}
        player={player}
        requiresArray={true}
      />
    </div>
  );
};
