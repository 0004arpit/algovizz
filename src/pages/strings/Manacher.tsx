import React, { useEffect, useState } from 'react';
import { useVisualizationPlayer } from '../../hooks/useVisualizationPlayer';
import { manacherData } from '../../data/algorithms/strings/manacher';
import { StringAlgorithmLayout } from '../../components/string/StringAlgorithmLayout';
import { StringVisualState, StringCharacter, DebugMemoryEntry, HeapBlock } from '../../components/string/StringTypes';
import { StringGenerationConfig } from '../../components/string/StringInputPanel';
import { AlgorithmState } from '../../types/AlgorithmState';

export const Manacher: React.FC = () => {
  const [states, setStates] = useState<AlgorithmState<StringVisualState>[]>([]);
  const player = useVisualizationPlayer(states, 900);

  const generateSteps = (config: StringGenerationConfig) => {
    const rawTxt = config.text;
    if (!rawTxt) return;

    const txt = '^#' + rawTxt.split('').join('#') + '#$';
    const n = txt.length;
    const P = Array(n).fill(0);
    
    const steps: StringVisualState[] = [];
    const timeline: string[] = [];
    
    const formatArr = (arr: number[]) => arr.map(v => String(v));

    const addStep = (line: number, expr: string, calc: string, tlMsg?: string, vars?: any) => {
      if (tlMsg) timeline.push(tlMsg);
      const stack: DebugMemoryEntry[] = [
        { label: 'C (Center)', value: String(vars?.C ?? '-') },
        { label: 'R (Right Bound)', value: String(vars?.R ?? '-') },
        { label: 'i (Current)', value: String(vars?.i ?? '-') },
        { label: 'mirror', value: String(vars?.mirror ?? '-') },
        { label: 'P[i]', value: vars?.i !== undefined ? String(P[vars.i]) : '-' }
      ];

      const heap: HeapBlock[] = [
        { name: 'P[]', address: '0x100', values: formatArr(P), reads: [], writes: [] }
      ];

      const textChars: StringCharacter[] = txt.split('').map((c, idx) => ({ char: c, state: 'default', index: idx }));
      
      // Highlight the active palindrome bounds
      if (vars?.i !== undefined) {
          const radius = P[vars.i];
          for(let k = vars.i - radius; k <= vars.i + radius; k++) {
              if (k >= 0 && k < n) textChars[k].state = 'processed'; // base color for palindrome
          }
          textChars[vars.i].state = 'active'; // center
      }
      
      if (vars?.compareLeft !== undefined && vars?.compareRight !== undefined) {
          textChars[vars.compareLeft].state = vars.matchState || 'processing';
          textChars[vars.compareRight].state = vars.matchState || 'processing';
      }

      steps.push({
        text: textChars,
        auxArray: {
            name: 'P Array',
            values: [...P],
            activeIndex: vars?.i !== undefined ? vars.i : -1,
            compareIndex: vars?.mirror !== undefined ? vars.mirror : -1
        },
        pointers: [
            ...(vars?.C !== undefined ? [{ name: 'C', index: vars.C, target: 'text' as const }] : []),
            ...(vars?.R !== undefined ? [{ name: 'R', index: vars.R, target: 'text' as const }] : []),
            ...(vars?.mirror !== undefined ? [{ name: 'mirror', index: vars.mirror, target: 'text' as const }] : [])
        ],
        currentLine: line,
        expression: expr,
        calculation: calc,
        stack,
        heap,
        timeline: [...timeline],
        currentTimelineIndex: timeline.length - 1
      });
    };

    addStep(2, `string ret = "^"; ...`, `Transformed: ${txt}`, `Preprocess String`);
    
    let C = 0, R = 0;
    addStep(15, `int C = 0, R = 0;`, `Initialize C=0, R=0`, `Initialize`, { C, R });

    for (let i = 1; i < n - 1; i++) {
        let mirror = 2 * C - i;
        addStep(18, `int mirror = 2 * C - i;`, `mirror = 2*${C} - ${i} = ${mirror}`, `Find Mirror`, { C, R, i, mirror });

        addStep(20, `if (R > i)`, `${R} > ${i}`, undefined, { C, R, i, mirror });
        if (R > i) {
            P[i] = Math.min(R - i, P[mirror]);
            addStep(21, `P[i] = min(R - i, P[mirror]);`, `P[${i}] = min(${R - i}, ${P[mirror]}) = ${P[i]}`, `Copy from Mirror`, { C, R, i, mirror });
        } else {
            addStep(21, `// R <= i`, `Outside boundary, P[${i}] = 0`, `Outside Bound`, { C, R, i, mirror });
        }

        while (txt[i + 1 + P[i]] === txt[i - 1 - P[i]]) {
            const left = i - 1 - P[i];
            const right = i + 1 + P[i];
            addStep(24, `T[i + 1 + P[i]] == T[i - 1 - P[i]]`, `'${txt[right]}' == '${txt[left]}'`, `Expand Match`, { C, R, i, mirror, compareLeft: left, compareRight: right, matchState: 'match' });
            P[i]++;
        }
        
        const leftFail = i - 1 - P[i];
        const rightFail = i + 1 + P[i];
        if (leftFail >= 0 && rightFail < n) {
             addStep(24, `T[i + 1 + P[i]] != T[i - 1 - P[i]]`, `'${txt[rightFail]}' != '${txt[leftFail]}'`, `Expand Mismatch`, { C, R, i, mirror, compareLeft: leftFail, compareRight: rightFail, matchState: 'mismatch' });
        }

        addStep(28, `if (i + P[i] > R)`, `${i + P[i]} > ${R}`, undefined, { C, R, i, mirror });
        if (i + P[i] > R) {
            C = i;
            R = i + P[i];
            addStep(29, `C = i; R = i + P[i];`, `C=${C}, R=${R}`, `Update Boundaries`, { C, R, i, mirror });
        }
    }

    let maxLen = 0;
    let centerIndex = 0;
    for (let i = 1; i < n - 1; i++) {
        if (P[i] > maxLen) {
            maxLen = P[i];
            centerIndex = i;
        }
    }

    addStep(48, `return s.substr(...);`, `Longest palindrome len: ${maxLen}`, `Complete`, { C, R });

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
      text: 'abacaba',
      isCustom: false
    });
  }, []);

  return (
    <div className="leetcode-layout">
      <StringAlgorithmLayout 
        algorithmId="manacher" 
        codeSnippet={manacherData.codeExplanation.code}
        onGenerate={generateSteps}
        player={player}
        requiresPattern={false}
      />
    </div>
  );
};
