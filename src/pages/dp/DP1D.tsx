import React, { useEffect, useState } from 'react';
import { useVisualizationPlayer } from '../../hooks/useVisualizationPlayer';
import { dp1DData } from '../../data/algorithms/dp/dp1D';
import { DPAlgorithmLayout } from '../../components/dp/DPAlgorithmLayout';
import { DPVisualState, DPGenerationConfig } from '../../components/dp/DPTypes';
import { AlgorithmState } from '../../types/AlgorithmState';

export const DP1D: React.FC = () => {
  const [states, setStates] = useState<AlgorithmState<DPVisualState>[]>([]);
  const player = useVisualizationPlayer(states, 900);

  const generateSteps = (config: DPGenerationConfig) => {
    let numsStr = config.inputArray || "2,7,9,3,1";
    let nums = numsStr.split(',').map(s => parseInt(s.trim())).filter(n => !isNaN(n));
    if (nums.length === 0) nums = [2, 7, 9, 3, 1];
    
    const n = nums.length;
    const steps: DPVisualState[] = [];
    const timeline: string[] = [];
    
    let dp: string[] = Array(n).fill("-");

    const addStep = (line: number, expr: string, calc: string, tlMsg: string, i?: number) => {
      if (tlMsg) timeline.push(tlMsg);
      steps.push({
        currentLine: line,
        expression: expr,
        calculation: calc,
        stack: [
          { label: 'n', value: String(n) },
          { label: 'i', value: i !== undefined ? String(i) : '-' },
        ],
        heap: [
          { name: 'nums[]', address: '0x100', values: nums.map(String), reads: i !== undefined ? [i] : [], writes: [] },
          { name: 'dp[]', address: '0x200', values: [...dp], reads: [], writes: i !== undefined ? [i] : [] }
        ],
        timeline: [...timeline],
        currentTimelineIndex: timeline.length - 1,
        array1d: {
          name: 'dp Array',
          values: [...dp],
          labels: nums.map(String), // Display nums above DP array
          activeIndex: i,
          compareIndices: i !== undefined && i >= 2 ? [i - 1, i - 2] : undefined
        },
        inputs: [{ label: 'nums Array', value: JSON.stringify(nums) }]
      });
    };

    addStep(2, `int n = nums.size();`, `n = ${n}`, `Initialize variables`);
    
    if (n === 0) {
      addStep(3, `return 0;`, `return 0`, `Array empty, return 0`);
      setStates(steps.map((s, idx) => ({ step: idx, title: s.timeline[s.currentTimelineIndex] || '', description: '', data: s })));
      player.jumpToStep(0);
      player.pause();
      return;
    }

    addStep(6, `vector<int> dp(n, 0);`, `Create dp array of size ${n}`, `Initialize dp array`);

    dp[0] = String(nums[0]);
    addStep(7, `dp[0] = nums[0];`, `dp[0] = ${nums[0]}`, `Base case 0`, 0);

    if (n > 1) {
      dp[1] = String(Math.max(nums[0], nums[1]));
      addStep(8, `dp[1] = max(nums[0], nums[1]);`, `dp[1] = max(${nums[0]}, ${nums[1]}) = ${dp[1]}`, `Base case 1`, 1);
    }

    for (let i = 2; i < n; i++) {
      const skip = parseInt(dp[i - 1]);
      const rob = parseInt(dp[i - 2]) + nums[i];
      const res = Math.max(skip, rob);
      dp[i] = String(res);
      addStep(11, `dp[${i}] = max(dp[${i-1}], dp[${i-2}] + nums[${i}]);`, `max(${skip}, ${parseInt(dp[i-2])} + ${nums[i]}) = ${res}`, `Calculate dp[${i}]`, i);
    }

    addStep(14, `return dp[n - 1];`, `return ${dp[n - 1]}`, `Return result`);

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
        algorithmId="house-robber"
        codeSnippet={dp1DData.codeExplanation.code}
        onGenerate={generateSteps}
        player={player}
        requiresArray={true}
      />
    </div>
  );
};
