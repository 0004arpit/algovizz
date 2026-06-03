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

interface SweepLineState {
  intervals: [number, number][];
  events: [number, number][];
  currentIntervalIndex: number;
  currentEventIndex: number;
  active: number | null;
  answer: number | null;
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
  <span key={0}><span className="syntax-type">int</span> <span className="syntax-function">maxOverlap</span>(<span className="syntax-type">vector</span>&lt;<span className="syntax-type">pair</span>&lt;<span className="syntax-type">int</span>,<span className="syntax-type">int</span>&gt;&gt;&amp; intervals)</span>,
  <span key={1}>{"{"}</span>,
  <span key={2}>    <span className="syntax-type">vector</span>&lt;<span className="syntax-type">pair</span>&lt;<span className="syntax-type">int</span>,<span className="syntax-type">int</span>&gt;&gt; events;</span>,
  <span key={3}></span>,
  <span key={4}>    <span className="syntax-keyword">for</span>(<span className="syntax-keyword">auto</span>&amp; interval : intervals)</span>,
  <span key={5}>    {"{"}</span>,
  <span key={6}>        events.push_back({"{"}interval.first, <span className="syntax-number">1</span>{"}"});</span>,
  <span key={7}>        events.push_back({"{"}interval.second, <span className="syntax-operator">-</span><span className="syntax-number">1</span>{"}"});</span>,
  <span key={8}>    {"}"}</span>,
  <span key={9}></span>,
  <span key={10}>    sort(events.begin(), events.end());</span>,
  <span key={11}></span>,
  <span key={12}>    <span className="syntax-type">int</span> active <span className="syntax-operator">=</span> <span className="syntax-number">0</span>;</span>,
  <span key={13}>    <span className="syntax-type">int</span> answer <span className="syntax-operator">=</span> <span className="syntax-number">0</span>;</span>,
  <span key={14}></span>,
  <span key={15}>    <span className="syntax-keyword">for</span>(<span className="syntax-keyword">auto</span>&amp; event : events)</span>,
  <span key={16}>    {"{"}</span>,
  <span key={17}>        active <span className="syntax-operator">+=</span> event.second;</span>,
  <span key={18}>        answer <span className="syntax-operator">=</span> max(answer, active);</span>,
  <span key={19}>    {"}"}</span>,
  <span key={20}></span>,
  <span key={21}>    <span className="syntax-keyword">return</span> answer;</span>,
  <span key={22}>{"}"}</span>
];

const buildStack = (
  intervalIdx: number,
  eventIdx: number,
  active: number | null,
  answer: number | null
): DebugMemoryEntry[] => [
  { label: "interval_idx", value: intervalIdx >= 0 ? String(intervalIdx) : "-" },
  { label: "event_idx", value: eventIdx >= 0 ? String(eventIdx) : "-" },
  { label: "active", value: active !== null ? String(active) : "-" },
  { label: "answer", value: answer !== null ? String(answer) : "-" },
];

const buildHeap = (
  intervals: [number, number][],
  events: [number, number][],
  readsArr: number[],
  writesArr: number[],
  eventReads: number[]
): HeapBlock[] => [
  {
    name: "intervals",
    address: "0x1000",
    values: intervals.map(i => `[${i[0]},${i[1]}]`),
    reads: readsArr,
    writes: [],
  },
  {
    name: "events",
    address: "0x2000",
    values: events.map(e => `(${e[0]},${e[1] > 0 ? '+1' : '-1'})`),
    reads: eventReads,
    writes: writesArr,
  }
];

const parseIntervals = (input: string): [number, number][] => {
  const intervals: [number, number][] = [];
  const regex = /\[\s*(-?\d+)\s*,\s*(-?\d+)\s*\]/g;
  let match;
  while ((match = regex.exec(input)) !== null) {
    intervals.push([parseInt(match[1], 10), parseInt(match[2], 10)]);
  }
  return intervals;
};

const generateSweepLineStates = (input: string): AlgorithmState<SweepLineState>[] => {
  const intervals = parseIntervals(input);
  if (intervals.length === 0) return [];

  const timeline: string[] = ["Initialization"];
  const states: AlgorithmState<SweepLineState>[] = [];

  const events: [number, number][] = [];

  states.push({
    step: states.length, title: "Initialization", description: "",
    data: {
      intervals, events: [...events], currentIntervalIndex: -1, currentEventIndex: -1,
      active: null, answer: null,
      currentLine: 3, expression: `vector<pair<int,int>> events`, calculation: `events = []`,
      stack: buildStack(-1, -1, null, null),
      heap: buildHeap(intervals, events, [], [], []),
      timeline: [], currentTimelineIndex: 0
    }
  });

  for (let i = 0; i < intervals.length; i++) {
    const iterTitle = `Parse Interval ${i}`;
    timeline.push(iterTitle);
    const tlIdx = timeline.length - 1;

    events.push([intervals[i][0], 1]);
    states.push({
      step: states.length, title: iterTitle, description: "",
      data: {
        intervals, events: [...events], currentIntervalIndex: i, currentEventIndex: -1,
        active: null, answer: null,
        currentLine: 7, expression: `events.push_back({interval.first, 1})`, calculation: `add (${intervals[i][0]}, +1)`,
        stack: buildStack(i, -1, null, null),
        heap: buildHeap(intervals, events, [i], [events.length - 1], []),
        timeline: [], currentTimelineIndex: tlIdx
      }
    });

    events.push([intervals[i][1], -1]);
    states.push({
      step: states.length, title: iterTitle, description: "",
      data: {
        intervals, events: [...events], currentIntervalIndex: i, currentEventIndex: -1,
        active: null, answer: null,
        currentLine: 8, expression: `events.push_back({interval.second, -1})`, calculation: `add (${intervals[i][1]}, -1)`,
        stack: buildStack(i, -1, null, null),
        heap: buildHeap(intervals, events, [i], [events.length - 1], []),
        timeline: [], currentTimelineIndex: tlIdx
      }
    });
  }

  timeline.push("Sort Events");
  const tlIdxSort = timeline.length - 1;
  events.sort((a, b) => {
    if (a[0] !== b[0]) return a[0] - b[0];
    return a[1] - b[1];
  });

  states.push({
    step: states.length, title: "Sort Events", description: "",
    data: {
      intervals, events: [...events], currentIntervalIndex: -1, currentEventIndex: -1,
      active: null, answer: null,
      currentLine: 11, expression: `sort(events.begin(), events.end())`, calculation: `Sorted ${events.length} events by position`,
      stack: buildStack(-1, -1, null, null),
      heap: buildHeap(intervals, events, [], Array.from({length: events.length}, (_, i) => i), []),
      timeline: [], currentTimelineIndex: tlIdxSort
    }
  });

  let active = 0;
  let answer = 0;

  timeline.push("Initialize Counters");
  const tlIdxInitCounters = timeline.length - 1;
  states.push({
    step: states.length, title: "Initialize Counters", description: "",
    data: {
      intervals, events: [...events], currentIntervalIndex: -1, currentEventIndex: -1,
      active, answer,
      currentLine: 14, expression: `active = 0; answer = 0;`, calculation: `active = 0, answer = 0`,
      stack: buildStack(-1, -1, active, answer),
      heap: buildHeap(intervals, events, [], [], []),
      timeline: [], currentTimelineIndex: tlIdxInitCounters
    }
  });

  for (let i = 0; i < events.length; i++) {
    const iterTitle = `Process Event ${i}`;
    timeline.push(iterTitle);
    const tlIdx = timeline.length - 1;
    const event = events[i];

    const prevActive = active;
    active += event[1];

    states.push({
      step: states.length, title: iterTitle, description: "",
      data: {
        intervals, events: [...events], currentIntervalIndex: -1, currentEventIndex: i,
        active, answer,
        currentLine: 18, expression: `active += event.second`, calculation: `active = ${prevActive} + (${event[1]}) = ${active}`,
        stack: buildStack(-1, i, active, answer),
        heap: buildHeap(intervals, events, [], [], [i]),
        timeline: [], currentTimelineIndex: tlIdx
      }
    });

    const prevAnswer = answer;
    answer = Math.max(answer, active);

    states.push({
      step: states.length, title: iterTitle, description: "",
      data: {
        intervals, events: [...events], currentIntervalIndex: -1, currentEventIndex: i,
        active, answer,
        currentLine: 19, expression: `answer = max(answer, active)`, calculation: `answer = max(${prevAnswer}, ${active}) = ${answer}`,
        stack: buildStack(-1, i, active, answer),
        heap: buildHeap(intervals, events, [], [], [i]),
        timeline: [], currentTimelineIndex: tlIdx
      }
    });
  }

  timeline.push("Return");
  states.push({
    step: states.length, title: "Return", description: "",
    data: {
      intervals, events: [...events], currentIntervalIndex: -1, currentEventIndex: -1,
      active, answer,
      currentLine: 22, expression: `return answer`, calculation: `return ${answer}`,
      stack: buildStack(-1, -1, active, answer),
      heap: buildHeap(intervals, events, [], [], []),
      timeline: [], currentTimelineIndex: timeline.length - 1
    }
  });

  states.forEach(s => { s.data!.timeline = timeline; });

  return states;
};

const SweepLine = () => {
  const [inputRaw, setInputRaw] = useState("[1,4] [2,5] [7,9] [3,6]");
  const [states, setStates] = useState<AlgorithmState<SweepLineState>[]>(() =>
    generateSweepLineStates("[1,4] [2,5] [7,9] [3,6]")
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

  const stateData = state.data as SweepLineState | undefined;

  const handleGenerate = () => {
    const newStates = generateSweepLineStates(inputRaw);
    if (newStates.length > 0) {
      setStates(newStates);
      jumpToStep(0);
      pause();
    }
  };

  const handleRandom = () => {
    const numIntervals = Math.floor(Math.random() * 4) + 3;
    const arr = [];
    for (let i = 0; i < numIntervals; i++) {
      const start = Math.floor(Math.random() * 10);
      const end = start + Math.floor(Math.random() * 5) + 1;
      arr.push(`[${start},${end}]`);
    }
    const newInput = arr.join(" ");
    setInputRaw(newInput);
    const newStates = generateSweepLineStates(newInput);
    setStates(newStates);
    jumpToStep(0);
    pause();
  };

  // Resizing logic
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

        <div className="lc-panel-header">SweepLine.cpp</div>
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
              placeholder="[1,4] [2,5] [7,9] [3,6]"
            />
            <button className="lc-btn primary" onClick={handleGenerate}>Generate</button>
            <button className="lc-btn" onClick={handleRandom}>Random</button>
          </div>
        </div>
        
        <div className="lc-panel-content lc-visualization-container">
          <div className="lc-canvas">
            <div style={{ display: "flex", flexDirection: "column", gap: "60px", marginTop: "20px", alignItems: "center", width: "100%", padding: "0 20px" }}>
              
              {/* Input Intervals */}
              <div className="lc-array-group" style={{ width: "100%", overflowX: "auto" }}>
                <div className="lc-array-label" style={{ marginBottom: "12px" }}>Intervals</div>
                <div className="lc-array-cells" style={{ position: "relative", justifyContent: "flex-start", flexWrap: "wrap", gap: "10px" }}>
                  {stateData?.intervals.map((interval, i) => {
                    const isRead = stateData.heap[0].reads.includes(i);
                    const isActive = stateData.currentIntervalIndex === i;
                    return (
                      <div key={i} className="lc-cell-wrapper">
                        {isActive && <div className="lc-pointer">↓</div>}
                        <div className={`lc-cell ${isRead ? 'read' : ''}`} style={{ width: 'auto', padding: '0 12px' }}>
                          [{interval[0]}, {interval[1]}]
                        </div>
                        <div className="lc-cell-index">{i}</div>
                      </div>
                    );
                  })}
                </div>
              </div>

              {/* Events Array */}
              <div className="lc-array-group" style={{ width: "100%", overflowX: "auto" }}>
                <div className="lc-array-label" style={{ marginBottom: "12px" }}>Events (position, +/-1)</div>
                <div className="lc-array-cells" style={{ position: "relative", justifyContent: "flex-start", flexWrap: "wrap", gap: "10px" }}>
                  {stateData?.events.map((event, i) => {
                    const isRead = stateData.heap[1].reads.includes(i);
                    const isWrite = stateData.heap[1].writes.includes(i);
                    const isActive = stateData.currentEventIndex === i;
                    const isPos = event[1] > 0;
                    return (
                      <div key={i} className="lc-cell-wrapper">
                        {isActive && <div className="lc-pointer">↓</div>}
                        <div className={`lc-cell ${isRead ? 'read' : ''} ${isWrite ? 'write' : ''}`} style={{ width: 'auto', padding: '0 12px' }}>
                          ({event[0]}, <span style={{ color: isPos ? '#4caf50' : '#f44336' }}>{isPos ? '+1' : '-1'}</span>)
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

      {/* Right Panel */}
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
                <div className="lc-heap-cells" style={{ display: 'flex', flexWrap: 'wrap', gap: '4px' }}>
                  {block.values.map((v, i) => {
                    const isRead = block.reads.includes(i);
                    const isWrite = block.writes.includes(i);
                    return (
                      <div key={i} className={`lc-heap-cell ${isRead ? 'read' : ''} ${isWrite ? 'write' : ''}`} style={{ width: 'auto', padding: '4px 8px' }}>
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

export default SweepLine;