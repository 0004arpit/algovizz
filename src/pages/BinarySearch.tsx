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

interface BinarySearchState {
  originalArray: number[];
  low: number | null;
  high: number | null;
  mid: number | null;
  target: number;
  currentLine: number;
  expression: string | null;
  calculation: string | null;
  stack: DebugMemoryEntry[];
  heap: HeapBlock[];
  timeline: string[];
  currentTimelineIndex: number;
  foundIndex: number | null;
}

// --- Data Generation ---
const codeLines = [
  <span key={0}><span className="syntax-type">int</span> <span className="syntax-function">binarySearch</span>(<span className="syntax-type">vector</span>&lt;<span className="syntax-type">int</span>&gt;&amp; arr, <span className="syntax-type">int</span> target)</span>,
  <span key={1}>{"{"}</span>,
  <span key={2}>    <span className="syntax-type">int</span> low <span className="syntax-operator">=</span> <span className="syntax-number">0</span>;</span>,
  <span key={3}>    <span className="syntax-type">int</span> high <span className="syntax-operator">=</span> arr.size() <span className="syntax-operator">-</span> <span className="syntax-number">1</span>;</span>,
  <span key={4}></span>,
  <span key={5}>    <span className="syntax-keyword">while</span>(low <span className="syntax-operator">&lt;=</span> high)</span>,
  <span key={6}>    {"{"}</span>,
  <span key={7}>        <span className="syntax-type">int</span> mid <span className="syntax-operator">=</span> low <span className="syntax-operator">+</span> (high <span className="syntax-operator">-</span> low) <span className="syntax-operator">/</span> <span className="syntax-number">2</span>;</span>,
  <span key={8}></span>,
  <span key={9}>        <span className="syntax-keyword">if</span>(arr[mid] <span className="syntax-operator">==</span> target)</span>,
  <span key={10}>            <span className="syntax-keyword">return</span> mid;</span>,
  <span key={11}></span>,
  <span key={12}>        <span className="syntax-keyword">if</span>(arr[mid] <span className="syntax-operator">&lt;</span> target)</span>,
  <span key={13}>            low <span className="syntax-operator">=</span> mid <span className="syntax-operator">+</span> <span className="syntax-number">1</span>;</span>,
  <span key={14}>        <span className="syntax-keyword">else</span></span>,
  <span key={15}>            high <span className="syntax-operator">=</span> mid <span className="syntax-operator">-</span> <span className="syntax-number">1</span>;</span>,
  <span key={16}>    {"}"}</span>,
  <span key={17}></span>,
  <span key={18}>    <span className="syntax-keyword">return</span> <span className="syntax-operator">-</span><span className="syntax-number">1</span>;</span>,
  <span key={19}>{"}"}</span>
];

const buildStack = (
  low: number | null,
  high: number | null,
  mid: number | null,
  target: number
): DebugMemoryEntry[] => [
  { label: "target", value: String(target) },
  { label: "low", value: low !== null ? String(low) : "-" },
  { label: "high", value: high !== null ? String(high) : "-" },
  { label: "mid", value: mid !== null ? String(mid) : "-" },
];

const buildHeap = (
  originalArray: number[],
  readsArr: number[]
): HeapBlock[] => [
  {
    name: "arr",
    address: "0x1000",
    values: originalArray,
    reads: readsArr,
    writes: [],
  }
];

const generateBinarySearchStates = (input: string, targetStr: string): AlgorithmState<BinarySearchState>[] => {
  let arr = input.trim().split(/\s+/).map(Number).filter(n => !isNaN(n));
  if (arr.length === 0) return [];
  // Binary search requires a sorted array
  arr.sort((a, b) => a - b);
  
  const target = parseInt(targetStr, 10) || 0;
  const n = arr.length;
  
  const timeline: string[] = ["Initialization"];
  const states: AlgorithmState<BinarySearchState>[] = [];

  states.push({
    step: states.length, title: "Initialization", description: "",
    data: {
      originalArray: arr, low: 0, high: null, mid: null, target,
      currentLine: 3, expression: `int low = 0`, calculation: `low = 0`,
      stack: buildStack(0, null, null, target),
      heap: buildHeap(arr, []),
      timeline: [], currentTimelineIndex: 0, foundIndex: null
    }
  });

  states.push({
    step: states.length, title: "Initialization", description: "",
    data: {
      originalArray: arr, low: 0, high: n - 1, mid: null, target,
      currentLine: 4, expression: `int high = arr.size() - 1`, calculation: `high = ${n - 1}`,
      stack: buildStack(0, n - 1, null, target),
      heap: buildHeap(arr, []),
      timeline: [], currentTimelineIndex: 0, foundIndex: null
    }
  });

  let low = 0;
  let high = n - 1;
  let iteration = 0;

  while (low <= high) {
    iteration++;
    const iterTitle = `Iteration ${iteration}`;
    timeline.push(iterTitle);
    const tlIdx = timeline.length - 1;

    states.push({
      step: states.length, title: iterTitle, description: "",
      data: {
        originalArray: arr, low, high, mid: null, target,
        currentLine: 6, expression: `while(low <= high)`, calculation: `${low} <= ${high} (True)`,
        stack: buildStack(low, high, null, target),
        heap: buildHeap(arr, []),
        timeline: [], currentTimelineIndex: tlIdx, foundIndex: null
      }
    });

    const mid = low + Math.floor((high - low) / 2);

    states.push({
      step: states.length, title: "Compute Mid", description: "",
      data: {
        originalArray: arr, low, high, mid, target,
        currentLine: 8, expression: `int mid = low + (high - low) / 2`, calculation: `mid = ${low} + (${high} - ${low}) / 2 = ${mid}`,
        stack: buildStack(low, high, mid, target),
        heap: buildHeap(arr, []),
        timeline: [], currentTimelineIndex: tlIdx, foundIndex: null
      }
    });

    states.push({
      step: states.length, title: "Compare Mid", description: "",
      data: {
        originalArray: arr, low, high, mid, target,
        currentLine: 10, expression: `if(arr[mid] == target)`, calculation: `arr[${mid}] == ${target} (${arr[mid] == target ? 'True' : 'False'})`,
        stack: buildStack(low, high, mid, target),
        heap: buildHeap(arr, [mid]),
        timeline: [], currentTimelineIndex: tlIdx, foundIndex: null
      }
    });

    if (arr[mid] === target) {
      timeline.push("Found");
      states.push({
        step: states.length, title: "Found Target", description: "",
        data: {
          originalArray: arr, low, high, mid, target,
          currentLine: 11, expression: `return mid`, calculation: `return ${mid}`,
          stack: buildStack(low, high, mid, target),
          heap: buildHeap(arr, [mid]),
          timeline: [], currentTimelineIndex: timeline.length - 1, foundIndex: mid
        }
      });
      
      states.forEach(s => { s.data!.timeline = timeline; });
      return states;
    }

    states.push({
      step: states.length, title: "Compare Less", description: "",
      data: {
        originalArray: arr, low, high, mid, target,
        currentLine: 13, expression: `if(arr[mid] < target)`, calculation: `arr[${mid}] < ${target} (${arr[mid] < target ? 'True' : 'False'})`,
        stack: buildStack(low, high, mid, target),
        heap: buildHeap(arr, [mid]),
        timeline: [], currentTimelineIndex: tlIdx, foundIndex: null
      }
    });

    if (arr[mid] < target) {
      low = mid + 1;
      states.push({
        step: states.length, title: "Move Right", description: "",
        data: {
          originalArray: arr, low, high, mid, target,
          currentLine: 14, expression: `low = mid + 1`, calculation: `low = ${mid} + 1 = ${low}`,
          stack: buildStack(low, high, mid, target),
          heap: buildHeap(arr, []),
          timeline: [], currentTimelineIndex: tlIdx, foundIndex: null
        }
      });
    } else {
      high = mid - 1;
      states.push({
        step: states.length, title: "Move Left", description: "",
        data: {
          originalArray: arr, low, high, mid, target,
          currentLine: 16, expression: `high = mid - 1`, calculation: `high = ${mid} - 1 = ${high}`,
          stack: buildStack(low, high, mid, target),
          heap: buildHeap(arr, []),
          timeline: [], currentTimelineIndex: tlIdx, foundIndex: null
        }
      });
    }
  }

  timeline.push("Not Found");
  const endIdx = timeline.length - 1;
  states.push({
    step: states.length, title: "Loop Ends", description: "",
    data: {
      originalArray: arr, low, high, mid: null, target,
      currentLine: 6, expression: `while(low <= high)`, calculation: `${low} <= ${high} (False)`,
      stack: buildStack(low, high, null, target),
      heap: buildHeap(arr, []),
      timeline: [], currentTimelineIndex: endIdx, foundIndex: null
    }
  });

  states.push({
    step: states.length, title: "Not Found", description: "",
    data: {
      originalArray: arr, low, high, mid: null, target,
      currentLine: 19, expression: `return -1`, calculation: `return -1`,
      stack: buildStack(low, high, null, target),
      heap: buildHeap(arr, []),
      timeline: [], currentTimelineIndex: endIdx, foundIndex: -1
    }
  });

  states.forEach(s => { s.data!.timeline = timeline; });
  return states;
};

const BinarySearch = () => {
  const [inputRaw, setInputRaw] = useState("1 3 5 7 9 11 13 15 17");
  const [targetStr, setTargetStr] = useState("13");
  const [states, setStates] = useState<AlgorithmState<BinarySearchState>[]>(() =>
    generateBinarySearchStates("1 3 5 7 9 11 13 15 17", "13")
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

  const stateData = state.data as BinarySearchState | undefined;

  const handleGenerate = () => {
    const newStates = generateBinarySearchStates(inputRaw, targetStr);
    if (newStates.length > 0) {
      // Auto-sort input raw for display if user forgot
      const sorted = inputRaw.trim().split(/\s+/).map(Number).filter(n => !isNaN(n)).sort((a,b)=>a-b).join(" ");
      setInputRaw(sorted);
      setStates(newStates);
      jumpToStep(0);
      pause();
    }
  };

  const handleRandom = () => {
    const size = Math.floor(Math.random() * 5) + 8;
    const arr = [];
    for (let i = 0; i < size; i++) {
      arr.push(Math.floor(Math.random() * 50));
    }
    arr.sort((a, b) => a - b);
    const uniqueArr = Array.from(new Set(arr));
    
    const newInput = uniqueArr.join(" ");
    const newTarget = uniqueArr[Math.floor(Math.random() * uniqueArr.length)].toString();
    
    setInputRaw(newInput);
    setTargetStr(newTarget);
    
    const newStates = generateBinarySearchStates(newInput, newTarget);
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
        <div className="lc-explanation-panel">
          <div className="lc-explanation-title">Current Step: {state.title || '\u00A0'}</div>
          <div className="lc-explanation-text">
            <div style={{ color: '#9cdcfe', marginBottom: '4px' }}>Expression:</div>
            <div style={{ paddingLeft: '8px', minHeight: '20px' }}>{stateData?.expression || '\u00A0'}</div>
            <div style={{ color: '#9cdcfe', marginTop: '12px', marginBottom: '4px' }}>Calculation:</div>
            <div style={{ color: '#b5cea8', paddingLeft: '8px', minHeight: '20px' }}>{stateData?.calculation || '\u00A0'}</div>
          </div>
        </div>

        <div className="lc-panel-header">BinarySearch.cpp</div>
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
              placeholder="Sorted Array"
              style={{ width: '150px' }}
            />
            <input 
              value={targetStr} 
              onChange={(e) => setTargetStr(e.target.value)} 
              className="lc-input" 
              placeholder="Target"
              style={{ width: '60px' }}
            />
            <button className="lc-btn primary" onClick={handleGenerate}>Generate</button>
            <button className="lc-btn" onClick={handleRandom}>Random Sorted</button>
          </div>
        </div>
        
        <div className="lc-panel-content lc-visualization-container">
          <div className="lc-canvas">
            <div style={{ display: "flex", flexDirection: "column", gap: "100px", marginTop: "20px", alignItems: "center" }}>
              
              <div style={{ fontSize: '1.2rem', color: '#d4d4d4', marginBottom: '-60px' }}>
                Target: <strong style={{ color: '#569cd6' }}>{stateData?.target}</strong>
              </div>

              {/* Input Array */}
              <div className="lc-array-group">
                <div className="lc-array-label" style={{ marginBottom: "12px" }}>Search Space (arr)</div>
                <div className="lc-array-cells" style={{ position: "relative" }}>
                  {stateData?.originalArray.map((val, i) => {
                    const isRead = stateData.heap[0].reads.includes(i);
                    const isLow = stateData.low === i;
                    const isHigh = stateData.high === i;
                    const isMid = stateData.mid === i;
                    const isFound = stateData.foundIndex === i;
                    
                    const inRange = stateData.low !== null && stateData.high !== null && i >= stateData.low && i <= stateData.high;

                    let cellClass = "lc-cell";
                    if (isFound) cellClass += " write"; // green highlight
                    else if (isRead) cellClass += " read";
                    else if (!inRange) cellClass += " inactive";

                    return (
                      <div key={i} className="lc-cell-wrapper" style={{ opacity: inRange ? 1 : 0.3, transition: 'opacity 0.3s' }}>
                        {isLow && <div className="lc-pointer" style={{ color: '#dcdcaa' }}>low↓</div>}
                        {isHigh && <div className="lc-pointer" style={{ color: '#c586c0', marginTop: isLow ? '-20px' : '0' }}>high↓</div>}
                        <div className={cellClass}>
                          {val}
                        </div>
                        <div className="lc-cell-index">{i}</div>
                        {isMid && <div className="lc-pointer" style={{ top: 'auto', bottom: '-25px', color: '#569cd6' }}>↑mid</div>}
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
          
          <div className="lc-memory-section stack-section">
            <div className="lc-memory-title">Stack</div>
            {stateData?.stack.map((entry, idx) => (
              <div key={idx} className="lc-stack-item">
                <span className="lc-stack-label">{entry.label}</span>
                <span className="lc-stack-value">{entry.value}</span>
              </div>
            ))}
          </div>

          <div className="lc-memory-section heap-section">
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
            <div className="lc-timeline-list" ref={timelinePanelRef}>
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

export default BinarySearch;
