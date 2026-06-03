import React, { useRef, useState, useEffect } from 'react';
import { VisualizationPlayerResult } from '../../hooks/useVisualizationPlayer';
import { StringVisualState } from './StringTypes';
import { StringInputPanel, StringGenerationConfig } from './StringInputPanel';
import { GraphRenderer } from '../graph/GraphRenderer'; // For Trie/Huffman trees
import '../../styles/graph.css';
import '../../styles/string.css'; // We'll need a CSS file for strings

interface StringAlgorithmLayoutProps {
  algorithmId: string;
  codeSnippet: string;
  onGenerate: (config: StringGenerationConfig) => void;
  player: VisualizationPlayerResult<StringVisualState>;
  requiresPattern?: boolean;
}

export const StringAlgorithmLayout: React.FC<StringAlgorithmLayoutProps> = ({
  codeSnippet,
  onGenerate,
  player,
  requiresPattern = true
}) => {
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
    reset
  } = player;

  const stateData = state?.data;

  // --- Resizer logic ---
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

  // --- Auto-scroll code and timeline ---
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

  // Helper to render string cells
  const renderString = (chars: import('./StringTypes').StringCharacter[], title: string, renderPointers: boolean = false) => {
    if (!chars) return null;
    return (
      <div className="string-viz-container">
        <div className="string-viz-title">{title}</div>
        <div className="string-viz-row">
          {chars.map((charObj, idx) => (
            <div key={idx} className="string-viz-cell-wrapper">
               {renderPointers && stateData?.pointers?.filter(p => p.target === title.toLowerCase() && p.index === idx).map((p, pIdx) => (
                  <div key={pIdx} className="string-pointer">
                    ↓ <br/> {p.name}
                  </div>
               ))}
               <div className={`string-viz-cell ${charObj.state}`}>
                 {charObj.char}
                 <div className="string-viz-idx">{idx}</div>
               </div>
            </div>
          ))}
        </div>
      </div>
    );
  };

  return (
    <>
      <div className="lc-panel" style={{ width: `${leftWidth}%`, flexShrink: 0 }}>
        <div className="lc-explanation-panel" style={{ minHeight: '180px', borderTop: 'none', borderBottom: '1px solid #3c3c3c' }}>
          <div className="lc-explanation-title">Current Step: {state?.title || '\u00A0'}</div>
          <div className="lc-explanation-text">
            <div style={{ color: '#9cdcfe', marginBottom: '4px' }}>Expression:</div>
            <div style={{ paddingLeft: '8px', minHeight: '20px' }}>{stateData?.expression || '\u00A0'}</div>
            <div style={{ color: '#9cdcfe', marginTop: '12px', marginBottom: '4px' }}>Calculation:</div>
            <div style={{ color: '#b5cea8', paddingLeft: '8px', minHeight: '20px' }}>{stateData?.calculation || '\u00A0'}</div>
          </div>
        </div>

        <div className="lc-panel-header">Source Code</div>
        <div className="lc-panel-content lc-code-editor" ref={codePanelRef}>
          {codeSnippet.split('\n').map((line, idx) => (
            <div key={idx} className={`lc-code-line ${stateData?.currentLine === idx + 1 ? 'active' : ''}`}>
              <div className="lc-code-line-num">{idx + 1}</div>
              <div className="lc-code-line-content">{line}</div>
            </div>
          ))}
        </div>
      </div>

      <div className="lc-resizer" onMouseDown={startResizeLeft} />

      <div className="lc-panel" style={{ flex: 1, minWidth: 0 }}>
        <div className="lc-panel-header" style={{ justifyContent: 'space-between' }}>
          <span>Visualization</span>
          <StringInputPanel
            onGenerate={onGenerate}
            disabled={isPlaying || currentIndex > 0}
            requiresPattern={requiresPattern}
          />
        </div>

        <div className="lc-panel-content lc-visualization-container">
          <div className="lc-canvas" style={{ padding: '20px', position: 'relative', overflowY: 'auto' }}>
            {stateData ? (
              <div style={{ display: 'flex', flexDirection: 'column', gap: '30px' }}>
                {/* 1. Main Text */}
                {stateData.text && renderString(stateData.text, 'Text', true)}

                {/* 2. Pattern */}
                {stateData.pattern && renderString(stateData.pattern, 'Pattern', true)}

                {/* 3. Hash Info */}
                {stateData.hashInfo && (
                  <div className="string-hash-info">
                    <div className="hash-box">Target Hash: <span>{stateData.hashInfo.targetHash}</span></div>
                    <div className="hash-box">Current Hash: <span>{stateData.hashInfo.currentHash}</span></div>
                    <div className="hash-window">Window: [{stateData.hashInfo.windowStart} - {stateData.hashInfo.windowEnd}]</div>
                  </div>
                )}

                {/* 4. Aux Array (LPS, Z) */}
                {stateData.auxArray && (
                  <div className="string-viz-container">
                    <div className="string-viz-title">{stateData.auxArray.name}</div>
                    <div className="string-viz-row aux-array">
                      {stateData.auxArray.values.map((val, idx) => (
                        <div key={idx} className="string-viz-cell-wrapper">
                          <div className={`string-viz-cell aux ${idx === stateData.auxArray!.activeIndex ? 'active' : ''} ${idx === stateData.auxArray!.compareIndex ? 'compare' : ''}`}>
                            {val}
                            <div className="string-viz-idx">{idx}</div>
                          </div>
                        </div>
                      ))}
                    </div>
                  </div>
                )}

                {/* 5. Generic Arrays */}
                {stateData.genericArrays?.map((arr, arrIdx) => (
                   <div key={arrIdx} className="string-viz-container">
                    <div className="string-viz-title">{arr.name}</div>
                    <div className="string-viz-row aux-array">
                      {arr.values.map((val, idx) => (
                        <div key={idx} className="string-viz-cell-wrapper">
                          {arr.labels && <div className="string-viz-label-top">{arr.labels[idx]}</div>}
                          <div className={`string-viz-cell aux ${idx === arr.activeIndex ? 'active' : ''}`}>
                            {val}
                            <div className="string-viz-idx">{idx}</div>
                          </div>
                        </div>
                      ))}
                    </div>
                  </div>
                ))}

                {/* 6. Graph Data (Trie / Huffman) */}
                {stateData.graphData && stateData.graphData.nodes.length > 0 && (
                   <div style={{ height: '300px', width: '100%', position: 'relative', border: '1px solid #3c3c3c', marginTop: '20px' }}>
                     <GraphRenderer nodes={stateData.graphData.nodes} edges={stateData.graphData.edges} />
                   </div>
                )}

              </div>
            ) : (
              <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'center', height: '100%', color: '#858585' }}>
                <p>Click "Generate" to visualize</p>
              </div>
            )}
          </div>

          <div className="lc-playback-bar">
            <div className="lc-timeline-container">
              <span className="lc-step-text">Step {currentIndex + 1} / {total}</span>
              <input
                type="range"
                className="lc-slider"
                min={0}
                max={total > 0 ? total - 1 : 0}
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
            {stateData?.heap?.map((block, idx) => (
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
    </>
  );
};
