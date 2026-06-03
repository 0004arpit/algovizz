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

interface MergeSortState {
  array: (number | null)[];
  temp: (number | null)[];
  left: number | null;
  right: number | null;
  mid: number | null;
  i: number | null;
  j: number | null;
  k: number | null;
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
  <span key={1}><span className="syntax-keyword">void</span> <span className="syntax-function">merge</span>(<span className="syntax-type">vector</span>&lt;<span className="syntax-type">int</span>&gt;&amp; arr, <span className="syntax-type">int</span> left, <span className="syntax-type">int</span> mid, <span className="syntax-type">int</span> right)</span>,
  <span key={2}>{"{"}</span>,
  <span key={3}>    <span className="syntax-type">vector</span>&lt;<span className="syntax-type">int</span>&gt; temp;</span>,
  <span key={4}>    <span className="syntax-type">int</span> i <span className="syntax-operator">=</span> left;</span>,
  <span key={5}>    <span className="syntax-type">int</span> j <span className="syntax-operator">=</span> mid <span className="syntax-operator">+</span> <span className="syntax-number">1</span>;</span>,
  <span key={6}></span>,
  <span key={7}>    <span className="syntax-keyword">while</span>(i <span className="syntax-operator">&lt;=</span> mid <span className="syntax-operator">&amp;&amp;</span> j <span className="syntax-operator">&lt;=</span> right)</span>,
  <span key={8}>    {"{"}</span>,
  <span key={9}>        <span className="syntax-keyword">if</span>(arr[i] <span className="syntax-operator">&lt;=</span> arr[j])</span>,
  <span key={10}>            temp.push_back(arr[i<span className="syntax-operator">++</span>]);</span>,
  <span key={11}>        <span className="syntax-keyword">else</span></span>,
  <span key={12}>            temp.push_back(arr[j<span className="syntax-operator">++</span>]);</span>,
  <span key={13}>    {"}"}</span>,
  <span key={14}></span>,
  <span key={15}>    <span className="syntax-keyword">while</span>(i <span className="syntax-operator">&lt;=</span> mid)</span>,
  <span key={16}>        temp.push_back(arr[i<span className="syntax-operator">++</span>]);</span>,
  <span key={17}></span>,
  <span key={18}>    <span className="syntax-keyword">while</span>(j <span className="syntax-operator">&lt;=</span> right)</span>,
  <span key={19}>        temp.push_back(arr[j<span className="syntax-operator">++</span>]);</span>,
  <span key={20}></span>,
  <span key={21}>    <span className="syntax-keyword">for</span>(<span className="syntax-type">int</span> k <span className="syntax-operator">=</span> <span className="syntax-number">0</span>; k <span className="syntax-operator">&lt;</span> temp.size(); k<span className="syntax-operator">++</span>)</span>,
  <span key={22}>        arr[left <span className="syntax-operator">+</span> k] <span className="syntax-operator">=</span> temp[k];</span>,
  <span key={23}>{"}"}</span>,
  <span key={24}></span>,
  <span key={25}><span className="syntax-keyword">void</span> <span className="syntax-function">mergeSort</span>(<span className="syntax-type">vector</span>&lt;<span className="syntax-type">int</span>&gt;&amp; arr, <span className="syntax-type">int</span> left, <span className="syntax-type">int</span> right)</span>,
  <span key={26}>{"{"}</span>,
  <span key={27}>    <span className="syntax-keyword">if</span>(left <span className="syntax-operator">&gt;=</span> right)</span>,
  <span key={28}>        <span className="syntax-keyword">return</span>;</span>,
  <span key={29}></span>,
  <span key={30}>    <span className="syntax-type">int</span> mid <span className="syntax-operator">=</span> left <span className="syntax-operator">+</span> (right <span className="syntax-operator">-</span> left) <span className="syntax-operator">/</span> <span className="syntax-number">2</span>;</span>,
  <span key={31}></span>,
  <span key={32}>    mergeSort(arr, left, mid);</span>,
  <span key={33}>    mergeSort(arr, mid <span className="syntax-operator">+</span> <span className="syntax-number">1</span>, right);</span>,
  <span key={34}></span>,
  <span key={35}>    merge(arr, left, mid, right);</span>,
  <span key={36}>{"}"}</span>
];

const buildStack = (
  left: number | null,
  right: number | null,
  mid: number | null,
  i: number | null,
  j: number | null,
  k: number | null
): DebugMemoryEntry[] => [
  { label: "left", value: left !== null ? String(left) : "-" },
  { label: "right", value: right !== null ? String(right) : "-" },
  { label: "mid", value: mid !== null ? String(mid) : "-" },
  { label: "i", value: i !== null ? String(i) : "-" },
  { label: "j", value: j !== null ? String(j) : "-" },
  { label: "k", value: k !== null ? String(k) : "-" },
];

const buildHeap = (
  array: (number | null)[],
  temp: (number | null)[],
  readsArr: number[],
  writesArr: number[],
  readsTemp: number[],
  writesTemp: number[]
): HeapBlock[] => {
  const blocks: HeapBlock[] = [
    {
      name: "arr",
      address: "0x1000",
      values: array,
      reads: readsArr,
      writes: writesArr,
    }
  ];
  if (temp.length > 0) {
    blocks.push({
      name: "temp",
      address: "0x1A00",
      values: temp,
      reads: readsTemp,
      writes: writesTemp,
    });
  }
  return blocks;
};

const generateMergeSortStates = (input: string): AlgorithmState<MergeSortState>[] => {
  const originalArr = input.trim().split(/\s+/).map(Number).filter(n => !isNaN(n));
  if (originalArr.length === 0) return [];
  
  const timeline: string[] = ["Initialization"];
  const states: AlgorithmState<MergeSortState>[] = [];
  
  let currentArr = [...originalArr];

  states.push({
    step: 0, title: timeline[0], description: "",
    data: {
      array: [...currentArr], temp: [], left: null, right: null, mid: null, i: null, j: null, k: null,
      currentLine: 25, expression: null, calculation: null,
      stack: buildStack(null, null, null, null, null, null),
      heap: buildHeap(currentArr, [], [], [], [], []),
      timeline: [...timeline], currentTimelineIndex: 0
    }
  });

  const runMergeSort = (l: number, r: number) => {
    const callTIndex = timeline.length;
    timeline.push(`mergeSort(arr, ${l}, ${r})`);

    states.push({
      step: states.length, title: timeline[callTIndex], description: "",
      data: {
        array: [...currentArr], temp: [], left: l, right: r, mid: null, i: null, j: null, k: null,
        currentLine: 25, expression: `mergeSort(arr, ${l}, ${r})`, calculation: null,
        stack: buildStack(l, r, null, null, null, null),
        heap: buildHeap(currentArr, [], [], [], [], []),
        timeline: [...timeline], currentTimelineIndex: callTIndex
      }
    });

    states.push({
      step: states.length, title: timeline[callTIndex], description: "",
      data: {
        array: [...currentArr], temp: [], left: l, right: r, mid: null, i: null, j: null, k: null,
        currentLine: 27, expression: `left >= right`, calculation: `${l} >= ${r} is ${l >= r}`,
        stack: buildStack(l, r, null, null, null, null),
        heap: buildHeap(currentArr, [], [], [], [], []),
        timeline: [...timeline], currentTimelineIndex: callTIndex
      }
    });

    if (l >= r) {
      states.push({
        step: states.length, title: timeline[callTIndex], description: "",
        data: {
          array: [...currentArr], temp: [], left: l, right: r, mid: null, i: null, j: null, k: null,
          currentLine: 28, expression: `return`, calculation: null,
          stack: buildStack(l, r, null, null, null, null),
          heap: buildHeap(currentArr, [], [], [], [], []),
          timeline: [...timeline], currentTimelineIndex: callTIndex
        }
      });
      return;
    }

    const m = l + Math.floor((r - l) / 2);
    
    states.push({
      step: states.length, title: timeline[callTIndex], description: "",
      data: {
        array: [...currentArr], temp: [], left: l, right: r, mid: m, i: null, j: null, k: null,
        currentLine: 30, expression: `mid = left + (right - left) / 2`, calculation: `mid = ${l} + (${r} - ${l}) / 2 = ${m}`,
        stack: buildStack(l, r, m, null, null, null),
        heap: buildHeap(currentArr, [], [], [], [], []),
        timeline: [...timeline], currentTimelineIndex: callTIndex
      }
    });

    states.push({
      step: states.length, title: timeline[callTIndex], description: "",
      data: {
        array: [...currentArr], temp: [], left: l, right: r, mid: m, i: null, j: null, k: null,
        currentLine: 32, expression: `mergeSort(arr, left, mid)`, calculation: `mergeSort(arr, ${l}, ${m})`,
        stack: buildStack(l, r, m, null, null, null),
        heap: buildHeap(currentArr, [], [], [], [], []),
        timeline: [...timeline], currentTimelineIndex: callTIndex
      }
    });
    runMergeSort(l, m);

    states.push({
      step: states.length, title: timeline[callTIndex], description: "",
      data: {
        array: [...currentArr], temp: [], left: l, right: r, mid: m, i: null, j: null, k: null,
        currentLine: 33, expression: `mergeSort(arr, mid + 1, right)`, calculation: `mergeSort(arr, ${m + 1}, ${r})`,
        stack: buildStack(l, r, m, null, null, null),
        heap: buildHeap(currentArr, [], [], [], [], []),
        timeline: [...timeline], currentTimelineIndex: callTIndex
      }
    });
    runMergeSort(m + 1, r);

    // Merge process
    const mergeTIndex = timeline.length;
    timeline.push(`merge(arr, ${l}, ${m}, ${r})`);

    states.push({
      step: states.length, title: timeline[mergeTIndex], description: "",
      data: {
        array: [...currentArr], temp: [], left: l, right: r, mid: m, i: null, j: null, k: null,
        currentLine: 35, expression: `merge(arr, left, mid, right)`, calculation: null,
        stack: buildStack(l, r, m, null, null, null),
        heap: buildHeap(currentArr, [], [], [], [], []),
        timeline: [...timeline], currentTimelineIndex: mergeTIndex
      }
    });

    let tempArr: number[] = [];

    states.push({
      step: states.length, title: timeline[mergeTIndex], description: "",
      data: {
        array: [...currentArr], temp: [...tempArr], left: l, right: r, mid: m, i: null, j: null, k: null,
        currentLine: 3, expression: `vector<int> temp;`, calculation: null,
        stack: buildStack(l, r, m, null, null, null),
        heap: buildHeap(currentArr, tempArr, [], [], [], []),
        timeline: [...timeline], currentTimelineIndex: mergeTIndex
      }
    });

    let i = l;
    let j = m + 1;

    states.push({
      step: states.length, title: timeline[mergeTIndex], description: "",
      data: {
        array: [...currentArr], temp: [...tempArr], left: l, right: r, mid: m, i, j: null, k: null,
        currentLine: 4, expression: `int i = left`, calculation: `i = ${i}`,
        stack: buildStack(l, r, m, i, null, null),
        heap: buildHeap(currentArr, tempArr, [], [], [], []),
        timeline: [...timeline], currentTimelineIndex: mergeTIndex
      }
    });

    states.push({
      step: states.length, title: timeline[mergeTIndex], description: "",
      data: {
        array: [...currentArr], temp: [...tempArr], left: l, right: r, mid: m, i, j, k: null,
        currentLine: 5, expression: `int j = mid + 1`, calculation: `j = ${j}`,
        stack: buildStack(l, r, m, i, j, null),
        heap: buildHeap(currentArr, tempArr, [], [], [], []),
        timeline: [...timeline], currentTimelineIndex: mergeTIndex
      }
    });

    while (i <= m && j <= r) {
      states.push({
        step: states.length, title: timeline[mergeTIndex], description: "",
        data: {
          array: [...currentArr], temp: [...tempArr], left: l, right: r, mid: m, i, j, k: null,
          currentLine: 7, expression: `i <= mid && j <= right`, calculation: `${i} <= ${m} && ${j} <= ${r} is true`,
          stack: buildStack(l, r, m, i, j, null),
          heap: buildHeap(currentArr, tempArr, [], [], [], []),
          timeline: [...timeline], currentTimelineIndex: mergeTIndex
        }
      });

      const condition = currentArr[i] <= currentArr[j];
      
      states.push({
        step: states.length, title: timeline[mergeTIndex], description: "",
        data: {
          array: [...currentArr], temp: [...tempArr], left: l, right: r, mid: m, i, j, k: null,
          currentLine: 9, expression: `arr[i] <= arr[j]`, calculation: `${currentArr[i]} <= ${currentArr[j]} is ${condition}`,
          stack: buildStack(l, r, m, i, j, null),
          heap: buildHeap(currentArr, tempArr, [i, j], [], [], []),
          timeline: [...timeline], currentTimelineIndex: mergeTIndex
        }
      });

      if (condition) {
        tempArr.push(currentArr[i]);
        states.push({
          step: states.length, title: timeline[mergeTIndex], description: "",
          data: {
            array: [...currentArr], temp: [...tempArr], left: l, right: r, mid: m, i, j, k: null,
            currentLine: 10, expression: `temp.push_back(arr[i++])`, calculation: `push ${currentArr[i]}`,
            stack: buildStack(l, r, m, i, j, null),
            heap: buildHeap(currentArr, tempArr, [i], [], [], [tempArr.length - 1]),
            timeline: [...timeline], currentTimelineIndex: mergeTIndex
          }
        });
        i++;
      } else {
        tempArr.push(currentArr[j]);
        states.push({
          step: states.length, title: timeline[mergeTIndex], description: "",
          data: {
            array: [...currentArr], temp: [...tempArr], left: l, right: r, mid: m, i, j, k: null,
            currentLine: 12, expression: `temp.push_back(arr[j++])`, calculation: `push ${currentArr[j]}`,
            stack: buildStack(l, r, m, i, j, null),
            heap: buildHeap(currentArr, tempArr, [j], [], [], [tempArr.length - 1]),
            timeline: [...timeline], currentTimelineIndex: mergeTIndex
          }
        });
        j++;
      }
    }

    states.push({
      step: states.length, title: timeline[mergeTIndex], description: "",
      data: {
        array: [...currentArr], temp: [...tempArr], left: l, right: r, mid: m, i, j, k: null,
        currentLine: 7, expression: `i <= mid && j <= right`, calculation: `false`,
        stack: buildStack(l, r, m, i, j, null),
        heap: buildHeap(currentArr, tempArr, [], [], [], []),
        timeline: [...timeline], currentTimelineIndex: mergeTIndex
      }
    });

    while (i <= m) {
      states.push({
        step: states.length, title: timeline[mergeTIndex], description: "",
        data: {
          array: [...currentArr], temp: [...tempArr], left: l, right: r, mid: m, i, j, k: null,
          currentLine: 15, expression: `i <= mid`, calculation: `${i} <= ${m} is true`,
          stack: buildStack(l, r, m, i, j, null),
          heap: buildHeap(currentArr, tempArr, [], [], [], []),
          timeline: [...timeline], currentTimelineIndex: mergeTIndex
        }
      });
      tempArr.push(currentArr[i]);
      states.push({
        step: states.length, title: timeline[mergeTIndex], description: "",
        data: {
          array: [...currentArr], temp: [...tempArr], left: l, right: r, mid: m, i, j, k: null,
          currentLine: 16, expression: `temp.push_back(arr[i++])`, calculation: `push ${currentArr[i]}`,
          stack: buildStack(l, r, m, i, j, null),
          heap: buildHeap(currentArr, tempArr, [i], [], [], [tempArr.length - 1]),
          timeline: [...timeline], currentTimelineIndex: mergeTIndex
        }
      });
      i++;
    }

    while (j <= r) {
      states.push({
        step: states.length, title: timeline[mergeTIndex], description: "",
        data: {
          array: [...currentArr], temp: [...tempArr], left: l, right: r, mid: m, i, j, k: null,
          currentLine: 18, expression: `j <= right`, calculation: `${j} <= ${r} is true`,
          stack: buildStack(l, r, m, i, j, null),
          heap: buildHeap(currentArr, tempArr, [], [], [], []),
          timeline: [...timeline], currentTimelineIndex: mergeTIndex
        }
      });
      tempArr.push(currentArr[j]);
      states.push({
        step: states.length, title: timeline[mergeTIndex], description: "",
        data: {
          array: [...currentArr], temp: [...tempArr], left: l, right: r, mid: m, i, j, k: null,
          currentLine: 19, expression: `temp.push_back(arr[j++])`, calculation: `push ${currentArr[j]}`,
          stack: buildStack(l, r, m, i, j, null),
          heap: buildHeap(currentArr, tempArr, [j], [], [], [tempArr.length - 1]),
          timeline: [...timeline], currentTimelineIndex: mergeTIndex
        }
      });
      j++;
    }

    for (let k = 0; k < tempArr.length; k++) {
      states.push({
        step: states.length, title: timeline[mergeTIndex], description: "",
        data: {
          array: [...currentArr], temp: [...tempArr], left: l, right: r, mid: m, i, j, k,
          currentLine: 21, expression: `k < temp.size()`, calculation: `${k} < ${tempArr.length} is true`,
          stack: buildStack(l, r, m, i, j, k),
          heap: buildHeap(currentArr, tempArr, [], [], [], []),
          timeline: [...timeline], currentTimelineIndex: mergeTIndex
        }
      });

      currentArr = [...currentArr];
      currentArr[l + k] = tempArr[k];
      
      states.push({
        step: states.length, title: timeline[mergeTIndex], description: "",
        data: {
          array: [...currentArr], temp: [...tempArr], left: l, right: r, mid: m, i, j, k,
          currentLine: 22, expression: `arr[left + k] = temp[k]`, calculation: `arr[${l + k}] becomes ${tempArr[k]}`,
          stack: buildStack(l, r, m, i, j, k),
          heap: buildHeap(currentArr, tempArr, [], [l + k], [k], []),
          timeline: [...timeline], currentTimelineIndex: mergeTIndex
        }
      });
    }

    // After merge loop finishes
    states.push({
      step: states.length, title: timeline[mergeTIndex], description: "",
      data: {
        array: [...currentArr], temp: [...tempArr], left: l, right: r, mid: m, i, j, k: tempArr.length,
        currentLine: 21, expression: `k < temp.size()`, calculation: `false`,
        stack: buildStack(l, r, m, i, j, tempArr.length),
        heap: buildHeap(currentArr, tempArr, [], [], [], []),
        timeline: [...timeline], currentTimelineIndex: mergeTIndex
      }
    });

  };

  runMergeSort(0, originalArr.length - 1);

  const endTIndex = timeline.length;
  timeline.push("Done");
  
  states.push({
    step: states.length, title: timeline[endTIndex], description: "",
    data: {
      array: [...currentArr], temp: [], left: null, right: null, mid: null, i: null, j: null, k: null,
      currentLine: 36, expression: null, calculation: null,
      stack: buildStack(null, null, null, null, null, null),
      heap: buildHeap(currentArr, [], [], [], [], []),
      timeline: [...timeline], currentTimelineIndex: endTIndex
    }
  });

  return states;
};

const MergeSort = () => {
  const [inputRaw, setInputRaw] = useState("38 27 43 3 9 82 10");
  const [states, setStates] = useState<AlgorithmState<MergeSortState>[]>(() =>
    generateMergeSortStates("38 27 43 3 9 82 10")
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

  const stateData = state.data as MergeSortState | undefined;

  const handleGenerate = () => {
    const newStates = generateMergeSortStates(inputRaw);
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
    const newStates = generateMergeSortStates(newInput);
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

  const renderMainArray = () => {
    if (!stateData) return null;
    const arr = stateData.array;
    const { left, right, mid, i: iPtr, j: jPtr, heap } = stateData;
    const reads = heap[0]?.reads || [];
    const writes = heap[0]?.writes || [];

    const elements = [];
    let idx = 0;

    while (idx < arr.length) {
      if (left !== null && right !== null && idx === left) {
        const groupCells = [];
        for (let k = left; k <= right; k++) {
          const isRead = reads.includes(k);
          const isWrite = writes.includes(k);
          const isI = iPtr === k;
          const isJ = jPtr === k;
          const isLeftHalf = mid !== null && k <= mid;
          const isRightHalf = mid !== null && k > mid;
          let bgClass = isLeftHalf ? "processed" : (isRightHalf ? "active" : "");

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

        let label = "ACTIVE SUBARRAY";
        if (stateData.currentLine === 32) label = "LEFT HALF";
        else if (stateData.currentLine === 33) label = "RIGHT HALF";
        else if (stateData.currentLine === 35 || stateData.currentLine < 24) label = "MERGING";

        elements.push(
          <div key={`group-${left}-${right}`} className="lc-merge-group">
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
          <div key={idx} className="lc-cell-wrapper" style={{ opacity: left !== null ? 0.4 : 1 }}>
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

        <div className="lc-panel-header">MergeSort.cpp</div>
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
              placeholder="38 27 43 3 9 82 10"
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

              {/* Temporary Array */}
              {stateData?.temp && stateData.temp.length > 0 && (
                <div className="lc-array-group">
                  <div className="lc-array-label" style={{ marginBottom: "12px", color: "#dcdcaa" }}>Temporary Array (temp)</div>
                  <div className="lc-array-cells" style={{ position: "relative" }}>
                    {stateData.temp.map((val, idx) => {
                      const tempBlock = stateData.heap.find(h => h.name === 'temp');
                      const isRead = tempBlock?.reads.includes(idx) || false;
                      const isWrite = tempBlock?.writes.includes(idx) || false;
                      
                      return (
                        <div key={idx} className="lc-cell-wrapper">
                          <div className={`lc-cell ${isRead ? 'read' : ''} ${isWrite ? 'write' : ''}`} style={{ borderColor: "#dcdcaa" }}>
                            {val}
                          </div>
                          <div className="lc-cell-index">{idx}</div>
                        </div>
                      );
                    })}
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

export default MergeSort;
