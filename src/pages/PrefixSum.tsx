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

interface PrefixSumState {
  originalArray: number[];
  prefixArray: (number | string | null)[];
  currentIndex: number;
  n: number | null;
  currentElement: number | null;
  previousPrefix: number | null;
  runningSum: number | null;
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
  <span key={0}><span className="syntax-type">vector</span>&lt;<span className="syntax-type">int</span>&gt; <span className="syntax-function">prefix</span>(<span className="syntax-type">vector</span>&lt;<span className="syntax-type">int</span>&gt;&amp; arr)</span>,
  <span key={1}>{"{"}</span>,
  <span key={2}>    <span className="syntax-type">int</span> n <span className="syntax-operator">=</span> arr.size();</span>,
  <span key={3}></span>,
  <span key={4}>    <span className="syntax-type">vector</span>&lt;<span className="syntax-type">int</span>&gt; <span className="syntax-variable">prefix</span>(n);</span>,
  <span key={5}></span>,
  <span key={6}>    prefix[<span className="syntax-number">0</span>] <span className="syntax-operator">=</span> arr[<span className="syntax-number">0</span>];</span>,
  <span key={7}></span>,
  <span key={8}>    <span className="syntax-keyword">for</span>(<span className="syntax-type">int</span> i <span className="syntax-operator">=</span> <span className="syntax-number">1</span>; i <span className="syntax-operator">&lt;</span> n; i<span className="syntax-operator">++</span>)</span>,
  <span key={9}>    {"{"}</span>,
  <span key={10}>        prefix[i] <span className="syntax-operator">=</span> prefix[i <span className="syntax-operator">-</span> <span className="syntax-number">1</span>] <span className="syntax-operator">+</span> arr[i];</span>,
  <span key={11}>    {"}"}</span>,
  <span key={12}></span>,
  <span key={13}>    <span className="syntax-keyword">return</span> prefix;</span>,
  <span key={14}>{"}"}</span>
];

const buildStack = (
  i: number | null,
  n: number | null,
  currentElement: number | null,
  previousPrefix: number | null,
  runningSum: number | null
): DebugMemoryEntry[] => [
  { label: "i", value: i !== null ? String(i) : "-" },
  { label: "n", value: n !== null ? String(n) : "-" },
  { label: "currentElement", value: currentElement !== null ? String(currentElement) : "-" },
  { label: "previousPrefix", value: previousPrefix !== null ? String(previousPrefix) : "-" },
  { label: "runningSum", value: runningSum !== null ? String(runningSum) : "-" },
];

const buildHeap = (
  originalArray: number[],
  prefixArray: (number | string | null)[],
  readsArr: number[],
  readsPrefix: number[],
  writesPrefix: number[]
): HeapBlock[] => [
  {
    name: "arr",
    address: "0x1000",
    values: originalArray,
    reads: readsArr,
    writes: [],
  },
  {
    name: "prefix",
    address: "0x2000",
    values: prefixArray,
    reads: readsPrefix,
    writes: writesPrefix,
  },
];

const generatePrefixSumStates = (input: string): AlgorithmState<PrefixSumState>[] => {
  const arr = input.trim().split(/\s+/).map(Number).filter(n => !isNaN(n));
  if (arr.length === 0) return [];
  const n = arr.length;
  
  const timeline = [
    "Initialization",
    "Allocate prefix vector",
    "Assign prefix[0]",
    ...arr.slice(1).map((_, idx) => `Loop iteration ${idx + 1}`),
    "Return"
  ];

  const prefixEmpty = Array<number | null>(n).fill(null);
  const states: AlgorithmState<PrefixSumState>[] = [];

  states.push({
    step: 0, title: timeline[0], description: "",
    data: {
      originalArray: arr, prefixArray: [...prefixEmpty], currentIndex: -1, n: null, currentElement: null, previousPrefix: null, runningSum: null,
      currentLine: 1, expression: null, calculation: null,
      stack: buildStack(null, null, null, null, null),
      heap: buildHeap(arr, [], [], [], []),
      timeline, currentTimelineIndex: 0
    }
  });

  states.push({
    step: 1, title: timeline[0], description: "",
    data: {
      originalArray: arr, prefixArray: [...prefixEmpty], currentIndex: -1, n, currentElement: null, previousPrefix: null, runningSum: null,
      currentLine: 3, expression: null, calculation: null,
      stack: buildStack(null, n, null, null, null),
      heap: buildHeap(arr, [], [], [], []),
      timeline, currentTimelineIndex: 0
    }
  });

  const prefixWithDashes = Array<string>(n).fill("-");
  states.push({
    step: 2, title: timeline[1], description: "",
    data: {
      originalArray: arr, prefixArray: [...prefixWithDashes], currentIndex: -1, n, currentElement: null, previousPrefix: null, runningSum: null,
      currentLine: 5, expression: null, calculation: null,
      stack: buildStack(null, n, null, null, null),
      heap: buildHeap(arr, prefixWithDashes, [], [], []),
      timeline, currentTimelineIndex: 1
    }
  });

  const p1 = [...prefixWithDashes];
  p1[0] = String(arr[0]);
  states.push({
    step: 3, title: timeline[2], description: "",
    data: {
      originalArray: arr, prefixArray: [...p1], currentIndex: 0, n, currentElement: arr[0], previousPrefix: null, runningSum: arr[0],
      currentLine: 7, expression: `prefix[0] = arr[0]`, calculation: `${arr[0]} = ${arr[0]}`,
      stack: buildStack(0, n, arr[0], null, arr[0]),
      heap: buildHeap(arr, p1, [0], [], [0]),
      timeline, currentTimelineIndex: 2
    }
  });

  let currentP = [...p1];
  for (let i = 1; i < n; i++) {
    states.push({
      step: states.length, title: timeline[i + 2], description: "",
      data: {
        originalArray: arr, prefixArray: [...currentP], currentIndex: i, n, currentElement: null, previousPrefix: null, runningSum: null,
        currentLine: 9, expression: null, calculation: null,
        stack: buildStack(i, n, null, null, null),
        heap: buildHeap(arr, currentP, [], [], []),
        timeline, currentTimelineIndex: i + 2
      }
    });

    const prev = Number(currentP[i - 1]);
    const curr = arr[i];
    const sum = prev + curr;
    const nextP = [...currentP];
    nextP[i] = String(sum);

    states.push({
      step: states.length, title: timeline[i + 2], description: "",
      data: {
        originalArray: arr, prefixArray: [...nextP], currentIndex: i, n, currentElement: curr, previousPrefix: prev, runningSum: sum,
        currentLine: 11, expression: `prefix[${i}] = prefix[${i - 1}] + arr[${i}]`, calculation: `${sum} = ${prev} + ${curr}`,
        stack: buildStack(i, n, curr, prev, sum),
        heap: buildHeap(arr, nextP, [i], [i - 1], [i]),
        timeline, currentTimelineIndex: i + 2
      }
    });
    
    currentP = nextP;
  }

  states.push({
    step: states.length, title: timeline[timeline.length - 1], description: "",
    data: {
      originalArray: arr, prefixArray: [...currentP], currentIndex: -1, n, currentElement: null, previousPrefix: null, runningSum: null,
      currentLine: 14, expression: null, calculation: null,
      stack: buildStack(n, n, null, null, null),
      heap: buildHeap(arr, currentP, [], [], []),
      timeline, currentTimelineIndex: timeline.length - 1
    }
  });

  return states;
};

const PrefixSum = () => {
  const [inputRaw, setInputRaw] = useState("1 4 7 4 4 4 5");
  const [states, setStates] = useState<AlgorithmState<PrefixSumState>[]>(() =>
    generatePrefixSumStates("1 4 7 4 4 4 5")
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

  const stateData = state.data as PrefixSumState | undefined;

  const handleGenerate = () => {
    const newStates = generatePrefixSumStates(inputRaw);
    if (newStates.length > 0) {
      setStates(newStates);
      jumpToStep(0);
      pause();
    }
  };

  const handleRandom = () => {
    const size = Math.floor(Math.random() * 5) + 4;
    const arr = Array.from({ length: size }, () => Math.floor(Math.random() * 9) + 1);
    const newInput = arr.join(" ");
    setInputRaw(newInput);
    const newStates = generatePrefixSumStates(newInput);
    setStates(newStates);
    jumpToStep(0);
    pause();
  };

  // Resizing logic - using percentages for width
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

  // Autoscroll for active code line and timeline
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

        <div className="lc-panel-header">PrefixSum.cpp</div>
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
              placeholder="1 4 7 4 4 4 5"
            />
            <button className="lc-btn primary" onClick={handleGenerate}>Generate</button>
            <button className="lc-btn" onClick={handleRandom}>Random</button>
          </div>
        </div>
        
        <div className="lc-panel-content lc-visualization-container">
          <div className="lc-canvas">
            {/* The gap is 100px. We use relative positioning to draw the SVG arrows */}
            <div style={{ display: "flex", flexDirection: "column", gap: "100px", marginTop: "20px", alignItems: "center" }}>
              
              {/* Input Array */}
              <div className="lc-array-group">
                <div className="lc-array-label" style={{ marginBottom: "12px" }}>Input Array (arr)</div>
                <div className="lc-array-cells" style={{ position: "relative" }}>
                  {stateData?.originalArray.map((val, i) => {
                    const isRead = stateData.heap[0].reads.includes(i);
                    const isActive = stateData.currentIndex === i;
                    return (
                      <div key={i} className="lc-cell-wrapper">
                        {isActive && <div className="lc-pointer">↓</div>}
                        <div className={`lc-cell ${isRead ? 'read' : ''}`}>
                          {val}
                        </div>
                        <div className="lc-cell-index">{i}</div>
                      </div>
                    );
                  })}
                  
                  {/* SVG Overlay attaches precisely to the bottom of the top row. */}
                  {/* Y=0 is exactly the top edge of the input array row. */}
                  {stateData && stateData.currentIndex > 0 && stateData.currentIndex < stateData.originalArray.length && stateData.currentLine === 11 && (
                    <svg style={{ position: "absolute", top: "64px", left: 0, width: "100%", height: "133px", pointerEvents: "none", overflow: "visible", zIndex: 10 }}>
                      <defs>
                        <marker id="arrow-write" markerWidth="10" markerHeight="7" refX="9" refY="3.5" orient="auto">
                          <polygon points="0 0, 10 3.5, 0 7" fill="#c586c0" />
                        </marker>
                      </defs>
                      
                      {/* From arr[i] straight down to prefix[i] */}
                      {/* 80px stride = 64px cell + 16px gap. Center is 32px. Distance to bottom prefix cells is 133px. */}
                      <path
                        d={`M ${stateData.currentIndex * 80 + 32} 0 L ${stateData.currentIndex * 80 + 32} 133`}
                        stroke="#569cd6"
                        strokeWidth="3"
                        strokeDasharray="6"
                        fill="none"
                        markerEnd="url(#arrow-write)"
                      />

                      {/* From prefix[i-1] curving to prefix[i] */}
                      <path
                        d={`M ${(stateData.currentIndex - 1) * 80 + 32} 133 C ${(stateData.currentIndex - 1) * 80 + 32} 60, ${stateData.currentIndex * 80 + 16} 60, ${stateData.currentIndex * 80 + 16} 133`}
                        stroke="#569cd6"
                        strokeWidth="3"
                        strokeDasharray="6"
                        fill="none"
                        markerEnd="url(#arrow-write)"
                      />
                    </svg>
                  )}
                </div>
              </div>

              {/* Prefix Array */}
              <div className="lc-array-group">
                <div className="lc-array-label" style={{ marginBottom: "12px" }}>Prefix Array (prefix)</div>
                <div className="lc-array-cells">
                  {stateData?.prefixArray.map((val, i) => {
                    const isRead = stateData.heap[1].reads.includes(i);
                    const isWrite = stateData.heap[1].writes.includes(i);
                    const displayVal = val === "-" || val === null ? "" : val;
                    return (
                      <div key={i} className="lc-cell-wrapper">
                        <div className={`lc-cell ${isRead ? 'read' : ''} ${isWrite ? 'write' : ''} ${val !== "-" && val !== null ? 'processed' : ''}`}>
                          {displayVal}
                        </div>
                        <div className="lc-cell-index">{i}</div>
                      </div>
                    );
                  })}
                </div>
              </div>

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
                  {block.values.map((v, i) => {
                    const isRead = block.reads.includes(i);
                    const isWrite = block.writes.includes(i);
                    return (
                      <div key={i} className={`lc-heap-cell ${isRead ? 'read' : ''} ${isWrite ? 'write' : ''}`}>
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

export default PrefixSum;