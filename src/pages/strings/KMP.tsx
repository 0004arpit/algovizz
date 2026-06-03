import React, { useEffect, useState } from 'react';
import { useVisualizationPlayer } from '../../hooks/useVisualizationPlayer';
import { kmpData } from '../../data/algorithms/strings/kmp';
import { StringAlgorithmLayout } from '../../components/string/StringAlgorithmLayout';
import { StringVisualState, StringCharacter, DebugMemoryEntry, HeapBlock } from '../../components/string/StringTypes';
import { StringGenerationConfig } from '../../components/string/StringInputPanel';
import { AlgorithmState } from '../../types/AlgorithmState';

export const KMP: React.FC = () => {
  const [states, setStates] = useState<AlgorithmState<StringVisualState>[]>([]);
  const player = useVisualizationPlayer(states, 900);

  const generateSteps = (config: StringGenerationConfig) => {
    const txt = config.text;
    const pat = config.pattern || "";
    
    if (!txt || !pat) return;

    const steps: StringVisualState[] = [];
    const timeline: string[] = [];
    
    const textChars: StringCharacter[] = txt.split('').map((c, i) => ({ char: c, state: 'default', index: i }));
    const patChars: StringCharacter[] = pat.split('').map((c, i) => ({ char: c, state: 'default', index: i }));
    
    const M = pat.length;
    const N = txt.length;
    const lps = Array(M).fill(0);
    
    const formatArr = (arr: number[]) => arr.map(v => String(v));

    const addStep = (line: number, expr: string, calc: string, tlMsg?: string, vars?: any) => {
      if (tlMsg) timeline.push(tlMsg);
      const stack: DebugMemoryEntry[] = [
        { label: 'M (Pat Len)', value: String(M) },
        { label: 'N (Txt Len)', value: String(N) },
        { label: 'i', value: String(vars?.i ?? '-') },
        { label: 'j / len', value: String(vars?.j ?? vars?.len ?? '-') }
      ];

      const heap: HeapBlock[] = [
        { name: 'lps[]', address: '0x100', values: formatArr(lps), reads: [], writes: [] }
      ];

      steps.push({
        text: JSON.parse(JSON.stringify(textChars)),
        pattern: JSON.parse(JSON.stringify(patChars)),
        auxArray: {
            name: 'LPS Array',
            values: [...lps],
            activeIndex: vars?.i !== undefined && vars.isLPS ? vars.i : -1,
            compareIndex: vars?.len !== undefined && vars.isLPS ? vars.len : -1
        },
        pointers: [
            ...(vars?.i !== undefined && !vars.isLPS ? [{ name: 'i', index: vars.i, target: 'text' as const }] : []),
            ...(vars?.j !== undefined && !vars.isLPS ? [{ name: 'j', index: vars.j, target: 'pattern' as const }] : []),
            ...(vars?.i !== undefined && vars.isLPS ? [{ name: 'i', index: vars.i, target: 'pattern' as const }] : []),
            ...(vars?.len !== undefined && vars.isLPS ? [{ name: 'len', index: vars.len, target: 'pattern' as const }] : [])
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

    // Phase 1: Compute LPS
    let len = 0;
    lps[0] = 0;
    let i = 1;
    
    addStep(2, `int len = 0; lps[0] = 0;`, `Initialize LPS`, `Build LPS Array`, { i, len, isLPS: true });

    while (i < M) {
        patChars.forEach(c => c.state = 'default');
        patChars[i].state = 'active';
        patChars[len].state = 'active';

        addStep(6, `if (pat[${i}] == pat[${len}])`, `'${pat[i]}' == '${pat[len]}'`, undefined, { i, len, isLPS: true });

        if (pat[i] === pat[len]) {
            patChars[i].state = 'match';
            patChars[len].state = 'match';
            len++;
            lps[i] = len;
            addStep(8, `lps[${i}] = ${len};`, `Match found`, `LPS Match`, { i, len, isLPS: true });
            i++;
        } else {
            patChars[i].state = 'mismatch';
            patChars[len].state = 'mismatch';
            if (len !== 0) {
                len = lps[len - 1];
                addStep(13, `len = lps[${len}];`, `Fallback len`, `LPS Fallback`, { i, len, isLPS: true });
            } else {
                lps[i] = 0;
                addStep(16, `lps[${i}] = 0;`, `No fallback left`, `LPS Zero`, { i, len, isLPS: true });
                i++;
            }
        }
    }

    patChars.forEach(c => c.state = 'default');
    addStep(23, `computeLPSArray(pat, M, lps);`, `LPS Computed: [${lps.join(',')}]`, `LPS Complete`, { i: 0, j: 0, isLPS: false });

    // Phase 2: KMP Search
    i = 0;
    let j = 0;
    
    while ((N - i) >= (M - j)) {
        textChars.forEach(c => c.state = c.index < i - j ? 'processed' : 'default');
        patChars.forEach(c => c.state = 'default');
        
        for (let k = 0; k < j; k++) patChars[k].state = 'match';
        for (let k = 0; k < j; k++) textChars[i - j + k].state = 'match';

        textChars[i].state = 'active';
        patChars[j].state = 'active';

        addStep(31, `if (pat[${j}] == txt[${i}])`, `'${pat[j]}' == '${txt[i]}'`, undefined, { i, j, isLPS: false });

        if (pat[j] === txt[i]) {
            textChars[i].state = 'match';
            patChars[j].state = 'match';
            j++;
            i++;
            addStep(32, `j++; i++;`, `Characters match`, `Char Match`, { i, j, isLPS: false });
        }
        
        if (j === M) {
            addStep(37, `j = lps[${j} - 1];`, `Match found at ${i - j}! Reset j to ${lps[j - 1]}`, `Pattern Found!`, { i, j, isLPS: false });
            j = lps[j - 1];
        } else if (i < N && pat[j] !== txt[i]) {
            textChars[i].state = 'mismatch';
            patChars[j].state = 'mismatch';
            
            addStep(39, `else if (pat[${j}] != txt[${i}])`, `'${pat[j]}' != '${txt[i]}'`, `Mismatch`, { i, j, isLPS: false });

            if (j !== 0) {
                j = lps[j - 1];
                addStep(41, `j = lps[${j}];`, `Shift pattern using LPS`, `Pattern Shift`, { i, j, isLPS: false });
            } else {
                i = i + 1;
                addStep(43, `i = i + 1;`, `Advance text pointer`, `Advance Text`, { i, j, isLPS: false });
            }
        }
    }
    
    textChars.forEach(c => c.state = 'processed');
    patChars.forEach(c => c.state = 'default');
    addStep(46, `}`, `Search completed`, `Search Complete`, { i, j, isLPS: false });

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
      text: 'ABABDABACDABABCABAB',
      pattern: 'ABABCABAB',
      isCustom: false
    });
  }, []);

  return (
    <div className="leetcode-layout">
      <StringAlgorithmLayout 
        algorithmId="kmp" 
        codeSnippet={kmpData.codeExplanation.code}
        onGenerate={generateSteps}
        player={player}
        requiresPattern={true}
      />
    </div>
  );
};
