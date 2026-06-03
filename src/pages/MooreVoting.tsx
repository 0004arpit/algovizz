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

interface MooreVotingState {
  originalArray: number[];
  currentIndex: number;
  currentNum: number | null;
  candidate: number | null;
  count: number | null;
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
  <span key={0}><span className="syntax-type">int</span> <span className="syntax-function">majorityElement</span>(<span className="syntax-type">vector</span>&lt;<span className="syntax-type">int</span>&gt;&amp; nums)</span>,
  <span key={1}>{"{"}</span>,
  <span key={2}>    <span className="syntax-type">int</span> candidate <span className="syntax-operator">=</span> <span className="syntax-number">0</span>;</span>,
  <span key={3}>    <span className="syntax-type">int</span> count <span className="syntax-operator">=</span> <span className="syntax-number">0</span>;</span>,
  <span key={4}></span>,
  <span key={5}>    <span className="syntax-keyword">for</span>(<span className="syntax-type">int</span> num : nums)</span>,
  <span key={6}>    {"{"}</span>,
  <span key={7}>        <span className="syntax-keyword">if</span>(count <span className="syntax-operator">==</span> <span className="syntax-number">0</span>)</span>,
  <span key={8}>        {"{"}</span>,
  <span key={9}>            candidate <span className="syntax-operator">=</span> num;</span>,
  <span key={10}>        {"}"}</span>,
  <span key={11}></span>,
  <span key={12}>        <span className="syntax-keyword">if</span>(num <span className="syntax-operator">==</span> candidate)</span>,
  <span key={13}>        {"{"}</span>,
  <span key={14}>            count<span className="syntax-operator">++</span>;</span>,
  <span key={15}>        {"}"}</span>,
  <span key={16}>        <span className="syntax-keyword">else</span></span>,
  <span key={17}>        {"{"}</span>,
  <span key={18}>            count<span className="syntax-operator">--</span>;</span>,
  <span key={19}>        {"}"}</span>,
  <span key={20}>    {"}"}</span>,
  <span key={21}></span>,
  <span key={22}>    <span className="syntax-keyword">return</span> candidate;</span>,
  <span key={23}>{"}"}</span>
];

const buildStack = (
  num: number | null,
  candidate: number | null,
  count: number | null
): DebugMemoryEntry[] => [
  { label: "num", value: num !== null ? String(num) : "-" },
  { label: "candidate", value: candidate !== null ? String(candidate) : "-" },
  { label: "count", value: count !== null ? String(count) : "-" },
];

const buildHeap = (
  originalArray: number[],
  readsArr: number[]
): HeapBlock[] => [
  {
    name: "nums",
    address: "0x1000",
    values: originalArray,
    reads: readsArr,
    writes: [],
  }
];

const generateMooreVotingStates = (input: string): AlgorithmState<MooreVotingState>[] => {
  const arr = input.trim().split(/\s+/).map(Number).filter(n => !isNaN(n));
  if (arr.length === 0) return [];
  
  const timeline: string[] = ["Initialization"];
  const states: AlgorithmState<MooreVotingState>[] = [];

  let candidate = 0;
  let count = 0;

  states.push({
    step: states.length, title: "Initialization", description: "",
    data: {
      originalArray: arr, currentIndex: -1, currentNum: null, candidate, count: 0,
      currentLine: 3, expression: null, calculation: null,
      stack: buildStack(null, candidate, 0),
      heap: buildHeap(arr, []),
      timeline: [], currentTimelineIndex: 0
    }
  });

  states.push({
    step: states.length, title: "Initialization", description: "",
    data: {
      originalArray: arr, currentIndex: -1, currentNum: null, candidate, count,
      currentLine: 4, expression: null, calculation: null,
      stack: buildStack(null, candidate, count),
      heap: buildHeap(arr, []),
      timeline: [], currentTimelineIndex: 0
    }
  });

  for (let i = 0; i < arr.length; i++) {
    const num = arr[i];
    const iterTitle = `Loop iteration ${i + 1}`;
    timeline.push(iterTitle);
    const tlIdx = timeline.length - 1;

    states.push({
      step: states.length, title: iterTitle, description: "",
      data: {
        originalArray: arr, currentIndex: i, currentNum: num, candidate, count,
        currentLine: 6, expression: `num = nums[${i}]`, calculation: `num = ${num}`,
        stack: buildStack(num, candidate, count),
        heap: buildHeap(arr, [i]),
        timeline: [], currentTimelineIndex: tlIdx
      }
    });

    states.push({
      step: states.length, title: iterTitle, description: "",
      data: {
        originalArray: arr, currentIndex: i, currentNum: num, candidate, count,
        currentLine: 8, expression: `count == 0`, calculation: `${count} == 0`,
        stack: buildStack(num, candidate, count),
        heap: buildHeap(arr, [i]),
        timeline: [], currentTimelineIndex: tlIdx
      }
    });

    if (count === 0) {
      candidate = num;
      states.push({
        step: states.length, title: iterTitle, description: "",
        data: {
          originalArray: arr, currentIndex: i, currentNum: num, candidate, count,
          currentLine: 10, expression: `candidate = num`, calculation: `candidate = ${num}`,
          stack: buildStack(num, candidate, count),
          heap: buildHeap(arr, [i]),
          timeline: [], currentTimelineIndex: tlIdx
        }
      });
    }

    states.push({
      step: states.length, title: iterTitle, description: "",
      data: {
        originalArray: arr, currentIndex: i, currentNum: num, candidate, count,
        currentLine: 13, expression: `num == candidate`, calculation: `${num} == ${candidate}`,
        stack: buildStack(num, candidate, count),
        heap: buildHeap(arr, [i]),
        timeline: [], currentTimelineIndex: tlIdx
      }
    });

    if (num === candidate) {
      count++;
      states.push({
        step: states.length, title: iterTitle, description: "",
        data: {
          originalArray: arr, currentIndex: i, currentNum: num, candidate, count,
          currentLine: 15, expression: `count++`, calculation: `count = ${count}`,
          stack: buildStack(num, candidate, count),
          heap: buildHeap(arr, [i]),
          timeline: [], currentTimelineIndex: tlIdx
        }
      });
    } else {
      count--;
      states.push({
        step: states.length, title: iterTitle, description: "",
        data: {
          originalArray: arr, currentIndex: i, currentNum: num, candidate, count,
          currentLine: 19, expression: `count--`, calculation: `count = ${count}`,
          stack: buildStack(num, candidate, count),
          heap: buildHeap(arr, [i]),
          timeline: [], currentTimelineIndex: tlIdx
        }
      });
    }
  }

  timeline.push("Return");
  states.push({
    step: states.length, title: "Return", description: "",
    data: {
      originalArray: arr, currentIndex: -1, currentNum: null, candidate, count,
      currentLine: 23, expression: `return candidate`, calculation: `return ${candidate}`,
      stack: buildStack(null, candidate, count),
      heap: buildHeap(arr, []),
      timeline: [], currentTimelineIndex: timeline.length - 1
    }
  });

  states.forEach(s => { s.data!.timeline = timeline; });

  return states;
};

const MooreVoting = () => {
  const [inputRaw, setInputRaw] = useState("2 2 1 1 1 2 2");
  const [states, setStates] = useState<AlgorithmState<MooreVotingState>[]>(() =>
    generateMooreVotingStates("2 2 1 1 1 2 2")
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

  const stateData = state.data as MooreVotingState | undefined;

  const handleGenerate = () => {
    const newStates = generateMooreVotingStates(inputRaw);
    if (newStates.length > 0) {
      setStates(newStates);
      jumpToStep(0);
      pause();
    }
  };

  const handleRandom = () => {
    const size = Math.floor(Math.random() * 5) + 4;
    // Generate an array that typically has a majority element
    const majorityElement = Math.floor(Math.random() * 5) + 1;
    const arr = [];
    for (let i = 0; i < size; i++) {
      if (Math.random() > 0.4) {
        arr.push(majorityElement);
      } else {
        arr.push(Math.floor(Math.random() * 5) + 1);
      }
    }
    const newInput = arr.join(" ");
    setInputRaw(newInput);
    const newStates = generateMooreVotingStates(newInput);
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

        <div className="lc-panel-header">MooreVoting.cpp</div>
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
              placeholder="2 2 1 1 1 2 2"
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
                <div className="lc-array-label" style={{ marginBottom: "12px" }}>Input Array (nums)</div>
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

export default MooreVoting;