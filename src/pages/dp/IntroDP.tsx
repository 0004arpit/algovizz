import React, { useEffect, useState } from 'react';
import { useVisualizationPlayer } from '../../hooks/useVisualizationPlayer';
import { introDPData } from '../../data/algorithms/dp/introDP';
import { DPAlgorithmLayout } from '../../components/dp/DPAlgorithmLayout';
import { DPVisualState, DPGenerationConfig } from '../../components/dp/DPTypes';
import { AlgorithmState } from '../../types/AlgorithmState';

export const IntroDP: React.FC = () => {
  const [states, setStates] = useState<AlgorithmState<DPVisualState>[]>([]);
  const player = useVisualizationPlayer(states, 900);

  const generateSteps = (config: DPGenerationConfig) => {
    let n = config.target !== undefined ? config.target : 7;
    if (n < 0) n = 0;
    if (n > 20) n = 20; // limit to prevent large arrays

    const steps: DPVisualState[] = [];
    const timeline: string[] = [];
    
    let dp: string[] = Array(n + 1).fill("-");

    const addStep = (line: number, expr: string, calc: string, tlMsg: string, i?: number) => {
      timeline.push(tlMsg);
      steps.push({
        currentLine: line,
        expression: expr,
        calculation: calc,
        stack: [
          { label: 'n', value: String(n) },
          { label: 'i', value: i !== undefined ? String(i) : '-' },
        ],
        heap: [
          { name: 'dp[]', address: '0x100', values: [...dp], reads: [], writes: i !== undefined ? [i] : [] }
        ],
        timeline: [...timeline],
        currentTimelineIndex: timeline.length - 1,
        array1d: {
          name: 'dp Array',
          values: [...dp],
          labels: Array.from({length: n + 1}, (_, idx) => String(idx)),
          activeIndex: i,
          compareIndices: i !== undefined && i >= 2 ? [i - 1, i - 2] : undefined
        },
        inputs: [{ label: 'n (Target)', value: String(n) }]
      });
    };

    // Edge cases
    addStep(2, `if (n <= 1) return n;`, `n = ${n}`, `Check base cases`);
    if (n <= 1) {
      addStep(2, `return n;`, `return ${n}`, `Return base case result`);
      setStates(steps.map((s, idx) => ({ step: idx, title: s.timeline[s.currentTimelineIndex] || '', description: '', data: s })));
      player.jumpToStep(0);
      player.pause();
      return;
    }

    addStep(3, `vector<int> dp(n + 1, 0);`, `Create dp array of size ${n + 1}`, `Initialize array`);

    dp[0] = "0";
    addStep(4, `dp[0] = 0;`, `dp[0] = 0`, `Set base case dp[0] = 0`, 0);

    dp[1] = "1";
    addStep(5, `dp[1] = 1;`, `dp[1] = 1`, `Set base case dp[1] = 1`, 1);

    for (let i = 2; i <= n; i++) {
      const v1 = parseInt(dp[i - 1]);
      const v2 = parseInt(dp[i - 2]);
      const sum = v1 + v2;
      
      dp[i] = String(sum);
      addStep(7, `dp[${i}] = dp[${i - 1}] + dp[${i - 2}]`, `dp[${i}] = ${v1} + ${v2} = ${sum}`, `Calculate dp[${i}]`, i);
    }

    addStep(9, `return dp[n];`, `return dp[${n}] = ${dp[n]}`, `Return final answer`);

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
    generateSteps({ target: 7 });
  }, []);

  return (
    <div className="leetcode-layout">
      <DPAlgorithmLayout
        algorithmId="fibonacci"
        codeSnippet={introDPData.codeExplanation.code}
        onGenerate={generateSteps}
        player={player}
        requiresTarget={true}
      />
    </div>
  );
};
