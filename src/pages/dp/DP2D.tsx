import React, { useEffect, useState } from 'react';
import { useVisualizationPlayer } from '../../hooks/useVisualizationPlayer';
import { dp2DData } from '../../data/algorithms/dp/dp2D';
import { DPAlgorithmLayout } from '../../components/dp/DPAlgorithmLayout';
import { DPVisualState, DPGenerationConfig } from '../../components/dp/DPTypes';
import { AlgorithmState } from '../../types/AlgorithmState';

export const DP2D: React.FC = () => {
  const [states, setStates] = useState<AlgorithmState<DPVisualState>[]>([]);
  const player = useVisualizationPlayer(states, 900);

  const generateSteps = (config: DPGenerationConfig) => {
    let text1 = config.inputString1 || "abcde";
    let text2 = config.inputString2 || "ace";
    
    if (text1.length > 8) text1 = text1.substring(0, 8); // restrict size for visualizer
    if (text2.length > 8) text2 = text2.substring(0, 8);
    
    const m = text1.length;
    const n = text2.length;
    
    const steps: DPVisualState[] = [];
    const timeline: string[] = [];
    
    // DP array to hold string representations for the visualizer
    const dp: string[][] = Array(m + 1).fill(null).map(() => Array(n + 1).fill("-"));

    const addStep = (line: number, expr: string, calc: string, tlMsg: string, i?: number, j?: number, isCompare: boolean = false) => {
      if (tlMsg) timeline.push(tlMsg);
      
      const compareCells = [];
      if (isCompare && i !== undefined && j !== undefined) {
        if (text1[i - 1] === text2[j - 1]) {
          compareCells.push({ r: i - 1, c: j - 1 });
        } else {
          compareCells.push({ r: i - 1, c: j });
          compareCells.push({ r: i, c: j - 1 });
        }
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
          { name: 'dp[][]', address: '0x300', values: flatDp, reads: [], writes: i !== undefined && j !== undefined ? [i * (n+1) + j] : [] }
        ],
        timeline: [...timeline],
        currentTimelineIndex: timeline.length - 1,
        grid2d: {
          name: 'LCS DP Table',
          rows: ['∅', ...text1.split('')],
          cols: ['∅', ...text2.split('')],
          values: dp.map(r => [...r]),
          activeCell: i !== undefined && j !== undefined ? { r: i, c: j } : undefined,
          compareCells: compareCells
        },
        inputs: [
          { label: 'text1', value: text1 },
          { label: 'text2', value: text2 }
        ]
      });
    };

    addStep(2, `int m = text1.length();\nint n = text2.length();`, `m = ${m}, n = ${n}`, `Initialize lengths`);
    
    addStep(4, `vector<vector<int>> dp(m + 1, vector<int>(n + 1, 0));`, `Create ${m+1}x${n+1} grid`, `Initialize DP table`);

    for (let i = 0; i <= m; i++) dp[i][0] = "0";
    for (let j = 0; j <= n; j++) dp[0][j] = "0";
    addStep(4, `dp initialized with 0s`, `Base cases set`, `Set base cases (0s)`);

    for (let i = 1; i <= m; i++) {
      for (let j = 1; j <= n; j++) {
        const char1 = text1[i - 1];
        const char2 = text2[j - 1];
        
        addStep(8, `if (text1[${i - 1}] == text2[${j - 1}])`, `'${char1}' == '${char2}'`, `Compare characters`, i, j);

        if (char1 === char2) {
          const val = parseInt(dp[i - 1][j - 1]) + 1;
          dp[i][j] = String(val);
          addStep(9, `dp[${i}][${j}] = dp[${i - 1}][${j - 1}] + 1;`, `${parseInt(dp[i - 1][j - 1])} + 1 = ${val}`, `Match found`, i, j, true);
        } else {
          const val1 = parseInt(dp[i - 1][j]);
          const val2 = parseInt(dp[i][j - 1]);
          const maxVal = Math.max(val1, val2);
          dp[i][j] = String(maxVal);
          addStep(11, `dp[${i}][${j}] = max(dp[${i - 1}][${j}], dp[${i}][${j - 1}]);`, `max(${val1}, ${val2}) = ${maxVal}`, `Mismatch`, i, j, true);
        }
      }
    }

    addStep(16, `return dp[m][n];`, `return ${dp[m][n]}`, `Return final answer`);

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
        algorithmId="lcs"
        codeSnippet={dp2DData.codeExplanation.code}
        onGenerate={generateSteps}
        player={player}
        requiresString1={true}
        requiresString2={true}
      />
    </div>
  );
};
