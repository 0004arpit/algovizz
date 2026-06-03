import React, { useEffect, useState } from 'react';
import { useVisualizationPlayer } from '../../hooks/useVisualizationPlayer';
import { subsequenceDPData } from '../../data/algorithms/dp/subsequenceDP';
import { DPAlgorithmLayout } from '../../components/dp/DPAlgorithmLayout';
import { DPVisualState, DPGenerationConfig } from '../../components/dp/DPTypes';
import { AlgorithmState } from '../../types/AlgorithmState';

export const SubsequenceDP: React.FC = () => {
  const [states, setStates] = useState<AlgorithmState<DPVisualState>[]>([]);
  const player = useVisualizationPlayer(states, 900);

  const generateSteps = (config: DPGenerationConfig) => {
    let numsStr = config.inputArray || "10,9,2,5,3,7,101,18";
    let nums = numsStr.split(',').map(s => parseInt(s.trim())).filter(n => !isNaN(n));
    if (nums.length === 0) nums = [10, 9, 2, 5, 3, 7, 101, 18];
    if (nums.length > 10) nums = nums.slice(0, 10);
    
    const n = nums.length;
    const steps: DPVisualState[] = [];
    const timeline: string[] = [];
    
    let dp: string[] = Array(n).fill("1");
    let maxLIS = 1;

    const addStep = (line: number, expr: string, calc: string, tlMsg: string, i?: number, j?: number) => {
      if (tlMsg) timeline.push(tlMsg);
      steps.push({
        currentLine: line,
        expression: expr,
        calculation: calc,
        stack: [
          { label: 'n', value: String(n) },
          { label: 'maxLIS', value: String(maxLIS) },
          { label: 'i', value: i !== undefined ? String(i) : '-' },
          { label: 'j', value: j !== undefined ? String(j) : '-' },
        ],
        heap: [
          { name: 'nums[]', address: '0x100', values: nums.map(String), reads: i !== undefined ? (j !== undefined ? [i, j] : [i]) : [], writes: [] },
          { name: 'dp[]', address: '0x200', values: [...dp], reads: j !== undefined ? [j] : [], writes: i !== undefined && j !== undefined ? [i] : [] }
        ],
        timeline: [...timeline],
        currentTimelineIndex: timeline.length - 1,
        array1d: {
          name: 'dp Array',
          values: [...dp],
          labels: nums.map(String),
          activeIndex: i,
          compareIndices: j !== undefined ? [j] : undefined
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

    addStep(4, `vector<int> dp(n, 1);`, `Create dp array of size ${n} with 1s`, `Initialize dp array`, undefined, undefined);

    for (let i = 1; i < n; i++) {
      addStep(7, `for (int i = 1; i < n; i++)`, `i = ${i}, nums[${i}] = ${nums[i]}`, `Move i to ${i}`, i);
      for (let j = 0; j < i; j++) {
        addStep(8, `for (int j = 0; j < i; j++)`, `j = ${j}, nums[${j}] = ${nums[j]}`, `Compare with j = ${j}`, i, j);
        addStep(9, `if (nums[i] > nums[j])`, `${nums[i]} > ${nums[j]} ? ${nums[i] > nums[j]}`, `Check condition`, i, j);
        if (nums[i] > nums[j]) {
          const possibleNewLength = parseInt(dp[j]) + 1;
          const oldLength = parseInt(dp[i]);
          if (possibleNewLength > oldLength) {
            dp[i] = String(possibleNewLength);
          }
          addStep(10, `dp[i] = max(dp[i], dp[j] + 1);`, `max(${oldLength}, ${parseInt(dp[j])} + 1) = ${dp[i]}`, `Update dp[${i}]`, i, j);
        }
      }
      
      if (parseInt(dp[i]) > maxLIS) {
        maxLIS = parseInt(dp[i]);
      }
      addStep(13, `maxLIS = max(maxLIS, dp[i]);`, `maxLIS = ${maxLIS}`, `Update global maxLIS`, i);
    }

    addStep(16, `return maxLIS;`, `return ${maxLIS}`, `Return final answer`);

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
        algorithmId="lis"
        codeSnippet={subsequenceDPData.codeExplanation.code}
        onGenerate={generateSteps}
        player={player}
        requiresArray={true}
      />
    </div>
  );
};
