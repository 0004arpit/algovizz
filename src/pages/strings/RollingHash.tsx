import React, { useEffect, useState } from 'react';
import { useVisualizationPlayer } from '../../hooks/useVisualizationPlayer';
import { rollingHashData } from '../../data/algorithms/strings/rollingHash';
import { StringAlgorithmLayout } from '../../components/string/StringAlgorithmLayout';
import { StringVisualState, StringCharacter, DebugMemoryEntry } from '../../components/string/StringTypes';
import { StringGenerationConfig } from '../../components/string/StringInputPanel';
import { AlgorithmState } from '../../types/AlgorithmState';

export const RollingHash: React.FC = () => {
  const [states, setStates] = useState<AlgorithmState<StringVisualState>[]>([]);
  const player = useVisualizationPlayer(states, 900);

  const generateSteps = (config: StringGenerationConfig) => {
    const txt = config.text;
    if (!txt || txt.length < 3) return;

    const M = 4; // Fixed window size for demonstration, or derived from input if needed
    const windowSize = Math.min(M, txt.length);
    const N = txt.length;
    const q = 101; 
    const d = 10; // Use base 10 for easier mental math visualization, though usually 256
    
    const steps: StringVisualState[] = [];
    const timeline: string[] = [];
    
    const textChars: StringCharacter[] = txt.split('').map((c, i) => ({ char: c, state: 'default', index: i }));
    
    // Hash the pattern if provided
    let targetHashStr = '-';
    let pHash = 0;
    if (config.pattern && config.pattern.length === windowSize) {
        for (let i = 0; i < windowSize; i++) {
            pHash = (d * pHash + config.pattern.charCodeAt(i)) % q;
        }
        targetHashStr = String(pHash);
    }
    
    const addStep = (line: number, expr: string, calc: string, tlMsg?: string, vars?: any) => {
      if (tlMsg) timeline.push(tlMsg);
      const stack: DebugMemoryEntry[] = [
        { label: 'Window Size', value: String(windowSize) },
        { label: 'd (Base)', value: String(d) },
        { label: 'q (Modulo)', value: String(q) },
        { label: 'h (Multiplier)', value: String(vars?.h ?? '-') },
        { label: 'i', value: String(vars?.i ?? '-') }
      ];

      textChars.forEach(c => c.state = 'default');
      
      if (vars?.i !== undefined && vars?.i + windowSize <= N) {
          for (let k = 0; k < windowSize; k++) {
              if (vars.i + k < N) {
                  textChars[vars.i + k].state = 'active';
              }
          }
      }
      
      if (vars?.outgoing !== undefined) {
          textChars[vars.outgoing].state = 'mismatch'; // red for outgoing
      }
      if (vars?.incoming !== undefined) {
          textChars[vars.incoming].state = 'match'; // green for incoming
      }

      const patternChars = config.pattern ? config.pattern.split('').map((c, i) => ({ char: c, state: 'default' as const, index: i })) : undefined;

      steps.push({
        text: JSON.parse(JSON.stringify(textChars)),
        pattern: patternChars,
        hashInfo: {
            currentHash: vars?.hash ?? '-',
            targetHash: targetHashStr,
            windowStart: vars?.i ?? 0,
            windowEnd: vars?.i !== undefined ? vars.i + windowSize - 1 : windowSize - 1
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

    let h = 1;
    let hash = 0;

    addStep(2, `int d = 10, q = 101, h = 1, hash = 0;`, `Initialize variables`, `Initialize`);

    for (let i = 0; i < windowSize - 1; i++) {
        h = (h * d) % q;
    }
    addStep(10, `h = (pow(d, windowSize-1)) % q;`, `h = ${h}`, `Calculate Multiplier h`, { h });

    for (let i = 0; i < windowSize; i++) {
        hash = (d * hash + txt.charCodeAt(i)) % q;
    }
    
    addStep(15, `hash = (d * hash + str[i]) % q;`, `Initial hash = ${hash}`, `Initial Hash`, { h, i: 0, hash });

    for (let i = 0; i <= N - windowSize; i++) {
        addStep(19, `for (int i = 0; ...)`, `Processing window starting at ${i}`, `Process Window`, { h, i, hash });

        if (i < N - windowSize) {
            const outgoingIdx = i;
            const incomingIdx = i + windowSize;
            const outgoing = txt.charCodeAt(outgoingIdx);
            const incoming = txt.charCodeAt(incomingIdx);
            
            addStep(23, `char outgoing = str[${i}]; char incoming = str[${i + windowSize}];`, `Out: '${txt[outgoingIdx]}', In: '${txt[incomingIdx]}'`, `Identify Changes`, { h, i, hash, outgoing: outgoingIdx, incoming: incomingIdx });

            const oldHash = hash;
            
            // Steps of rolling hash calculation
            const step1 = (oldHash - outgoing * h);
            addStep(26, `hash - outgoing * h`, `${oldHash} - '${txt[outgoingIdx]}'*${h} = ${step1}`, `Remove Outgoing`, { h, i, hash: step1, outgoing: outgoingIdx, incoming: incomingIdx });

            const step2 = step1 * d;
            addStep(26, `d * (hash - outgoing * h)`, `${d} * ${step1} = ${step2}`, `Shift Left`, { h, i, hash: step2, outgoing: outgoingIdx, incoming: incomingIdx });

            const step3 = step2 + incoming;
            addStep(26, `d * (...) + incoming`, `${step2} + '${txt[incomingIdx]}' = ${step3}`, `Add Incoming`, { h, i, hash: step3, outgoing: outgoingIdx, incoming: incomingIdx });

            hash = step3 % q;
            if (hash < 0) {
                hash = (hash + q);
            }
            
            addStep(26, `hash = (...) % q`, `${step3} % ${q} = ${hash}`, `Modulo`, { h, i: i+1, hash });
        }
    }

    addStep(34, `return hash;`, `Finished rolling hash`, `Complete`, { h, i: N - windowSize, hash });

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
      text: 'MISSISSIPPI',
      pattern: 'ISS',
      isCustom: false
    });
  }, []);

  return (
    <div className="leetcode-layout">
      <StringAlgorithmLayout 
        algorithmId="rolling-hash" 
        codeSnippet={rollingHashData.codeExplanation.code}
        onGenerate={generateSteps}
        player={player}
        requiresPattern={true}
      />
    </div>
  );
};
