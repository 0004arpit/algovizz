import React, { useEffect, useState } from 'react';
import { useVisualizationPlayer } from '../../hooks/useVisualizationPlayer';
import { rabinKarpData } from '../../data/algorithms/strings/rabinKarp';
import { StringAlgorithmLayout } from '../../components/string/StringAlgorithmLayout';
import { StringVisualState, StringCharacter, DebugMemoryEntry } from '../../components/string/StringTypes';
import { StringGenerationConfig } from '../../components/string/StringInputPanel';
import { AlgorithmState } from '../../types/AlgorithmState';

export const RabinKarp: React.FC = () => {
  const [states, setStates] = useState<AlgorithmState<StringVisualState>[]>([]);
  const player = useVisualizationPlayer(states, 900);

  const generateSteps = (config: StringGenerationConfig) => {
    const txt = config.text;
    const pat = config.pattern || "";
    
    if (!txt || !pat || pat.length > txt.length) return;

    const M = pat.length;
    const N = txt.length;
    const q = 101; // prime
    const d = 256;
    
    const steps: StringVisualState[] = [];
    const timeline: string[] = [];
    
    const textChars: StringCharacter[] = txt.split('').map((c, i) => ({ char: c, state: 'default', index: i }));
    const patChars: StringCharacter[] = pat.split('').map((c, i) => ({ char: c, state: 'default', index: i }));
    
    const addStep = (line: number, expr: string, calc: string, tlMsg?: string, vars?: any) => {
      if (tlMsg) timeline.push(tlMsg);
      const stack: DebugMemoryEntry[] = [
        { label: 'M (Pat Len)', value: String(M) },
        { label: 'N (Txt Len)', value: String(N) },
        { label: 'i', value: String(vars?.i ?? '-') },
        { label: 'q (Prime)', value: String(q) },
        { label: 'd (Radix)', value: String(d) }
      ];

      // Highlight Window
      textChars.forEach(c => c.state = 'default');
      patChars.forEach(c => c.state = 'default');
      
      if (vars?.i !== undefined) {
          for (let k = 0; k < M; k++) {
              if (vars.i + k < N) textChars[vars.i + k].state = 'active';
              patChars[k].state = 'active';
          }
      }
      
      // Override for exact char comparison highlight
      if (vars?.j !== undefined && vars?.i !== undefined) {
          textChars[vars.i + vars.j].state = vars.matchState || 'processing';
          patChars[vars.j].state = vars.matchState || 'processing';
      }

      steps.push({
        text: JSON.parse(JSON.stringify(textChars)),
        pattern: JSON.parse(JSON.stringify(patChars)),
        hashInfo: {
            currentHash: vars?.t ?? '-',
            targetHash: vars?.p ?? '-',
            windowStart: vars?.i ?? 0,
            windowEnd: vars?.i !== undefined ? vars.i + M - 1 : M - 1
        },
        currentLine: line,
        expression: expr,
        calculation: calc,
        stack,
        heap: [],
        timeline: [...timeline],
        currentTimelineIndex: timeline.length - 1
      });
    };

    let p = 0;
    let t = 0;
    let h = 1;

    addStep(7, `int p = 0, t = 0; int h = 1;`, `Init hashes`, `Initialize`);

    for (let i = 0; i < M - 1; i++) {
        h = (h * d) % q;
    }
    addStep(12, `h = (pow(d, M-1)) % q;`, `h = ${h}`, `Calculate h`);

    for (let i = 0; i < M; i++) {
        p = (d * p + pat.charCodeAt(i)) % q;
        t = (d * t + txt.charCodeAt(i)) % q;
    }
    
    addStep(17, `p = hash(pat); t = hash(txt[0..M-1]);`, `p = ${p}, t = ${t}`, `Initial Hash`, { i: 0, p, t });

    for (let i = 0; i <= N - M; i++) {
        addStep(22, `if (p == t)`, `${p} == ${t}`, undefined, { i, p, t });

        if (p === t) {
            let match = true;
            addStep(23, `bool match = true;`, `Hashes match! Verifying...`, `Verify Hash Match`, { i, p, t });
            
            for (let j = 0; j < M; j++) {
                addStep(25, `if (txt[${i + j}] != pat[${j}])`, `'${txt[i + j]}' != '${pat[j]}'`, undefined, { i, j, p, t, matchState: 'processing' });
                
                if (txt[i + j] !== pat[j]) {
                    match = false;
                    addStep(26, `match = false; break;`, `Mismatch found`, `Hash Collision`, { i, j, p, t, matchState: 'mismatch' });
                    break;
                } else {
                    addStep(24, `txt[${i + j}] == pat[${j}]`, `Chars match`, undefined, { i, j, p, t, matchState: 'match' });
                }
            }
            if (match) {
                addStep(31, `// Pattern found at index ${i}`, `Pattern verified`, `Pattern Found!`, { i, p, t });
            }
        }

        if (i < N - M) {
            const oldT = t;
            const outgoing = txt.charCodeAt(i);
            const incoming = txt.charCodeAt(i + M);
            
            t = (d * (t - outgoing * h) + incoming) % q;
            if (t < 0) t = (t + q);
            
            addStep(37, `t = (d * (t - txt[i]*h) + txt[i+M]) % q;`, `t = (256 * (${oldT} - '${txt[i]}'*${h}) + '${txt[i+M]}') % ${q} = ${t}`, `Rolling Hash`, { i, p, t });
        }
    }

    addStep(42, `}`, `Search completed`, `Search Complete`, { i: N-M, p, t });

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
      text: 'GEEKSFORGEEKS',
      pattern: 'GEEK',
      isCustom: false
    });
  }, []);

  return (
    <div className="leetcode-layout">
      <StringAlgorithmLayout 
        algorithmId="rabin-karp" 
        codeSnippet={rabinKarpData.codeExplanation.code}
        onGenerate={generateSteps}
        player={player}
        requiresPattern={true}
      />
    </div>
  );
};
