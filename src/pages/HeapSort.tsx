import React, { useState } from "react";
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

interface HeapSortState {
  array: (number | null)[];
  n: number | null; // Total elements
  heapSize: number | null; // Current active heap size
  i: number | null; // Loop var in heapSort
  h_i: number | null; // Root node in heapify
  largest: number | null;
  left: number | null;
  right: number | null;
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
  <span key={1}><span className="syntax-keyword">void</span> <span className="syntax-function">heapify</span>(<span className="syntax-type">vector</span>&lt;<span className="syntax-type">int</span>&gt;&amp; arr, <span className="syntax-type">int</span> n, <span className="syntax-type">int</span> i)</span>,
  <span key={2}>{"{"}</span>,
  <span key={3}>    <span className="syntax-type">int</span> largest <span className="syntax-operator">=</span> i;</span>,
  <span key={4}>    <span className="syntax-type">int</span> left <span className="syntax-operator">=</span> <span className="syntax-number">2</span> <span className="syntax-operator">*</span> i <span className="syntax-operator">+</span> <span className="syntax-number">1</span>;</span>,
  <span key={5}>    <span className="syntax-type">int</span> right <span className="syntax-operator">=</span> <span className="syntax-number">2</span> <span className="syntax-operator">*</span> i <span className="syntax-operator">+</span> <span className="syntax-number">2</span>;</span>,
  <span key={6}></span>,
  <span key={7}>    <span className="syntax-keyword">if</span>(left <span className="syntax-operator">&lt;</span> n <span className="syntax-operator">&amp;&amp;</span> arr[left] <span className="syntax-operator">&gt;</span> arr[largest])</span>,
  <span key={8}>        largest <span className="syntax-operator">=</span> left;</span>,
  <span key={9}></span>,
  <span key={10}>    <span className="syntax-keyword">if</span>(right <span className="syntax-operator">&lt;</span> n <span className="syntax-operator">&amp;&amp;</span> arr[right] <span className="syntax-operator">&gt;</span> arr[largest])</span>,
  <span key={11}>        largest <span className="syntax-operator">=</span> right;</span>,
  <span key={12}></span>,
  <span key={13}>    <span className="syntax-keyword">if</span>(largest <span className="syntax-operator">!=</span> i)</span>,
  <span key={14}>    {"{"}</span>,
  <span key={15}>        <span className="syntax-function">swap</span>(arr[i], arr[largest]);</span>,
  <span key={16}>        <span className="syntax-function">heapify</span>(arr, n, largest);</span>,
  <span key={17}>    {"}"}</span>,
  <span key={18}>{"}"}</span>,
  <span key={19}></span>,
  <span key={20}><span className="syntax-keyword">void</span> <span className="syntax-function">heapSort</span>(<span className="syntax-type">vector</span>&lt;<span className="syntax-type">int</span>&gt;&amp; arr)</span>,
  <span key={21}>{"{"}</span>,
  <span key={22}>    <span className="syntax-type">int</span> n <span className="syntax-operator">=</span> arr.size();</span>,
  <span key={23}></span>,
  <span key={24}>    <span className="syntax-keyword">for</span>(<span className="syntax-type">int</span> i <span className="syntax-operator">=</span> n <span className="syntax-operator">/</span> <span className="syntax-number">2</span> <span className="syntax-operator">-</span> <span className="syntax-number">1</span>; i <span className="syntax-operator">&gt;=</span> <span className="syntax-number">0</span>; i<span className="syntax-operator">--</span>)</span>,
  <span key={25}>        <span className="syntax-function">heapify</span>(arr, n, i);</span>,
  <span key={26}></span>,
  <span key={27}>    <span className="syntax-keyword">for</span>(<span className="syntax-type">int</span> i <span className="syntax-operator">=</span> n <span className="syntax-operator">-</span> <span className="syntax-number">1</span>; i <span className="syntax-operator">&gt;</span> <span className="syntax-number">0</span>; i<span className="syntax-operator">--</span>)</span>,
  <span key={28}>    {"{"}</span>,
  <span key={29}>        <span className="syntax-function">swap</span>(arr[<span className="syntax-number">0</span>], arr[i]);</span>,
  <span key={30}>        <span className="syntax-function">heapify</span>(arr, i, <span className="syntax-number">0</span>);</span>,
  <span key={31}>    {"}"}</span>,
  <span key={32}>{"}"}</span>
];

const buildStack = (
  n: number | null,
  heapSize: number | null,
  i: number | null,
  h_i: number | null,
  largest: number | null,
  left: number | null,
  right: number | null
): DebugMemoryEntry[] => [
  { label: "n", value: n !== null ? String(n) : "-" },
  { label: "heapSize", value: heapSize !== null ? String(heapSize) : "-" },
  { label: "i (loop)", value: i !== null ? String(i) : "-" },
  { label: "i (heapify)", value: h_i !== null ? String(h_i) : "-" },
  { label: "largest", value: largest !== null ? String(largest) : "-" },
  { label: "left", value: left !== null ? String(left) : "-" },
  { label: "right", value: right !== null ? String(right) : "-" },
];

const buildHeap = (
  array: (number | null)[],
  readsArr: number[],
  writesArr: number[]
): HeapBlock[] => {
  return [
    {
      name: "arr",
      address: "0x1000",
      values: array,
      reads: readsArr,
      writes: writesArr,
    }
  ];
};

const generateHeapSortStates = (input: string): AlgorithmState<HeapSortState>[] => {
  const originalArr = input.trim().split(/\s+/).map(Number).filter(n => !isNaN(n));
  if (originalArr.length === 0) return [];
  
  const timeline: string[] = ["Initialization"];
  const states: AlgorithmState<HeapSortState>[] = [];
  
  let currentArr = [...originalArr];

  states.push({
    step: 0, title: timeline[0], description: "",
    data: {
      array: [...currentArr], n: null, heapSize: null, i: null, h_i: null, largest: null, left: null, right: null,
      currentLine: 20, expression: null, calculation: null,
      stack: buildStack(null, null, null, null, null, null, null),
      heap: buildHeap(currentArr, [], []),
      timeline: [...timeline], currentTimelineIndex: 0
    }
  });

  const n = currentArr.length;
  states.push({
    step: states.length, title: timeline[0], description: "",
    data: {
      array: [...currentArr], n, heapSize: n, i: null, h_i: null, largest: null, left: null, right: null,
      currentLine: 22, expression: "int n = arr.size()", calculation: `n = ${n}`,
      stack: buildStack(n, n, null, null, null, null, null),
      heap: buildHeap(currentArr, [], []),
      timeline: [...timeline], currentTimelineIndex: 0
    }
  });

  const runHeapify = (heapSize: number, rootIdx: number) => {
    const callTIndex = timeline.length;
    timeline.push(`heapify(arr, ${heapSize}, ${rootIdx})`);

    states.push({
      step: states.length, title: timeline[callTIndex], description: "",
      data: {
        array: [...currentArr], n, heapSize, i: null, h_i: rootIdx, largest: null, left: null, right: null,
        currentLine: 1, expression: `heapify(arr, ${heapSize}, ${rootIdx})`, calculation: null,
        stack: buildStack(n, heapSize, null, rootIdx, null, null, null),
        heap: buildHeap(currentArr, [], []),
        timeline: [...timeline], currentTimelineIndex: callTIndex
      }
    });

    let largest = rootIdx;
    let left = 2 * rootIdx + 1;
    let right = 2 * rootIdx + 2;

    states.push({
      step: states.length, title: timeline[callTIndex], description: "",
      data: {
        array: [...currentArr], n, heapSize, i: null, h_i: rootIdx, largest, left, right,
        currentLine: 3, expression: "Init pointers", calculation: `largest = ${largest}, left = ${left}, right = ${right}`,
        stack: buildStack(n, heapSize, null, rootIdx, largest, left, right),
        heap: buildHeap(currentArr, [], []),
        timeline: [...timeline], currentTimelineIndex: callTIndex
      }
    });

    // Check left
    const leftValid = left < heapSize;
    let leftCondition = false;
    if (leftValid) {
        leftCondition = currentArr[left] > currentArr[largest];
    }
    
    states.push({
      step: states.length, title: timeline[callTIndex], description: "",
      data: {
        array: [...currentArr], n, heapSize, i: null, h_i: rootIdx, largest, left, right,
        currentLine: 7, expression: "left < n && arr[left] > arr[largest]", 
        calculation: leftValid ? `arr[${left}] (${currentArr[left]}) > arr[${largest}] (${currentArr[largest]}) is ${leftCondition}` : `${left} < ${heapSize} is false`,
        stack: buildStack(n, heapSize, null, rootIdx, largest, left, right),
        heap: buildHeap(currentArr, leftValid ? [left, largest] : [], []),
        timeline: [...timeline], currentTimelineIndex: callTIndex
      }
    });

    if (leftValid && leftCondition) {
      largest = left;
      states.push({
        step: states.length, title: timeline[callTIndex], description: "",
        data: {
          array: [...currentArr], n, heapSize, i: null, h_i: rootIdx, largest, left, right,
          currentLine: 8, expression: "largest = left", calculation: `largest = ${largest}`,
          stack: buildStack(n, heapSize, null, rootIdx, largest, left, right),
          heap: buildHeap(currentArr, [], []),
          timeline: [...timeline], currentTimelineIndex: callTIndex
        }
      });
    }

    // Check right
    const rightValid = right < heapSize;
    let rightCondition = false;
    if (rightValid) {
        rightCondition = currentArr[right] > currentArr[largest];
    }

    states.push({
      step: states.length, title: timeline[callTIndex], description: "",
      data: {
        array: [...currentArr], n, heapSize, i: null, h_i: rootIdx, largest, left, right,
        currentLine: 10, expression: "right < n && arr[right] > arr[largest]", 
        calculation: rightValid ? `arr[${right}] (${currentArr[right]}) > arr[${largest}] (${currentArr[largest]}) is ${rightCondition}` : `${right} < ${heapSize} is false`,
        stack: buildStack(n, heapSize, null, rootIdx, largest, left, right),
        heap: buildHeap(currentArr, rightValid ? [right, largest] : [], []),
        timeline: [...timeline], currentTimelineIndex: callTIndex
      }
    });

    if (rightValid && rightCondition) {
      largest = right;
      states.push({
        step: states.length, title: timeline[callTIndex], description: "",
        data: {
          array: [...currentArr], n, heapSize, i: null, h_i: rootIdx, largest, left, right,
          currentLine: 11, expression: "largest = right", calculation: `largest = ${largest}`,
          stack: buildStack(n, heapSize, null, rootIdx, largest, left, right),
          heap: buildHeap(currentArr, [], []),
          timeline: [...timeline], currentTimelineIndex: callTIndex
        }
      });
    }

    states.push({
      step: states.length, title: timeline[callTIndex], description: "",
      data: {
        array: [...currentArr], n, heapSize, i: null, h_i: rootIdx, largest, left, right,
        currentLine: 13, expression: "largest != i", calculation: `${largest} != ${rootIdx} is ${largest !== rootIdx}`,
        stack: buildStack(n, heapSize, null, rootIdx, largest, left, right),
        heap: buildHeap(currentArr, [], []),
        timeline: [...timeline], currentTimelineIndex: callTIndex
      }
    });

    if (largest !== rootIdx) {
      const temp = currentArr[rootIdx];
      currentArr[rootIdx] = currentArr[largest];
      currentArr[largest] = temp;
      currentArr = [...currentArr];

      states.push({
        step: states.length, title: timeline[callTIndex], description: "",
        data: {
          array: [...currentArr], n, heapSize, i: null, h_i: rootIdx, largest, left, right,
          currentLine: 15, expression: `swap(arr[i], arr[largest])`, calculation: `Swapped arr[${rootIdx}] and arr[${largest}]`,
          stack: buildStack(n, heapSize, null, rootIdx, largest, left, right),
          heap: buildHeap(currentArr, [], [rootIdx, largest]),
          timeline: [...timeline], currentTimelineIndex: callTIndex
        }
      });

      states.push({
        step: states.length, title: timeline[callTIndex], description: "",
        data: {
          array: [...currentArr], n, heapSize, i: null, h_i: rootIdx, largest, left, right,
          currentLine: 16, expression: `heapify(arr, n, largest)`, calculation: `heapify(arr, ${heapSize}, ${largest})`,
          stack: buildStack(n, heapSize, null, rootIdx, largest, left, right),
          heap: buildHeap(currentArr, [], []),
          timeline: [...timeline], currentTimelineIndex: callTIndex
        }
      });

      runHeapify(heapSize, largest);
    }
  };

  const buildHeapTIndex = timeline.length;
  timeline.push("Build Max Heap");

  for (let i = Math.floor(n / 2) - 1; i >= 0; i--) {
    states.push({
      step: states.length, title: timeline[buildHeapTIndex], description: "",
      data: {
        array: [...currentArr], n, heapSize: n, i, h_i: null, largest: null, left: null, right: null,
        currentLine: 24, expression: "Build loop", calculation: `i = ${i}`,
        stack: buildStack(n, n, i, null, null, null, null),
        heap: buildHeap(currentArr, [], []),
        timeline: [...timeline], currentTimelineIndex: buildHeapTIndex
      }
    });

    states.push({
      step: states.length, title: timeline[buildHeapTIndex], description: "",
      data: {
        array: [...currentArr], n, heapSize: n, i, h_i: null, largest: null, left: null, right: null,
        currentLine: 25, expression: `heapify(arr, n, i)`, calculation: `heapify(arr, ${n}, ${i})`,
        stack: buildStack(n, n, i, null, null, null, null),
        heap: buildHeap(currentArr, [], []),
        timeline: [...timeline], currentTimelineIndex: buildHeapTIndex
      }
    });
    runHeapify(n, i);
  }

  for (let i = n - 1; i > 0; i--) {
    const extractTIndex = timeline.length;
    timeline.push(`Extract Max ${currentArr[0]}`);

    states.push({
      step: states.length, title: timeline[extractTIndex], description: "",
      data: {
        array: [...currentArr], n, heapSize: i + 1, i, h_i: null, largest: null, left: null, right: null,
        currentLine: 27, expression: "Extract loop", calculation: `i = ${i}`,
        stack: buildStack(n, i + 1, i, null, null, null, null),
        heap: buildHeap(currentArr, [], []),
        timeline: [...timeline], currentTimelineIndex: extractTIndex
      }
    });

    const temp = currentArr[0];
    currentArr[0] = currentArr[i];
    currentArr[i] = temp;
    currentArr = [...currentArr];

    states.push({
      step: states.length, title: timeline[extractTIndex], description: "",
      data: {
        array: [...currentArr], n, heapSize: i, i, h_i: null, largest: null, left: null, right: null,
        currentLine: 29, expression: `swap(arr[0], arr[i])`, calculation: `Swapped arr[0] and arr[${i}]`,
        stack: buildStack(n, i, i, null, null, null, null),
        heap: buildHeap(currentArr, [], [0, i]),
        timeline: [...timeline], currentTimelineIndex: extractTIndex
      }
    });

    states.push({
      step: states.length, title: timeline[extractTIndex], description: "",
      data: {
        array: [...currentArr], n, heapSize: i, i, h_i: null, largest: null, left: null, right: null,
        currentLine: 30, expression: `heapify(arr, i, 0)`, calculation: `heapify(arr, ${i}, 0)`,
        stack: buildStack(n, i, i, null, null, null, null),
        heap: buildHeap(currentArr, [], []),
        timeline: [...timeline], currentTimelineIndex: extractTIndex
      }
    });

    runHeapify(i, 0);
  }

  const endTIndex = timeline.length;
  timeline.push("Done");
  
  states.push({
    step: states.length, title: timeline[endTIndex], description: "",
    data: {
      array: [...currentArr], n, heapSize: 0, i: null, h_i: null, largest: null, left: null, right: null,
      currentLine: 32, expression: null, calculation: null,
      stack: buildStack(n, 0, null, null, null, null, null),
      heap: buildHeap(currentArr, [], []),
      timeline: [...timeline], currentTimelineIndex: endTIndex
    }
  });

  return states;
};

const HeapSort = () => {
  const [inputRaw, setInputRaw] = useState("12 11 13 5 6 7");
  const [states, setStates] = useState<AlgorithmState<HeapSortState>[]>(() =>
    generateHeapSortStates("12 11 13 5 6 7")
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

  const stateData = state.data as HeapSortState | undefined;

  const handleGenerate = () => {
    const newStates = generateHeapSortStates(inputRaw);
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
    const newStates = generateHeapSortStates(newInput);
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

  const renderMainArray = () => {
    if (!stateData) return null;
    const arr = stateData.array;
    const { heapSize, h_i, largest, left, right, heap } = stateData;
    const reads = heap[0]?.reads || [];
    const writes = heap[0]?.writes || [];

    const activeElements = [];
    const sortedElements = [];

    for (let idx = 0; idx < arr.length; idx++) {
      const isRead = reads.includes(idx);
      const isWrite = writes.includes(idx);
      
      const isHi = h_i === idx;
      const isLargest = largest === idx;
      const isLeft = left === idx;
      const isRight = right === idx;
      
      const inHeap = heapSize !== null && idx < heapSize;
      
      let bgClass = "";
      if (!inHeap) {
        bgClass = "processed";
      } else if (isHi || isLargest) {
        bgClass = "active";
      }

      let pointerCount = 0;
      const getPointerStyle = (color: string): React.CSSProperties => {
        const style: React.CSSProperties = { color, top: `${-30 - (pointerCount * 22)}px` };
        pointerCount++;
        return style;
      };
      
      const cell = (
        <div key={idx} className="lc-cell-wrapper" style={{ opacity: inHeap ? 1 : 0.4 }}>
          {isRight && <div className="lc-pointer" style={getPointerStyle("#4ec9b0")}>r↓</div>}
          {isLeft && <div className="lc-pointer" style={getPointerStyle("#569cd6")}>l↓</div>}
          {isLargest && <div className="lc-pointer" style={getPointerStyle("#ce9178")}>L↓</div>}
          {isHi && <div className="lc-pointer" style={getPointerStyle("#dcdcaa")}>i↓</div>}
          
          <div className={`lc-cell ${bgClass} ${isRead ? 'read' : ''} ${isWrite ? 'write' : ''}`}>
            {arr[idx]}
          </div>
          <div className="lc-cell-index">{idx}</div>
        </div>
      );

      if (inHeap) {
        activeElements.push(cell);
      } else {
        sortedElements.push(cell);
      }
    }
    
    return (
      <div style={{ display: 'flex', gap: '32px' }}>
        {activeElements.length > 0 && (
          <div className="lc-merge-group">
            <div className="lc-merge-group-box"></div>
            {activeElements}
          </div>
        )}
        
        {sortedElements.length > 0 && (
          <div className="lc-merge-group">
            {sortedElements}
          </div>
        )}
      </div>
    );
  };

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

        <div className="lc-panel-header">HeapSort.cpp</div>
        <div className="lc-panel-content lc-code-editor">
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
              placeholder="12 11 13 5 6 7"
            />
            <button className="lc-btn primary" onClick={handleGenerate}>Generate</button>
            <button className="lc-btn" onClick={handleRandom}>Random</button>
          </div>
        </div>
        
        <div className="lc-panel-content lc-visualization-container">
          <div className="lc-canvas">
            <div style={{ display: "flex", flexDirection: "column", marginTop: "40px", alignItems: "center" }}>
              
              <div className="lc-array-label" style={{ marginBottom: "16px" }}>INPUT ARRAY (ARR)</div>
              
              <div style={{ color: '#9cdcfe', fontSize: '14px', fontWeight: 'bold', letterSpacing: '1px', marginBottom: '120px' }}>
                {stateData && stateData.heapSize !== null && stateData.heapSize > 0 
                  ? `ACTIVE HEAP (0 to ${stateData.heapSize - 1})` 
                  : "SORTED"}
              </div>

              <div className="lc-array-cells">
                {renderMainArray()}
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
            <div className="lc-timeline-list" style={{ flex: 1, overflowY: 'auto' }}>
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

export default HeapSort;
