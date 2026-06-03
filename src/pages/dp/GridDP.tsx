import React, { useEffect, useState } from 'react';
import { useVisualizationPlayer } from '../../hooks/useVisualizationPlayer';
import { gridDPData } from '../../data/algorithms/dp/gridDP';
import { DPAlgorithmLayout } from '../../components/dp/DPAlgorithmLayout';
import { DPVisualState, DPGenerationConfig } from '../../components/dp/DPTypes';
import { AlgorithmState } from '../../types/AlgorithmState';

export const GridDP: React.FC = () => {
  const [states, setStates] = useState<AlgorithmState<DPVisualState>[]>([]);
  const player = useVisualizationPlayer(states, 900);

  const generateSteps = (config: DPGenerationConfig) => {
    let m = config.rows !== undefined ? config.rows : 3;
    let n = config.cols !== undefined ? config.cols : 4;
    
    if (m > 6) m = 6;
    if (n > 6) n = 6;
    if (m < 1) m = 1;
    if (n < 1) n = 1;
    
    const steps: DPVisualState[] = [];
    const timeline: string[] = [];
    
    const dp: string[][] = Array(m).fill(null).map(() => Array(n).fill("-"));

    const addStep = (line: number, expr: string, calc: string, tlMsg: string, i?: number, j?: number, isCompare: boolean = false) => {
      if (tlMsg) timeline.push(tlMsg);
      
      const compareCells = [];
      if (isCompare && i !== undefined && j !== undefined) {
        compareCells.push({ r: i - 1, c: j });
        compareCells.push({ r: i, c: j - 1 });
      }

      const flatDp = dp.flat();

      steps.push({
        currentLine: line,
        expression: expr,
        calculation: calc,
        stack: [
          { label: 'm', value: String(m) },
          { label: 'n', value: String(n) },
          { label: 'i', value: i !== undefined ? String(i) : '-' },
          { label: 'j', value: j !== undefined ? String(j) : '-' },
        ],
        heap: [
          { name: 'dp[][]', address: '0x300', values: flatDp, reads: [], writes: i !== undefined && j !== undefined ? [i * n + j] : [] }
        ],
        timeline: [...timeline],
        currentTimelineIndex: timeline.length - 1,
        grid2d: {
          name: 'Unique Paths DP Table',
          rows: Array.from({length: m}, (_, i) => String(i)),
          cols: Array.from({length: n}, (_, i) => String(i)),
          values: dp.map(r => [...r]),
          activeCell: i !== undefined && j !== undefined ? { r: i, c: j } : undefined,
          compareCells: compareCells
        },
        inputs: [
          { label: 'Rows (m)', value: String(m) },
          { label: 'Cols (n)', value: String(n) }
        ]
      });
    };

    addStep(2, `vector<vector<int>> dp(m, vector<int>(n, 1));`, `Create ${m}x${n} grid of 1s`, `Initialize grid`);

    for (let i = 0; i < m; i++) dp[i][0] = "1";
    for (let j = 0; j < n; j++) dp[0][j] = "1";
    
    // Fill the rest of the array with "-" visually until we calculate it, 
    // even though C++ initializes it with 1. We will simulate calculating the rest for visual clarity.

    addStep(4, `for (int i = 1; i < m; i++)`, `Set base cases`, `Base cases set`);

    for (let i = 1; i < m; i++) {
      for (let j = 1; j < n; j++) {
        const top = parseInt(dp[i - 1][j]);
        const left = parseInt(dp[i][j - 1]);
        const sum = top + left;
        
        dp[i][j] = String(sum);
        addStep(6, `dp[${i}][${j}] = dp[${i - 1}][${j}] + dp[${i}][${j - 1}];`, `${top} + ${left} = ${sum}`, `Calculate dp[${i}][${j}]`, i, j, true);
      }
    }

    addStep(10, `return dp[m - 1][n - 1];`, `return ${dp[m - 1][n - 1]}`, `Return final answer`);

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
        algorithmId="unique-paths"
        codeSnippet={gridDPData.codeExplanation.code}
        onGenerate={generateSteps}
        player={player}
        requiresRows={true}
        requiresCols={true}
      />
    </div>
  );
};
