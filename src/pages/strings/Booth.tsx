import React, { useEffect, useState } from 'react';
import { useVisualizationPlayer } from '../../hooks/useVisualizationPlayer';
import { boothData } from '../../data/algorithms/strings/booth';
import { StringAlgorithmLayout } from '../../components/string/StringAlgorithmLayout';
import { StringVisualState, StringCharacter, DebugMemoryEntry, HeapBlock } from '../../components/string/StringTypes';
import { StringGenerationConfig } from '../../components/string/StringInputPanel';
import { AlgorithmState } from '../../types/AlgorithmState';

export const Booth: React.FC = () => {
  const [states, setStates] = useState<AlgorithmState<StringVisualState>[]>([]);
  const player = useVisualizationPlayer(states, 900);

  const generateSteps = (config: StringGenerationConfig) => {
    const rawTxt = config.text;
    if (!rawTxt) return;

    const txt = rawTxt + rawTxt;
    const n = txt.length;
    const f = Array(n).fill(-1);
    
    const steps: StringVisualState[] = [];
    const timeline: string[] = [];
    
    const formatArr = (arr: number[]) => arr.map(v => String(v));

    const addStep = (line: number, expr: string, calc: string, tlMsg?: string, vars?: any) => {
      if (tlMsg) timeline.push(tlMsg);
      const stack: DebugMemoryEntry[] = [
        { label: 'n (S+S Len)', value: String(n) },
        { label: 'k (Best Rot)', value: String(vars?.k ?? '-') },
        { label: 'j (Current)', value: String(vars?.j ?? '-') },
        { label: 'i (Fail Ptr)', value: String(vars?.i ?? '-') }
      ];

      const heap: HeapBlock[] = [
        { name: 'f[]', address: '0x100', values: formatArr(f), reads: [], writes: [] }
      ];

      const textChars: StringCharacter[] = txt.split('').map((c, idx) => ({ char: c, state: 'default', index: idx }));
      
      // Highlight the current best rotation candidate window
      if (vars?.k !== undefined) {
          for(let p = 0; p < rawTxt.length; p++) {
              if (vars.k + p < n) textChars[vars.k + p].state = 'processed';
          }
      }

      if (vars?.j !== undefined) {
          textChars[vars.j].state = 'active';
      }

      if (vars?.compareIdx !== undefined && vars.compareIdx >= 0 && vars.compareIdx < n) {
          textChars[vars.compareIdx].state = vars.matchState || 'processing';
      }
      
      steps.push({
        text: textChars,
        auxArray: {
            name: 'Failure Array (f)',
            values: [...f],
            activeIndex: vars?.j !== undefined && vars?.k !== undefined ? vars.j - vars.k : -1,
            compareIndex: vars?.i !== undefined ? vars.i : -1
        },
        pointers: [
            ...(vars?.k !== undefined ? [{ name: 'k', index: vars.k, target: 'text' as const }] : []),
            ...(vars?.j !== undefined ? [{ name: 'j', index: vars.j, target: 'text' as const }] : []),
            ...(vars?.compareIdx !== undefined ? [{ name: 'comp', index: vars.compareIdx, target: 'text' as const }] : [])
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

    let k = 0;
    addStep(5, `int k = 0;`, `Initialize least rotation k = 0`, `Initialize`, { k });

    for (let j = 1; j < n; j++) {
        let sj = txt[j];
        let i = f[j - k - 1];
        
        addStep(8, `int sj = s[j]; int i = f[j - k - 1];`, `sj='${sj}', i=${i}`, `Start inner loop for j=${j}`, { k, j, i });

        while (i !== -1 && sj !== txt[k + i + 1]) {
            const compIdx = k + i + 1;
            addStep(10, `while(i != -1 && sj != s[k + i + 1])`, `'${sj}' != '${txt[compIdx]}'`, `Mismatch`, { k, j, i, compareIdx: compIdx, matchState: 'mismatch' });
            
            if (sj < txt[compIdx]) {
                k = j - i - 1;
                addStep(12, `k = j - i - 1;`, `k updated to ${k}`, `Update k (Better Rot found)`, { k, j, i, compareIdx: compIdx });
            }
            i = f[i];
            addStep(14, `i = f[i];`, `i backtracked to ${i}`, `Backtrack i`, { k, j, i });
        }
        
        const compIdx2 = k + i + 1;
        if (i !== -1 && compIdx2 < n) {
             addStep(10, `while(...)`, `'${sj}' == '${txt[compIdx2]}'`, `Match`, { k, j, i, compareIdx: compIdx2, matchState: 'match' });
        }

        if (sj !== txt[k + i + 1]) {
            if (sj < txt[k]) {
                k = j;
                addStep(19, `k = j;`, `k updated to ${k}`, `Update k (New min char)`, { k, j, i, compareIdx: k });
            }
            f[j - k] = -1;
            addStep(21, `f[j - k] = -1;`, `f[${j - k}] = -1`, `Update Failure`, { k, j, i });
        } else {
            f[j - k] = i + 1;
            addStep(23, `f[j - k] = i + 1;`, `f[${j - k}] = ${i + 1}`, `Update Failure`, { k, j, i });
        }
    }

    addStep(27, `return k;`, `Min rotation index: ${k}`, `Complete`, { k });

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
      text: 'bbaaccaadd',
      isCustom: false
    });
  }, []);

  return (
    <div className="leetcode-layout">
      <StringAlgorithmLayout 
        algorithmId="booth" 
        codeSnippet={boothData.codeExplanation.code}
        onGenerate={generateSteps}
        player={player}
        requiresPattern={false}
      />
    </div>
  );
};
