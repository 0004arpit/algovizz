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

interface NGEState {
  originalArray: number[];
  ansArray: (number | string | null)[];
  stackArr: number[];
  currentIndex: number | null;
  currentElement: number | null;
  stackTop: number | null;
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
  <span key={0}><span className="syntax-type">vector</span>&lt;<span className="syntax-type">int</span>&gt; <span className="syntax-function">nextGreaterElement</span>(<span className="syntax-type">vector</span>&lt;<span className="syntax-type">int</span>&gt;&amp; arr)</span>,
  <span key={1}>{"{"}</span>,
  <span key={2}>    <span className="syntax-type">int</span> n <span className="syntax-operator">=</span> arr.size();</span>,
  <span key={3}>    <span className="syntax-type">vector</span>&lt;<span className="syntax-type">int</span>&gt; ans(n, <span className="syntax-operator">-</span><span className="syntax-number">1</span>);</span>,
  <span key={4}>    <span className="syntax-type">stack</span>&lt;<span className="syntax-type">int</span>&gt; st;</span>,
  <span key={5}></span>,
  <span key={6}>    <span className="syntax-keyword">for</span>(<span className="syntax-type">int</span> i <span className="syntax-operator">=</span> n <span className="syntax-operator">-</span> <span className="syntax-number">1</span>; i <span className="syntax-operator">&gt;=</span> <span className="syntax-number">0</span>; i<span className="syntax-operator">--</span>)</span>,
  <span key={7}>    {"{"}</span>,
  <span key={8}>        <span className="syntax-keyword">while</span>(<span className="syntax-operator">!</span>st.empty() <span className="syntax-operator">&amp;&amp;</span> st.top() <span className="syntax-operator">&lt;=</span> arr[i])</span>,
  <span key={9}>        {"{"}</span>,
  <span key={10}>            st.pop();</span>,
  <span key={11}>        {"}"}</span>,
  <span key={12}></span>,
  <span key={13}>        <span className="syntax-keyword">if</span>(<span className="syntax-operator">!</span>st.empty())</span>,
  <span key={14}>        {"{"}</span>,
  <span key={15}>            ans[i] <span className="syntax-operator">=</span> st.top();</span>,
  <span key={16}>        {"}"}</span>,
  <span key={17}></span>,
  <span key={18}>        st.push(arr[i]);</span>,
  <span key={19}>    {"}"}</span>,
  <span key={20}></span>,
  <span key={21}>    <span className="syntax-keyword">return</span> ans;</span>,
  <span key={22}>{"}"}</span>
];

const buildStack = (
  i: number | null,
  currentElement: number | null,
  stackTop: number | null
): DebugMemoryEntry[] => [
  { label: "i", value: i !== null ? String(i) : "-" },
  { label: "currentElement", value: currentElement !== null ? String(currentElement) : "-" },
  { label: "stackTop", value: stackTop !== null ? String(stackTop) : "-" },
];

const buildHeap = (
  originalArray: number[],
  ansArray: (number | string | null)[],
  readsArr: number[],
  writesAns: number[]
): HeapBlock[] => [
  {
    name: "arr",
    address: "0x1000",
    values: originalArray,
    reads: readsArr,
    writes: [],
  },
  {
    name: "ans",
    address: "0x2000",
    values: ansArray,
    reads: [],
    writes: writesAns,
  }
];

const generateNGEStates = (input: string): AlgorithmState<NGEState>[] => {
  const arr = input.trim().split(/\s+/).map(Number).filter(n => !isNaN(n));
  if (arr.length === 0) return [];
  const n = arr.length;
  
  const timeline: string[] = ["Initialization"];
  const states: AlgorithmState<NGEState>[] = [];

  const ans = Array<number>(n).fill(-1);
  const st: number[] = [];

  states.push({
    step: states.length, title: "Initialization", description: "",
    data: {
      originalArray: arr, ansArray: [...ans], stackArr: [], currentIndex: null, currentElement: null, stackTop: null,
      currentLine: 3, expression: `vector<int> ans(n, -1)`, calculation: `Initialize ans with -1s`,
      stack: buildStack(null, null, null),
      heap: buildHeap(arr, ans, [], []),
      timeline: [], currentTimelineIndex: 0
    }
  });

  states.push({
    step: states.length, title: "Initialization", description: "",
    data: {
      originalArray: arr, ansArray: [...ans], stackArr: [], currentIndex: null, currentElement: null, stackTop: null,
      currentLine: 4, expression: `stack<int> st`, calculation: `Initialize empty stack`,
      stack: buildStack(null, null, null),
      heap: buildHeap(arr, ans, [], []),
      timeline: [], currentTimelineIndex: 0
    }
  });

  for (let i = n - 1; i >= 0; i--) {
    const iterTitle = `Process Element at index ${i}`;
    timeline.push(iterTitle);
    const tlIdx = timeline.length - 1;

    const currElem = arr[i];

    states.push({
      step: states.length, title: "Process Element", description: "",
      data: {
        originalArray: arr, ansArray: [...ans], stackArr: [...st], currentIndex: i, currentElement: currElem, stackTop: st.length > 0 ? st[st.length-1] : null,
        currentLine: 7, expression: `for(int i = n - 1; i >= 0; i--)`, calculation: `i = ${i}, arr[i] = ${currElem}`,
        stack: buildStack(i, currElem, st.length > 0 ? st[st.length-1] : null),
        heap: buildHeap(arr, ans, [i], []),
        timeline: [], currentTimelineIndex: tlIdx
      }
    });

    while (true) {
      const top = st.length > 0 ? st[st.length - 1] : null;
      
      states.push({
        step: states.length, title: "Peek Stack", description: "",
        data: {
          originalArray: arr, ansArray: [...ans], stackArr: [...st], currentIndex: i, currentElement: currElem, stackTop: top,
          currentLine: 9, expression: `while(!st.empty() && st.top() <= arr[i])`, 
          calculation: st.length === 0 ? `Stack is empty` : `${top} <= ${currElem} (${top! <= currElem ? 'True' : 'False'})`,
          stack: buildStack(i, currElem, top),
          heap: buildHeap(arr, ans, [i], []),
          timeline: [], currentTimelineIndex: tlIdx
        }
      });

      if (st.length > 0 && st[st.length - 1] <= currElem) {
        timeline.push(`Pop Stack (${top})`);
        const popTlIdx = timeline.length - 1;
        
        st.pop();
        
        states.push({
          step: states.length, title: "Pop Stack", description: "",
          data: {
            originalArray: arr, ansArray: [...ans], stackArr: [...st], currentIndex: i, currentElement: currElem, stackTop: top,
            currentLine: 11, expression: `st.pop()`, calculation: `Pop ${top} from stack`,
            stack: buildStack(i, currElem, top),
            heap: buildHeap(arr, ans, [], []),
            timeline: [], currentTimelineIndex: popTlIdx
          }
        });
      } else {
        break;
      }
    }

    const topAfterPop = st.length > 0 ? st[st.length - 1] : null;

    states.push({
      step: states.length, title: "Check Stack", description: "",
      data: {
        originalArray: arr, ansArray: [...ans], stackArr: [...st], currentIndex: i, currentElement: currElem, stackTop: topAfterPop,
        currentLine: 14, expression: `if(!st.empty())`, calculation: st.length > 0 ? `Stack not empty` : `Stack is empty`,
        stack: buildStack(i, currElem, topAfterPop),
        heap: buildHeap(arr, ans, [], []),
        timeline: [], currentTimelineIndex: tlIdx
      }
    });

    if (st.length > 0) {
      timeline.push("Assign Answer");
      const assignTlIdx = timeline.length - 1;

      ans[i] = st[st.length - 1];

      states.push({
        step: states.length, title: "Assign Answer", description: "",
        data: {
          originalArray: arr, ansArray: [...ans], stackArr: [...st], currentIndex: i, currentElement: currElem, stackTop: topAfterPop,
          currentLine: 16, expression: `ans[i] = st.top()`, calculation: `ans[${i}] = ${ans[i]}`,
          stack: buildStack(i, currElem, topAfterPop),
          heap: buildHeap(arr, ans, [], [i]),
          timeline: [], currentTimelineIndex: assignTlIdx
        }
      });
    }

    timeline.push("Push Element");
    const pushTlIdx = timeline.length - 1;

    st.push(currElem);

    states.push({
      step: states.length, title: "Push Element", description: "",
      data: {
        originalArray: arr, ansArray: [...ans], stackArr: [...st], currentIndex: i, currentElement: currElem, stackTop: currElem,
        currentLine: 19, expression: `st.push(arr[i])`, calculation: `Push ${currElem} to stack`,
        stack: buildStack(i, currElem, currElem),
        heap: buildHeap(arr, ans, [i], []),
        timeline: [], currentTimelineIndex: pushTlIdx
      }
    });
  }

  timeline.push("Complete");
  states.push({
    step: states.length, title: "Complete", description: "",
    data: {
      originalArray: arr, ansArray: [...ans], stackArr: [...st], currentIndex: null, currentElement: null, stackTop: st.length > 0 ? st[st.length-1] : null,
      currentLine: 22, expression: `return ans`, calculation: `Algorithm Complete`,
      stack: buildStack(null, null, null),
      heap: buildHeap(arr, ans, [], []),
      timeline: [], currentTimelineIndex: timeline.length - 1
    }
  });

  states.forEach(s => { s.data!.timeline = timeline; });
  return states;
};

const NextGreaterElement = () => {
  const [inputRaw, setInputRaw] = useState("2 1 5 3");
  const [states, setStates] = useState<AlgorithmState<NGEState>[]>(() =>
    generateNGEStates("2 1 5 3")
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

  const stateData = state.data as NGEState | undefined;

  const handleGenerate = () => {
    const newStates = generateNGEStates(inputRaw);
    if (newStates.length > 0) {
      setStates(newStates);
      jumpToStep(0);
      pause();
    }
  };

  const handleRandom = () => {
    const size = Math.floor(Math.random() * 6) + 5;
    const arr = [];
    for (let i = 0; i < size; i++) {
      arr.push(Math.floor(Math.random() * 20));
    }
    const newInput = arr.join(" ");
    setInputRaw(newInput);
    const newStates = generateNGEStates(newInput);
    setStates(newStates);
    jumpToStep(0);
    pause();
  };

  // Resizing logic
  const [leftWidth, setLeftWidth] = useState(30);
  const [rightWidth, setRightWidth] = useState(25); // Slightly wider right panel for stack visibility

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
      {/* Left Panel */}
      <div className="lc-panel" style={{ width: `${leftWidth}%`, flexShrink: 0 }}>
        <div className="lc-explanation-panel">
          <div className="lc-explanation-title">Current Step: {state.title || '\u00A0'}</div>
          <div className="lc-explanation-text">
            <div style={{ color: '#9cdcfe', marginBottom: '4px' }}>Expression:</div>
            <div style={{ paddingLeft: '8px', minHeight: '20px' }}>{stateData?.expression || '\u00A0'}</div>
            <div style={{ color: '#9cdcfe', marginTop: '12px', marginBottom: '4px' }}>Calculation:</div>
            <div style={{ color: '#b5cea8', paddingLeft: '8px', minHeight: '20px' }}>{stateData?.calculation || '\u00A0'}</div>
          </div>
        </div>

        <div className="lc-panel-header">NextGreaterElement.cpp</div>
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

      {/* Center Panel */}
      <div className="lc-panel" style={{ flex: 1, minWidth: 0 }}>
        <div className="lc-panel-header" style={{ justifyContent: 'space-between' }}>
          <span>Visualization</span>
          <div className="lc-header-controls">
            <input 
              value={inputRaw} 
              onChange={(e) => setInputRaw(e.target.value)} 
              className="lc-input" 
              placeholder="2 1 5 3"
            />
            <button className="lc-btn primary" onClick={handleGenerate}>Generate</button>
            <button className="lc-btn" onClick={handleRandom}>Random</button>
          </div>
        </div>
        
        <div className="lc-panel-content lc-visualization-container">
          <div className="lc-canvas" style={{ display: 'flex', flexDirection: 'row', justifyContent: 'center', gap: '50px', alignItems: 'flex-start', paddingTop: '40px' }}>
            
            <div style={{ display: "flex", flexDirection: "column", gap: "100px", alignItems: "center" }}>
              {/* Input Array */}
              <div className="lc-array-group">
                <div className="lc-array-label" style={{ marginBottom: "12px" }}>Input Array (arr)</div>
                <div className="lc-array-cells">
                  {stateData?.originalArray.map((val, i) => {
                    const isRead = stateData.heap[0].reads.includes(i);
                    const isActive = stateData.currentIndex === i;
                    const isProcessed = stateData.currentIndex !== null && i > stateData.currentIndex;
                    return (
                      <div key={i} className="lc-cell-wrapper" style={{ opacity: isProcessed ? 0.4 : 1 }}>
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

              {/* Answer Array */}
              <div className="lc-array-group">
                <div className="lc-array-label" style={{ marginBottom: "12px" }}>Answer Array (ans)</div>
                <div className="lc-array-cells">
                  {stateData?.ansArray.map((val, i) => {
                    const isWrite = stateData.heap[1].writes.includes(i);
                    return (
                      <div key={i} className="lc-cell-wrapper">
                        <div className={`lc-cell ${isWrite ? 'write' : ''} ${val !== -1 ? 'processed' : ''}`}>
                          {val}
                        </div>
                        <div className="lc-cell-index">{i}</div>
                      </div>
                    );
                  })}
                </div>
              </div>
            </div>

            {/* Stack Visualization */}
            <div className="lc-array-group" style={{ alignItems: 'center' }}>
              <div className="lc-array-label" style={{ marginBottom: "12px" }}>Monotonic Stack</div>
              <div style={{
                display: 'flex',
                flexDirection: 'column-reverse',
                borderLeft: '4px solid #569cd6',
                borderRight: '4px solid #569cd6',
                borderBottom: '4px solid #569cd6',
                width: '80px',
                minHeight: '200px',
                padding: '10px',
                backgroundColor: 'rgba(30, 30, 30, 0.5)'
              }}>
                {stateData?.stackArr.map((val, i) => (
                  <div key={i} style={{
                    width: '100%',
                    height: '40px',
                    backgroundColor: '#ce9178',
                    color: '#1e1e1e',
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'center',
                    fontWeight: 'bold',
                    marginBottom: '5px',
                    borderRadius: '4px',
                    animation: 'slideIn 0.3s ease-out'
                  }}>
                    {val}
                  </div>
                ))}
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

      {/* Right Panel */}
      <div className="lc-panel" style={{ width: `${rightWidth}%`, flexShrink: 0 }}>
        <div className="lc-panel-header">Memory Inspector</div>
        <div className="lc-panel-content">
          
          <div className="lc-memory-section stack-section">
            <div className="lc-memory-title">Variables</div>
            {stateData?.stack.map((entry, idx) => (
              <div key={idx} className="lc-stack-item">
                <span className="lc-stack-label">{entry.label}</span>
                <span className="lc-stack-value">{entry.value}</span>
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
      <style>
        {`
          @keyframes slideIn {
            from { transform: translateY(-20px); opacity: 0; }
            to { transform: translateY(0); opacity: 1; }
          }
        `}
      </style>
    </div>
  );
};

export default NextGreaterElement;
