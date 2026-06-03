import React, { useEffect, useState } from 'react';
import { useVisualizationPlayer } from '../../hooks/useVisualizationPlayer';
import { zAlgorithmData } from '../../data/algorithms/strings/zAlgorithm';
import { StringAlgorithmLayout } from '../../components/string/StringAlgorithmLayout';
import { StringVisualState, StringCharacter, DebugMemoryEntry, HeapBlock } from '../../components/string/StringTypes';
import { StringGenerationConfig } from '../../components/string/StringInputPanel';
import { AlgorithmState } from '../../types/AlgorithmState';

export const ZAlgorithm: React.FC = () => {
  const [states, setStates] = useState<AlgorithmState<StringVisualState>[]>([]);
  const player = useVisualizationPlayer(states, 900);

  const generateSteps = (config: StringGenerationConfig) => {
    const txt = config.text;
    const pat = config.pattern || "";
    
    if (!txt || !pat) return;

    const concat = pat + "$" + txt;
    const n = concat.length;
    const Z = Array(n).fill(0);
    
    const steps: StringVisualState[] = [];
    const timeline: string[] = [];
    
    const textChars: StringCharacter[] = concat.split('').map((c, i) => ({ char: c, state: 'default', index: i }));
    
    const formatArr = (arr: number[]) => arr.map(v => String(v));

    const addStep = (line: number, expr: string, calc: string, tlMsg?: string, vars?: any) => {
      if (tlMsg) timeline.push(tlMsg);
      const stack: DebugMemoryEntry[] = [
        { label: 'n (Len)', value: String(n) },
        { label: 'i', value: String(vars?.i ?? '-') },
        { label: 'L (Box Left)', value: String(vars?.L ?? '-') },
        { label: 'R (Box Right)', value: String(vars?.R ?? '-') },
        { label: 'k (i - L)', value: String(vars?.k ?? '-') }
      ];

      const heap: HeapBlock[] = [
        { name: 'Z[]', address: '0x100', values: formatArr(Z), reads: [], writes: [] }
      ];

      // Highlight the box
      if (vars?.L !== undefined && vars?.R !== undefined) {
          textChars.forEach(c => c.state = 'default');
          for(let p=vars.L; p<=vars.R; p++) {
              if (p >= 0 && p < n) textChars[p].state = 'processed';
          }
      }

      if (vars?.i !== undefined) {
          textChars[vars.i].state = 'active';
      }

      steps.push({
        text: JSON.parse(JSON.stringify(textChars)),
        auxArray: {
            name: 'Z Array',
            values: [...Z],
            activeIndex: vars?.i !== undefined ? vars.i : -1,
            compareIndex: vars?.k !== undefined ? vars.k : -1
        },
        pointers: [
            ...(vars?.i !== undefined ? [{ name: 'i', index: vars.i, target: 'text' as const }] : []),
            ...(vars?.L !== undefined ? [{ name: 'L', index: vars.L, target: 'text' as const }] : []),
            ...(vars?.R !== undefined ? [{ name: 'R', index: vars.R, target: 'text' as const }] : [])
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

    let L = 0, R = 0;
    addStep(4, `L = R = 0;`, `Initialize box [0, 0]`, `Initialize Z-Box`, { i: 0, L, R });

    for (let i = 1; i < n; ++i) {
        addStep(6, `if (i > R)`, `${i} > ${R}`, undefined, { i, L, R });

        if (i > R) {
            L = R = i;
            addStep(7, `L = R = i;`, `Box reset to [${L}, ${R}]`, `Reset Box`, { i, L, R });
            
            while (R < n && concat[R - L] === concat[R]) {
                textChars[R - L].state = 'match';
                textChars[R].state = 'match';
                addStep(8, `str[R - L] == str[R]`, `'${concat[R - L]}' == '${concat[R]}'`, `Match Characters`, { i, L, R });
                R++;
            }
            if (R < n) {
                textChars[R - L].state = 'mismatch';
                textChars[R].state = 'mismatch';
                addStep(8, `str[R - L] != str[R]`, `'${concat[R - L]}' != '${concat[R]}'`, `Mismatch Found`, { i, L, R });
            }

            Z[i] = R - L;
            R--;
            addStep(10, `Z[i] = R - L; R--;`, `Z[${i}] = ${Z[i]}`, `Update Z[i]`, { i, L, R });
        } else {
            let k = i - L;
            addStep(14, `k = i - L;`, `k = ${k}`, `Calculate k`, { i, L, R, k });
            
            addStep(15, `if (Z[k] < R - i + 1)`, `${Z[k]} < ${R - i + 1}`, undefined, { i, L, R, k });
            if (Z[k] < R - i + 1) {
                Z[i] = Z[k];
                addStep(16, `Z[i] = Z[k];`, `Z[${i}] = ${Z[i]} (Inside box)`, `Copy Z value`, { i, L, R, k });
            } else {
                L = i;
                addStep(18, `L = i;`, `L updated to ${L}`, `Update L`, { i, L, R, k });
                
                while (R < n && concat[R - L] === concat[R]) {
                    textChars[R - L].state = 'match';
                    textChars[R].state = 'match';
                    addStep(19, `str[R - L] == str[R]`, `'${concat[R - L]}' == '${concat[R]}'`, `Match Characters`, { i, L, R, k });
                    R++;
                }
                if (R < n) {
                    textChars[R - L].state = 'mismatch';
                    textChars[R].state = 'mismatch';
                    addStep(19, `str[R - L] != str[R]`, `'${concat[R - L]}' != '${concat[R]}'`, `Mismatch Found`, { i, L, R, k });
                }

                Z[i] = R - L;
                R--;
                addStep(21, `Z[i] = R - L; R--;`, `Z[${i}] = ${Z[i]}`, `Update Z[i]`, { i, L, R, k });
            }
        }
    }

    addStep(29, `getZarr(concat, Z);`, `Z-array computed`, `Complete`, { i: 0, L, R });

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
      text: 'aabxaabxcaabxaabxay',
      pattern: 'aabx',
      isCustom: false
    });
  }, []);

  return (
    <div className="leetcode-layout">
      <StringAlgorithmLayout 
        algorithmId="z-algorithm" 
        codeSnippet={zAlgorithmData.codeExplanation.code}
        onGenerate={generateSteps}
        player={player}
        requiresPattern={true}
      />
    </div>
  );
};
