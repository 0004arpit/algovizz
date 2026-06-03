import React, { useEffect, useState } from 'react';
import { useVisualizationPlayer } from '../../hooks/useVisualizationPlayer';
import { stringDPData } from '../../data/algorithms/dp/stringDP';
import { DPAlgorithmLayout } from '../../components/dp/DPAlgorithmLayout';
import { DPVisualState, DPGenerationConfig } from '../../components/dp/DPTypes';
import { AlgorithmState } from '../../types/AlgorithmState';

export const StringDP: React.FC = () => {
  const [states, setStates] = useState<AlgorithmState<DPVisualState>[]>([]);
  const player = useVisualizationPlayer(states, 900);

  const generateSteps = (config: DPGenerationConfig) => {
    let word1 = config.inputString1 || "horse";
    let word2 = config.inputString2 || "ros";
    
    if (word1.length > 8) word1 = word1.substring(0, 8); // restrict size for visualizer
    if (word2.length > 8) word2 = word2.substring(0, 8);
    
    const m = word1.length;
    const n = word2.length;
    
    const steps: DPVisualState[] = [];
    const timeline: string[] = [];
    
    const dp: string[][] = Array(m + 1).fill(null).map(() => Array(n + 1).fill("-"));

    const addStep = (line: number, expr: string, calc: string, tlMsg: string, i?: number, j?: number, compareCells: {r: number, c: number}[] = []) => {
      if (tlMsg) timeline.push(tlMsg);
      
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
          name: 'Edit Distance DP Table',
          rows: ['∅', ...word1.split('')],
          cols: ['∅', ...word2.split('')],
          values: dp.map(r => [...r]),
          activeCell: i !== undefined && j !== undefined ? { r: i, c: j } : undefined,
          compareCells: compareCells
        },
        inputs: [
          { label: 'word1', value: word1 },
          { label: 'word2', value: word2 }
        ]
      });
    };

    addStep(2, `int m = word1.length(), n = word2.length();`, `m = ${m}, n = ${n}`, `Initialize lengths`);
    addStep(3, `vector<vector<int>> dp(m + 1, vector<int>(n + 1));`, `Create ${m+1}x${n+1} grid`, `Initialize DP table`);

    for (let i = 0; i <= m; i++) dp[i][0] = String(i);
    addStep(5, `for (int i = 0; i <= m; i++) dp[i][0] = i;`, `Set first column`, `Base cases (Deletions)`);

    for (let j = 0; j <= n; j++) dp[0][j] = String(j);
    addStep(6, `for (int j = 0; j <= n; j++) dp[0][j] = j;`, `Set first row`, `Base cases (Insertions)`);

    for (let i = 1; i <= m; i++) {
      for (let j = 1; j <= n; j++) {
        const char1 = word1[i - 1];
        const char2 = word2[j - 1];
        
        addStep(10, `if (word1[${i - 1}] == word2[${j - 1}])`, `'${char1}' == '${char2}'`, `Compare characters`, i, j);

        if (char1 === char2) {
          dp[i][j] = dp[i - 1][j - 1];
          addStep(11, `dp[${i}][${j}] = dp[${i - 1}][${j - 1}];`, `Match -> Inherit ${dp[i-1][j-1]}`, `Match: No operation`, i, j, [{r: i-1, c: j-1}]);
        } else {
          const insertCost = parseInt(dp[i][j - 1]);
          const deleteCost = parseInt(dp[i - 1][j]);
          const replaceCost = parseInt(dp[i - 1][j - 1]);
          const minCost = Math.min(insertCost, deleteCost, replaceCost);
          
          dp[i][j] = String(1 + minCost);
          addStep(13, `dp[${i}][${j}] = 1 + min(delete, insert, replace);`, `1 + min(${deleteCost}, ${insertCost}, ${replaceCost}) = ${1 + minCost}`, `Mismatch: Minimum operation`, i, j, [
            {r: i-1, c: j}, // delete
            {r: i, c: j-1}, // insert
            {r: i-1, c: j-1} // replace
          ]);
        }
      }
    }

    addStep(19, `return dp[m][n];`, `return ${dp[m][n]}`, `Return final answer`);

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
        algorithmId="edit-distance"
        codeSnippet={stringDPData.codeExplanation.code}
        onGenerate={generateSteps}
        player={player}
        requiresString1={true}
        requiresString2={true}
      />
    </div>
  );
};
