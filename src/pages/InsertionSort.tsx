import React, { useState, useEffect, useRef } from "react";
import { useVisualizationPlayer } from "../hooks/useVisualizationPlayer";
import type { AlgorithmState } from "../types/AlgorithmState";
import "../styles/leetcode.css";

// --- Types ---
interface DebugMemoryEntry {
  label: string;
  value: string;
}

interface HeapBlock {
  name: string;
  address: string;
  values: (number | string | null)[];
  reads: number[];
  writes: number[];
}

interface InsertionSortState {
  array: number[];
  i: number | null;
  j: number | null;
  key: number | null;
  n: number | null;
  currentLine: number;
  expression: string | null;
  calculation: string | null;
  stack: DebugMemoryEntry[];
  heap: HeapBlock[];
  timeline: string[];
  currentTimelineIndex: number;
}

// --- Data Generation ---
const codeLines = [
  <span key={0}><span className="syntax-keyword">void</span> <span className="syntax-function">insertionSort</span>(<span className="syntax-type">vector</span>&lt;<span className="syntax-type">int</span>&gt;&amp; arr)</span>,
  <span key={1}>{"{"}</span>,
  <span key={2}>    <span className="syntax-type">int</span> n <span className="syntax-operator">=</span> arr.size();</span>,
  <span key={3}></span>,
  <span key={4}>    <span className="syntax-keyword">for</span>(<span className="syntax-type">int</span> i <span className="syntax-operator">=</span> <span className="syntax-number">1</span>; i <span className="syntax-operator">&lt;</span> n; i<span className="syntax-operator">++</span>)</span>,
  <span key={5}>    {"{"}</span>,
  <span key={6}>        <span className="syntax-type">int</span> key <span className="syntax-operator">=</span> arr[i];</span>,
  <span key={7}>        <span className="syntax-type">int</span> j <span className="syntax-operator">=</span> i <span className="syntax-operator">-</span> <span className="syntax-number">1</span>;</span>,
  <span key={8}></span>,
  <span key={9}>        <span className="syntax-keyword">while</span>(j <span className="syntax-operator">&gt;=</span> <span className="syntax-number">0</span> <span className="syntax-operator">&amp;&amp;</span> arr[j] <span className="syntax-operator">&gt;</span> key)</span>,
  <span key={10}>        {"{"}</span>,
  <span key={11}>            arr[j <span className="syntax-operator">+</span> <span className="syntax-number">1</span>] <span className="syntax-operator">=</span> arr[j];</span>,
  <span key={12}>            j<span className="syntax-operator">--</span>;</span>,
  <span key={13}>        {"}"}</span>,
  <span key={14}></span>,
  <span key={15}>        arr[j <span className="syntax-operator">+</span> <span className="syntax-number">1</span>] <span className="syntax-operator">=</span> key;</span>,
  <span key={16}>    {"}"}</span>,
  <span key={17}>{"}"}</span>
];

const buildStack = (
  n: number | null,
  i: number | null,
  key: number | null,
  j: number | null
): DebugMemoryEntry[] => [
  { label: "n", value: n !== null ? String(n) : "-" },
  { label: "i", value: i !== null ? String(i) : "-" },
  { label: "key", value: key !== null ? String(key) : "-" },
  { label: "j", value: j !== null ? String(j) : "-" },
];

const buildHeap = (
  array: number[],
  readsArr: number[],
  writesArr: number[]
): HeapBlock[] => [
  {
    name: "arr",
    address: "0x1000",
    values: array,
    reads: readsArr,
    writes: writesArr,
  }
];

const generateInsertionSortStates = (input: string): AlgorithmState<InsertionSortState>[] => {
  const arr = input.trim().split(/\s+/).map(Number).filter(n => !isNaN(n));
  if (arr.length === 0) return [];
  const n = arr.length;
  
  const timeline: string[] = ["Initialization"];
  const states: AlgorithmState<InsertionSortState>[] = [];

  let currentArr = [...arr];

  states.push({
    step: 0, title: timeline[0], description: "",
    data: {
      array: [...currentArr], i: null, j: null, key: null, n: null,
      currentLine: 1, expression: null, calculation: null,
      stack: buildStack(null, null, null, null),
      heap: buildHeap(currentArr, [], []),
      timeline: [...timeline], currentTimelineIndex: 0
    }
  });

  states.push({
    step: states.length, title: timeline[0], description: "",
    data: {
      array: [...currentArr], i: null, j: null, key: null, n,
      currentLine: 3, expression: `n = arr.size()`, calculation: `${n} = ${n}`,
      stack: buildStack(n, null, null, null),
      heap: buildHeap(currentArr, [], []),
      timeline: [...timeline], currentTimelineIndex: 0
    }
  });

  for (let i = 1; i < n; i++) {
    const tIndex = timeline.length;
    timeline.push(`Outer Loop i=${i}`);
    
    states.push({
      step: states.length, title: timeline[tIndex], description: "",
      data: {
        array: [...currentArr], i, j: null, key: null, n,
        currentLine: 5, expression: null, calculation: null,
        stack: buildStack(n, i, null, null),
        heap: buildHeap(currentArr, [], []),
        timeline: [...timeline], currentTimelineIndex: tIndex
      }
    });

    const key = currentArr[i];
    states.push({
      step: states.length, title: timeline[tIndex], description: "",
      data: {
        array: [...currentArr], i, j: null, key, n,
        currentLine: 7, expression: `int key = arr[${i}]`, calculation: `key = ${key}`,
        stack: buildStack(n, i, key, null),
        heap: buildHeap(currentArr, [i], []),
        timeline: [...timeline], currentTimelineIndex: tIndex
      }
    });

    let j = i - 1;
    states.push({
      step: states.length, title: timeline[tIndex], description: "",
      data: {
        array: [...currentArr], i, j, key, n,
        currentLine: 8, expression: `int j = ${i} - 1`, calculation: `j = ${j}`,
        stack: buildStack(n, i, key, j),
        heap: buildHeap(currentArr, [], []),
        timeline: [...timeline], currentTimelineIndex: tIndex
      }
    });

    while (j >= 0) {
      const innerTIndex = timeline.length;
      timeline.push(`While Loop j=${j}`);

      const cond = currentArr[j] > key;
      states.push({
        step: states.length, title: timeline[innerTIndex], description: "",
        data: {
          array: [...currentArr], i, j, key, n,
          currentLine: 10, expression: `arr[${j}] > key`, calculation: `${currentArr[j]} > ${key} is ${cond}`,
          stack: buildStack(n, i, key, j),
          heap: buildHeap(currentArr, [j], []),
          timeline: [...timeline], currentTimelineIndex: innerTIndex
        }
      });

      if (!cond) break;

      currentArr = [...currentArr];
      currentArr[j + 1] = currentArr[j];
      
      states.push({
        step: states.length, title: timeline[innerTIndex], description: "",
        data: {
          array: [...currentArr], i, j, key, n,
          currentLine: 12, expression: `arr[${j + 1}] = arr[${j}]`, calculation: `arr[${j + 1}] becomes ${currentArr[j]}`,
          stack: buildStack(n, i, key, j),
          heap: buildHeap(currentArr, [j], [j + 1]),
          timeline: [...timeline], currentTimelineIndex: innerTIndex
        }
      });

      j--;
      
      states.push({
        step: states.length, title: timeline[innerTIndex], description: "",
        data: {
          array: [...currentArr], i, j, key, n,
          currentLine: 13, expression: `j--`, calculation: `j becomes ${j}`,
          stack: buildStack(n, i, key, j),
          heap: buildHeap(currentArr, [], []),
          timeline: [...timeline], currentTimelineIndex: innerTIndex
        }
      });
    }

    if (j < 0) {
      const innerTIndex = timeline.length;
      timeline.push(`While Loop j=${j}`);
      states.push({
        step: states.length, title: timeline[innerTIndex], description: "",
        data: {
          array: [...currentArr], i, j, key, n,
          currentLine: 10, expression: `j >= 0 && arr[j] > key`, calculation: `${j} >= 0 is false`,
          stack: buildStack(n, i, key, j),
          heap: buildHeap(currentArr, [], []),
          timeline: [...timeline], currentTimelineIndex: innerTIndex
        }
      });
    }

    currentArr = [...currentArr];
    currentArr[j + 1] = key;
    
    states.push({
      step: states.length, title: timeline[tIndex], description: "",
      data: {
        array: [...currentArr], i, j, key, n,
        currentLine: 16, expression: `arr[${j + 1}] = key`, calculation: `arr[${j + 1}] becomes ${key}`,
        stack: buildStack(n, i, key, j),
        heap: buildHeap(currentArr, [], [j + 1]),
        timeline: [...timeline], currentTimelineIndex: tIndex
      }
    });
  }

  const endTIndex = timeline.length;
  timeline.push("Return");

  states.push({
    step: states.length, title: timeline[endTIndex], description: "",
    data: {
      array: [...currentArr], i: null, j: null, key: null, n,
      currentLine: 18, expression: null, calculation: null,
      stack: buildStack(n, null, null, null),
      heap: buildHeap(currentArr, [], []),
      timeline: [...timeline], currentTimelineIndex: endTIndex
    }
  });

  return states;
};

const InsertionSort = () => {
  const [inputRaw, setInputRaw] = useState("4 3 2 10 12 1 5 6");
  const [states, setStates] = useState<AlgorithmState<InsertionSortState>[]>(() =>
    generateInsertionSortStates("4 3 2 10 12 1 5 6")
  );

  const {
    currentIndex,
    total,
    state,
    isPlaying,
    speed,
    play,
    pause,
    next,
    previous,
    jumpToStep,
    setSpeed,
  } = useVisualizationPlayer(states, 900);

  const stateData = state.data as InsertionSortState | undefined;

  const handleGenerate = () => {
    const newStates = generateInsertionSortStates(inputRaw);
    if (newStates.length > 0) {
      setStates(newStates);
      jumpToStep(0);
      pause();
    }
  };

  const handleRandom = () => {
    const size = Math.floor(Math.random() * 8) + 5;
    const arr = Array.from({ length: size }, () => Math.floor(Math.random() * 99) + 1);
    const newInput = arr.join(" ");
    setInputRaw(newInput);
    const newStates = generateInsertionSortStates(newInput);
    setStates(newStates);
    jumpToStep(0);
    pause();
  };

  const [leftWidth, setLeftWidth] = useState(30);
  const [rightWidth, setRightWidth] = useState(20);

  const startResizeLeft = (e: React.MouseEvent) => {
    e.preventDefault();
    const startX = e.clientX;
    const startWidth = leftWidth;
    const totalWidth = window.innerWidth;
    
    const onMouseMove = (moveEvent: MouseEvent) => {
      const delta = ((moveEvent.clientX - startX) / totalWidth) * 100;
      setLeftWidth(Math.max(15, Math.min(startWidth + delta, 45)));
    };
    
    const onMouseUp = () => {
      window.removeEventListener("mousemove", onMouseMove);
      window.removeEventListener("mouseup", onMouseUp);
    };
    
    window.addEventListener("mousemove", onMouseMove);
    window.addEventListener("mouseup", onMouseUp);
  };

  const startResizeRight = (e: React.MouseEvent) => {
    e.preventDefault();
    const startX = e.clientX;
    const startWidth = rightWidth;
    const totalWidth = window.innerWidth;
    
    const onMouseMove = (moveEvent: MouseEvent) => {
      const delta = ((startX - moveEvent.clientX) / totalWidth) * 100;
      setRightWidth(Math.max(15, Math.min(startWidth + delta, 45)));
    };
    
    const onMouseUp = () => {
      window.removeEventListener("mousemove", onMouseMove);
      window.removeEventListener("mouseup", onMouseUp);
    };
    
    window.addEventListener("mousemove", onMouseMove);
    window.addEventListener("mouseup", onMouseUp);
  };

  const codePanelRef = useRef<HTMLDivElement>(null);
  const timelinePanelRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (codePanelRef.current) {
      const activeLine = codePanelRef.current.querySelector('.lc-code-line.active');
      if (activeLine) {
        activeLine.scrollIntoView({ behavior: 'smooth', block: 'center' });
      }
    }
  }, [stateData?.currentLine]);

  useEffect(() => {
    if (timelinePanelRef.current) {
      const activeTimeline = timelinePanelRef.current.querySelector('.lc-timeline-item.active');
      if (activeTimeline) {
        activeTimeline.scrollIntoView({ behavior: 'smooth', block: 'center' });
      }
    }
  }, [stateData?.currentTimelineIndex]);

  return (
    <div className="leetcode-layout">
      {/* Left Panel - Code & Explanation */}
      <div className="lc-panel" style={{ width: `${leftWidth}%`, flexShrink: 0 }}>
        {/* Fixed Explanation Panel */}
        <div className="lc-explanation-panel" style={{ minHeight: '180px', borderTop: 'none', borderBottom: '1px solid #3c3c3c' }}>
          <div className="lc-explanation-title">Current Step: {state.title || '\u00A0'}</div>
          <div className="lc-explanation-text">
            <div style={{ color: '#9cdcfe', marginBottom: '4px' }}>Expression:</div>
            <div style={{ paddingLeft: '8px', minHeight: '20px' }}>{stateData?.expression || '\u00A0'}</div>
            <div style={{ color: '#9cdcfe', marginTop: '12px', marginBottom: '4px' }}>Calculation:</div>
            <div style={{ color: '#b5cea8', paddingLeft: '8px', minHeight: '20px' }}>{stateData?.calculation || '\u00A0'}</div>
          </div>
        </div>

        <div className="lc-panel-header">InsertionSort.cpp</div>
        <div className="lc-panel-content lc-code-editor" ref={codePanelRef}>
          {codeLines.map((line, idx) => (
            <div key={idx} className={`lc-code-line ${stateData?.currentLine === idx + 1 ? 'active' : ''}`}>
              <div className="lc-code-line-num">{idx + 1}</div>
              <div className="lc-code-line-content">{line}</div>
            </div>
          ))}
        </div>
      </div>

      <div className="lc-resizer" onMouseDown={startResizeLeft} />

      {/* Center Panel - Visualization */}
      <div className="lc-panel" style={{ flex: 1, minWidth: 0 }}>
        <div className="lc-panel-header" style={{ justifyContent: 'space-between' }}>
          <span>Visualization</span>
          <div className="lc-header-controls">
            <input 
              value={inputRaw} 
              onChange={(e) => setInputRaw(e.target.value)} 
              className="lc-input" 
              placeholder="4 3 2 10 12 1 5 6"
            />
            <button className="lc-btn primary" onClick={handleGenerate}>Generate</button>
            <button className="lc-btn" onClick={handleRandom}>Random</button>
          </div>
        </div>
        
        <div className="lc-panel-content lc-visualization-container">
          <div className="lc-canvas">
            <div style={{ display: "flex", flexDirection: "column", gap: "100px", marginTop: "20px", alignItems: "center" }}>
              
              {/* Input Array */}
              <div className="lc-array-group">
                <div className="lc-array-label" style={{ marginBottom: "12px" }}>Input Array (arr)</div>
                <div className="lc-array-cells" style={{ position: "relative" }}>
                  {stateData?.array.map((val, idx) => {
                    const isRead = stateData.heap[0].reads.includes(idx);
                    const isWrite = stateData.heap[0].writes.includes(idx);
                    const isI = stateData.i === idx;
                    const isJ = stateData.j === idx;
                    // Note: For Insertion Sort, all elements strictly before i are part of the sorted portion.
                    // But if i is null, nothing is explicitly marked unless we trace it differently.
                    const isSorted = stateData.i !== null && idx <= stateData.i;
                    
                    return (
                      <div key={idx} className="lc-cell-wrapper">
                        {isI && <div className="lc-pointer">i↓</div>}
                        {isJ && <div className="lc-pointer" style={{color: "#ce9178", marginTop: isI ? "-20px" : "0"}}>j↓</div>}
                        <div className={`lc-cell ${isRead ? 'read' : ''} ${isWrite ? 'write' : ''} ${isSorted ? 'processed' : ''}`}>
                          {val}
                        </div>
                        <div className="lc-cell-index">{idx}</div>
                      </div>
                    );
                  })}
                </div>
              </div>

              {/* Extra visual element for 'key' currently held in hand */}
              {stateData?.key !== null && stateData !== undefined && (
                <div className="lc-array-group" style={{marginTop: "20px"}}>
                  <div className="lc-array-label" style={{ marginBottom: "12px", color: "#dcdcaa" }}>Current Key</div>
                  <div className="lc-array-cells">
                    <div className="lc-cell-wrapper">
                      <div className="lc-cell read" style={{ borderColor: "#dcdcaa", background: "rgba(220, 220, 170, 0.2)" }}>
                        {stateData.key}
                      </div>
                    </div>
                  </div>
                </div>
              )}

            </div>
          </div>

          <div className="lc-playback-bar">
            <div className="lc-timeline-container">
              <span className="lc-step-text">Step {currentIndex + 1} / {total}</span>
              <input
                type="range"
                className="lc-slider"
                min={0}
                max={total - 1}
                value={currentIndex}
                onChange={(e) => jumpToStep(Number(e.target.value))}
              />
            </div>
            <div className="lc-controls-row">
              <div className="lc-button-group">
                <button className="lc-btn" onClick={() => jumpToStep(0)} disabled={currentIndex === 0}>⏮ First</button>
                <button className="lc-btn" onClick={previous} disabled={currentIndex === 0}>◀ Prev</button>
                <button className="lc-btn primary" onClick={isPlaying ? pause : play}>
                  {isPlaying ? '⏸ Pause' : '▶ Play'}
                </button>
                <button className="lc-btn" onClick={next} disabled={currentIndex === total - 1}>Next ▶</button>
                <button className="lc-btn" onClick={() => jumpToStep(total - 1)} disabled={currentIndex === total - 1}>Last ⏭</button>
              </div>
              <div className="lc-button-group">
                <span className="lc-step-text">Speed:</span>
                <select 
                  className="lc-speed-select" 
                  value={speed} 
                  onChange={(e) => setSpeed(Number(e.target.value))}
                >
                  <option value={1500}>0.5x</option>
                  <option value={900}>1.0x</option>
                  <option value={400}>2.0x</option>
                </select>
              </div>
            </div>
          </div>
        </div>
      </div>

      <div className="lc-resizer" onMouseDown={startResizeRight} />

      {/* Right Panel - Memory & Timeline */}
      <div className="lc-panel" style={{ width: `${rightWidth}%`, flexShrink: 0 }}>
        <div className="lc-panel-header">Memory Inspector</div>
        <div className="lc-panel-content">
          
          <div className="lc-memory-section">
            <div className="lc-memory-title">Stack</div>
            {stateData?.stack.map((entry, idx) => (
              <div key={idx} className="lc-stack-item">
                <span className="lc-stack-label">{entry.label}</span>
                <span className="lc-stack-value">{entry.value}</span>
              </div>
            ))}
          </div>

          <div className="lc-memory-section">
            <div className="lc-memory-title">Heap</div>
            {stateData?.heap.map((block, idx) => (
              <div key={idx} className="lc-heap-block">
                <div className="lc-heap-header">
                  <span className="lc-heap-name">{block.name}</span>
                  <span className="lc-heap-address">{block.address}</span>
                </div>
                <div className="lc-heap-cells">
                  {block.values.map((v, idxCell) => {
                    const isRead = block.reads.includes(idxCell);
                    const isWrite = block.writes.includes(idxCell);
                    return (
                      <div key={idxCell} className={`lc-heap-cell ${isRead ? 'read' : ''} ${isWrite ? 'write' : ''}`}>
                        {v === "-" || v === null ? "" : v}
                      </div>
                    );
                  })}
                </div>
              </div>
            ))}
          </div>

          <div className="lc-memory-section" style={{ flex: 1, display: 'flex', flexDirection: 'column' }}>
            <div className="lc-memory-title">Execution Timeline</div>
            <div className="lc-timeline-list" ref={timelinePanelRef} style={{ flex: 1, overflowY: 'auto' }}>
              {stateData?.timeline.map((item, idx) => (
                <div key={idx} className={`lc-timeline-item ${idx === stateData.currentTimelineIndex ? 'active' : ''}`}>
                  <span className="lc-timeline-num">{idx + 1}</span>
                  <span>{item}</span>
                </div>
              ))}
            </div>
          </div>

        </div>
      </div>
    </div>
  );
};

export default InsertionSort;
