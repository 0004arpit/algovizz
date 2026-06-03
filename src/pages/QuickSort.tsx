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

interface QuickSortState {
  array: (number | null)[];
  low: number | null;
  high: number | null;
  pi: number | null;
  pivotVal: number | null;
  i: number | null;
  j: number | null;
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
  <span key={1}><span className="syntax-type">int</span> <span className="syntax-function">partition</span>(<span className="syntax-type">vector</span>&lt;<span className="syntax-type">int</span>&gt;&amp; arr, <span className="syntax-type">int</span> low, <span className="syntax-type">int</span> high)</span>,
  <span key={2}>{"{"}</span>,
  <span key={3}>    <span className="syntax-type">int</span> pivot <span className="syntax-operator">=</span> arr[high];</span>,
  <span key={4}>    <span className="syntax-type">int</span> i <span className="syntax-operator">=</span> low <span className="syntax-operator">-</span> <span className="syntax-number">1</span>;</span>,
  <span key={5}></span>,
  <span key={6}>    <span className="syntax-keyword">for</span>(<span className="syntax-type">int</span> j <span className="syntax-operator">=</span> low; j <span className="syntax-operator">&lt;</span> high; j<span className="syntax-operator">++</span>)</span>,
  <span key={7}>    {"{"}</span>,
  <span key={8}>        <span className="syntax-keyword">if</span>(arr[j] <span className="syntax-operator">&lt;</span> pivot)</span>,
  <span key={9}>        {"{"}</span>,
  <span key={10}>            i<span className="syntax-operator">++</span>;</span>,
  <span key={11}>            <span className="syntax-function">swap</span>(arr[i], arr[j]);</span>,
  <span key={12}>        {"}"}</span>,
  <span key={13}>    {"}"}</span>,
  <span key={14}></span>,
  <span key={15}>    <span className="syntax-function">swap</span>(arr[i <span className="syntax-operator">+</span> <span className="syntax-number">1</span>], arr[high]);</span>,
  <span key={16}></span>,
  <span key={17}>    <span className="syntax-keyword">return</span> i <span className="syntax-operator">+</span> <span className="syntax-number">1</span>;</span>,
  <span key={18}>{"}"}</span>,
  <span key={19}></span>,
  <span key={20}><span className="syntax-keyword">void</span> <span className="syntax-function">quickSort</span>(<span className="syntax-type">vector</span>&lt;<span className="syntax-type">int</span>&gt;&amp; arr, <span className="syntax-type">int</span> low, <span className="syntax-type">int</span> high)</span>,
  <span key={21}>{"{"}</span>,
  <span key={22}>    <span className="syntax-keyword">if</span>(low <span className="syntax-operator">&lt;</span> high)</span>,
  <span key={23}>    {"{"}</span>,
  <span key={24}>        <span className="syntax-type">int</span> pi <span className="syntax-operator">=</span> <span className="syntax-function">partition</span>(arr, low, high);</span>,
  <span key={25}></span>,
  <span key={26}>        <span className="syntax-function">quickSort</span>(arr, low, pi <span className="syntax-operator">-</span> <span className="syntax-number">1</span>);</span>,
  <span key={27}></span>,
  <span key={28}>        <span className="syntax-function">quickSort</span>(arr, pi <span className="syntax-operator">+</span> <span className="syntax-number">1</span>, high);</span>,
  <span key={29}>    {"}"}</span>,
  <span key={30}>{"}"}</span>
];

const buildStack = (
  low: number | null,
  high: number | null,
  pi: number | null,
  pivotVal: number | null,
  i: number | null,
  j: number | null
): DebugMemoryEntry[] => [
  { label: "low", value: low !== null ? String(low) : "-" },
  { label: "high", value: high !== null ? String(high) : "-" },
  { label: "pi", value: pi !== null ? String(pi) : "-" },
  { label: "pivot", value: pivotVal !== null ? String(pivotVal) : "-" },
  { label: "i", value: i !== null ? String(i) : "-" },
  { label: "j", value: j !== null ? String(j) : "-" },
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

const generateQuickSortStates = (input: string): AlgorithmState<QuickSortState>[] => {
  const originalArr = input.trim().split(/\s+/).map(Number).filter(n => !isNaN(n));
  if (originalArr.length === 0) return [];
  
  const timeline: string[] = ["Initialization"];
  const states: AlgorithmState<QuickSortState>[] = [];
  
  let currentArr = [...originalArr];

  states.push({
    step: 0, title: timeline[0], description: "",
    data: {
      array: [...currentArr], low: null, high: null, pi: null, pivotVal: null, i: null, j: null,
      currentLine: 20, expression: null, calculation: null,
      stack: buildStack(null, null, null, null, null, null),
      heap: buildHeap(currentArr, [], []),
      timeline: [...timeline], currentTimelineIndex: 0
    }
  });

  const runQuickSort = (low: number, high: number) => {
    const callTIndex = timeline.length;
    timeline.push(`quickSort(arr, ${low}, ${high})`);

    states.push({
      step: states.length, title: timeline[callTIndex], description: "",
      data: {
        array: [...currentArr], low, high, pi: null, pivotVal: null, i: null, j: null,
        currentLine: 20, expression: `quickSort(arr, ${low}, ${high})`, calculation: null,
        stack: buildStack(low, high, null, null, null, null),
        heap: buildHeap(currentArr, [], []),
        timeline: [...timeline], currentTimelineIndex: callTIndex
      }
    });

    states.push({
      step: states.length, title: timeline[callTIndex], description: "",
      data: {
        array: [...currentArr], low, high, pi: null, pivotVal: null, i: null, j: null,
        currentLine: 22, expression: `low < high`, calculation: `${low} < ${high} is ${low < high}`,
        stack: buildStack(low, high, null, null, null, null),
        heap: buildHeap(currentArr, [], []),
        timeline: [...timeline], currentTimelineIndex: callTIndex
      }
    });

    if (low < high) {
      const partTIndex = timeline.length;
      timeline.push(`partition(arr, ${low}, ${high})`);

      states.push({
        step: states.length, title: timeline[partTIndex], description: "",
        data: {
          array: [...currentArr], low, high, pi: null, pivotVal: null, i: null, j: null,
          currentLine: 24, expression: `partition(arr, ${low}, ${high})`, calculation: null,
          stack: buildStack(low, high, null, null, null, null),
          heap: buildHeap(currentArr, [], []),
          timeline: [...timeline], currentTimelineIndex: partTIndex
        }
      });

      const pivot = currentArr[high];
      
      states.push({
        step: states.length, title: timeline[partTIndex], description: "",
        data: {
          array: [...currentArr], low, high, pi: null, pivotVal: pivot, i: null, j: null,
          currentLine: 3, expression: `int pivot = arr[high]`, calculation: `pivot = arr[${high}] = ${pivot}`,
          stack: buildStack(low, high, null, pivot, null, null),
          heap: buildHeap(currentArr, [high], []),
          timeline: [...timeline], currentTimelineIndex: partTIndex
        }
      });

      let i = low - 1;
      
      states.push({
        step: states.length, title: timeline[partTIndex], description: "",
        data: {
          array: [...currentArr], low, high, pi: null, pivotVal: pivot, i, j: null,
          currentLine: 4, expression: `int i = low - 1`, calculation: `i = ${i}`,
          stack: buildStack(low, high, null, pivot, i, null),
          heap: buildHeap(currentArr, [], []),
          timeline: [...timeline], currentTimelineIndex: partTIndex
        }
      });

      let j = low;

      states.push({
        step: states.length, title: timeline[partTIndex], description: "",
        data: {
          array: [...currentArr], low, high, pi: null, pivotVal: pivot, i, j,
          currentLine: 6, expression: `int j = low`, calculation: `j = ${j}`,
          stack: buildStack(low, high, null, pivot, i, j),
          heap: buildHeap(currentArr, [], []),
          timeline: [...timeline], currentTimelineIndex: partTIndex
        }
      });

      for (; j < high; j++) {
        states.push({
          step: states.length, title: timeline[partTIndex], description: "",
          data: {
            array: [...currentArr], low, high, pi: null, pivotVal: pivot, i, j,
            currentLine: 6, expression: `j < high`, calculation: `${j} < ${high} is true`,
            stack: buildStack(low, high, null, pivot, i, j),
            heap: buildHeap(currentArr, [], []),
            timeline: [...timeline], currentTimelineIndex: partTIndex
          }
        });

        const condition = currentArr[j] < pivot;

        states.push({
          step: states.length, title: timeline[partTIndex], description: "",
          data: {
            array: [...currentArr], low, high, pi: null, pivotVal: pivot, i, j,
            currentLine: 8, expression: `arr[j] < pivot`, calculation: `arr[${j}] < ${pivot} is ${condition}`,
            stack: buildStack(low, high, null, pivot, i, j),
            heap: buildHeap(currentArr, [j], []),
            timeline: [...timeline], currentTimelineIndex: partTIndex
          }
        });

        if (condition) {
          i++;
          states.push({
            step: states.length, title: timeline[partTIndex], description: "",
            data: {
              array: [...currentArr], low, high, pi: null, pivotVal: pivot, i, j,
              currentLine: 10, expression: `i++`, calculation: `i becomes ${i}`,
              stack: buildStack(low, high, null, pivot, i, j),
              heap: buildHeap(currentArr, [], []),
              timeline: [...timeline], currentTimelineIndex: partTIndex
            }
          });

          // Swap arr[i] and arr[j]
          const temp = currentArr[i];
          currentArr[i] = currentArr[j];
          currentArr[j] = temp;
          currentArr = [...currentArr];

          states.push({
            step: states.length, title: timeline[partTIndex], description: "",
            data: {
              array: [...currentArr], low, high, pi: null, pivotVal: pivot, i, j,
              currentLine: 11, expression: `swap(arr[i], arr[j])`, calculation: `Swapped arr[${i}] and arr[${j}]`,
              stack: buildStack(low, high, null, pivot, i, j),
              heap: buildHeap(currentArr, [], [i, j]),
              timeline: [...timeline], currentTimelineIndex: partTIndex
            }
          });
        }
      }

      states.push({
        step: states.length, title: timeline[partTIndex], description: "",
        data: {
          array: [...currentArr], low, high, pi: null, pivotVal: pivot, i, j,
          currentLine: 6, expression: `j < high`, calculation: `${j} < ${high} is false`,
          stack: buildStack(low, high, null, pivot, i, j),
          heap: buildHeap(currentArr, [], []),
          timeline: [...timeline], currentTimelineIndex: partTIndex
        }
      });

      // Swap pivot
      const temp2 = currentArr[i + 1];
      currentArr[i + 1] = currentArr[high];
      currentArr[high] = temp2;
      currentArr = [...currentArr];

      states.push({
        step: states.length, title: timeline[partTIndex], description: "",
        data: {
          array: [...currentArr], low, high, pi: null, pivotVal: pivot, i, j: null,
          currentLine: 15, expression: `swap(arr[i + 1], arr[high])`, calculation: `Swapped arr[${i + 1}] and arr[${high}]`,
          stack: buildStack(low, high, null, pivot, i, null),
          heap: buildHeap(currentArr, [], [i + 1, high]),
          timeline: [...timeline], currentTimelineIndex: partTIndex
        }
      });

      const pi = i + 1;

      states.push({
        step: states.length, title: timeline[partTIndex], description: "",
        data: {
          array: [...currentArr], low, high, pi: null, pivotVal: pivot, i, j: null,
          currentLine: 17, expression: `return i + 1`, calculation: `returns ${pi}`,
          stack: buildStack(low, high, null, pivot, i, null),
          heap: buildHeap(currentArr, [], []),
          timeline: [...timeline], currentTimelineIndex: partTIndex
        }
      });

      states.push({
        step: states.length, title: timeline[callTIndex], description: "",
        data: {
          array: [...currentArr], low, high, pi, pivotVal: null, i: null, j: null,
          currentLine: 24, expression: `int pi = partition(...)`, calculation: `pi = ${pi}`,
          stack: buildStack(low, high, pi, null, null, null),
          heap: buildHeap(currentArr, [], []),
          timeline: [...timeline], currentTimelineIndex: callTIndex
        }
      });

      states.push({
        step: states.length, title: timeline[callTIndex], description: "",
        data: {
          array: [...currentArr], low, high, pi, pivotVal: null, i: null, j: null,
          currentLine: 26, expression: `quickSort(arr, low, pi - 1)`, calculation: `quickSort(arr, ${low}, ${pi - 1})`,
          stack: buildStack(low, high, pi, null, null, null),
          heap: buildHeap(currentArr, [], []),
          timeline: [...timeline], currentTimelineIndex: callTIndex
        }
      });
      runQuickSort(low, pi - 1);

      states.push({
        step: states.length, title: timeline[callTIndex], description: "",
        data: {
          array: [...currentArr], low, high, pi, pivotVal: null, i: null, j: null,
          currentLine: 28, expression: `quickSort(arr, pi + 1, high)`, calculation: `quickSort(arr, ${pi + 1}, ${high})`,
          stack: buildStack(low, high, pi, null, null, null),
          heap: buildHeap(currentArr, [], []),
          timeline: [...timeline], currentTimelineIndex: callTIndex
        }
      });
      runQuickSort(pi + 1, high);

    }
  };

  runQuickSort(0, originalArr.length - 1);

  const endTIndex = timeline.length;
  timeline.push("Done");
  
  states.push({
    step: states.length, title: timeline[endTIndex], description: "",
    data: {
      array: [...currentArr], low: null, high: null, pi: null, pivotVal: null, i: null, j: null,
      currentLine: 30, expression: null, calculation: null,
      stack: buildStack(null, null, null, null, null, null),
      heap: buildHeap(currentArr, [], []),
      timeline: [...timeline], currentTimelineIndex: endTIndex
    }
  });

  return states;
};

const QuickSort = () => {
  const [inputRaw, setInputRaw] = useState("10 80 30 90 40 50 70");
  const [states, setStates] = useState<AlgorithmState<QuickSortState>[]>(() =>
    generateQuickSortStates("10 80 30 90 40 50 70")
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

  const stateData = state.data as QuickSortState | undefined;

  const handleGenerate = () => {
    const newStates = generateQuickSortStates(inputRaw);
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
    const newStates = generateQuickSortStates(newInput);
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
    const { low, high, i: iPtr, j: jPtr, pivotVal, heap } = stateData;
    const reads = heap[0]?.reads || [];
    const writes = heap[0]?.writes || [];

    const elements = [];
    let idx = 0;

    while (idx < arr.length) {
      if (low !== null && high !== null && idx === low) {
        const groupCells = [];
        for (let k = low; k <= high; k++) {
          const isRead = reads.includes(k);
          const isWrite = writes.includes(k);
          const isI = iPtr === k;
          const isJ = jPtr === k;
          
          let bgClass = "";
          // Highlight pivot
          if (k === high && pivotVal !== null) {
            bgClass = "processed"; // Give pivot a special look
          } else if (iPtr !== null && k <= iPtr) {
            // Elements <= pivot
            bgClass = "active";
          }
          
          groupCells.push(
            <div key={k} className="lc-cell-wrapper">
              {isI && <div className="lc-pointer">i↓</div>}
              {isJ && <div className="lc-pointer" style={{color: "#ce9178", marginTop: isI ? "-20px" : "0"}}>j↓</div>}
              <div className={`lc-cell ${bgClass} ${isRead ? 'read' : ''} ${isWrite ? 'write' : ''}`}>
                {arr[k]}
              </div>
              <div className="lc-cell-index">{k}</div>
            </div>
          );
          idx++;
        }

        let label = "PARTITIONING";
        if (stateData.currentLine === 26) label = "LEFT PARTITION";
        else if (stateData.currentLine === 28) label = "RIGHT PARTITION";
        
        elements.push(
          <div key={`group-${low}-${high}`} className="lc-merge-group">
            <div className="lc-merge-group-box"></div>
            <div className="lc-merge-group-label">{label}</div>
            {groupCells}
          </div>
        );
      } else {
        const isRead = reads.includes(idx);
        const isWrite = writes.includes(idx);
        const isI = iPtr === idx;
        const isJ = jPtr === idx;

        elements.push(
          <div key={idx} className="lc-cell-wrapper" style={{ opacity: low !== null ? 0.4 : 1 }}>
            {isI && <div className="lc-pointer">i↓</div>}
            {isJ && <div className="lc-pointer" style={{color: "#ce9178", marginTop: isI ? "-20px" : "0"}}>j↓</div>}
            <div className={`lc-cell ${isRead ? 'read' : ''} ${isWrite ? 'write' : ''}`}>
              {arr[idx]}
            </div>
            <div className="lc-cell-index">{idx}</div>
          </div>
        );
        idx++;
      }
    }
    return elements;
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

        <div className="lc-panel-header">QuickSort.cpp</div>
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
              placeholder="10 80 30 90 40 50 70"
            />
            <button className="lc-btn primary" onClick={handleGenerate}>Generate</button>
            <button className="lc-btn" onClick={handleRandom}>Random</button>
          </div>
        </div>
        
        <div className="lc-panel-content lc-visualization-container">
          <div className="lc-canvas">
            <div style={{ display: "flex", flexDirection: "column", gap: "80px", marginTop: "20px", alignItems: "center" }}>
              
              {/* Main Array */}
              <div className="lc-array-group">
                <div className="lc-array-label" style={{ marginBottom: "12px" }}>Input Array (arr)</div>
                <div className="lc-array-cells">
                  {renderMainArray()}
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

export default QuickSort;
