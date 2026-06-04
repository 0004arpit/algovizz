import React, { useRef, useState, useEffect } from 'react';
import { VisualizationPlayerResult } from '../../hooks/useVisualizationPlayer';
import { DPVisualState, DPGenerationConfig } from './DPTypes';
import { DPInputPanel } from './DPInputPanel';
import { GraphRenderer } from '../graph/GraphRenderer';
import '../../styles/string.css'; // Reuse string.css/leetcode layout styles for now

interface DPAlgorithmLayoutProps {
  algorithmId: string;
  codeSnippet: string;
  onGenerate: (config: DPGenerationConfig) => void;
  onRandomize?: () => Partial<DPGenerationConfig>;
  player: VisualizationPlayerResult<DPVisualState>;
  requiresArray?: boolean;
  requiresString1?: boolean;
  requiresString2?: boolean;
  requiresTarget?: boolean;
  requiresRows?: boolean;
  requiresCols?: boolean;
  requiresWeightsValues?: boolean;
}

export const DPAlgorithmLayout: React.FC<DPAlgorithmLayoutProps> = ({
  codeSnippet,
  onGenerate,
  onRandomize,
  player,
  requiresArray,
  requiresString1,
  requiresString2,
  requiresTarget,
  requiresRows,
  requiresCols,
  requiresWeightsValues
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
    setSpeed
  } = player;

  const stateData = state?.data;

  // --- Resizer logic ---
  const [leftWidth, setLeftWidth] = useState(30);
  const [rightWidth, setRightWidth] = useState(25);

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
          <DPInputPanel
            onGenerate={onGenerate}
            onRandomize={onRandomize}
            disabled={isPlaying || currentIndex > 0}
            requiresArray={requiresArray}
            requiresString1={requiresString1}
            requiresString2={requiresString2}
            requiresTarget={requiresTarget}
            requiresRows={requiresRows}
            requiresCols={requiresCols}
            requiresWeightsValues={requiresWeightsValues}
          />
        </div>

        <div className="lc-panel-content lc-visualization-container">
          <div className="lc-canvas" style={{ padding: '20px', position: 'relative', overflowY: 'auto' }}>
            {stateData ? (
              <div style={{ display: 'flex', flexDirection: 'column', gap: '30px' }}>
                
                {/* Custom Inputs */}
                {stateData.inputs && stateData.inputs.length > 0 && (
                  <div className="dp-inputs-display" style={{ display: 'flex', gap: '20px', flexWrap: 'wrap' }}>
                    {stateData.inputs.map((inp, idx) => (
                      <div key={idx} style={{ background: '#1e1e1e', padding: '10px 15px', borderRadius: '6px', border: '1px solid #3c3c3c' }}>
                        <div style={{ fontSize: '12px', color: '#858585', marginBottom: '4px' }}>{inp.label}</div>
                        <div style={{ fontSize: '16px', color: '#d4d4d4', fontFamily: 'monospace' }}>{inp.value}</div>
                      </div>
                    ))}
                  </div>
                )}

                {/* 1D Array Visualizer */}
                {stateData.array1d && (
                  <div className="string-viz-container">
                    <div className="string-viz-title">{stateData.array1d.name}</div>
                    <div className="string-viz-row aux-array">
                      {stateData.array1d.values.map((val, idx) => (
                        <div key={idx} className="string-viz-cell-wrapper">
                          {stateData.array1d!.labels && <div className="string-viz-label-top">{stateData.array1d!.labels[idx]}</div>}
                          <div className={`string-viz-cell aux ${idx === stateData.array1d!.activeIndex ? 'active' : ''} ${stateData.array1d!.compareIndices?.includes(idx) ? 'compare' : ''}`}>
                            {val}
                            <div className="string-viz-idx">{idx}</div>
                          </div>
                        </div>
                      ))}
                    </div>
                  </div>
                )}

                {/* 2D Grid Visualizer */}
                {stateData.grid2d && (
                  <div className="dp-grid-container" style={{ display: 'inline-block', border: '1px solid #3c3c3c', background: '#1e1e1e', borderRadius: '4px', padding: '10px' }}>
                    <div className="string-viz-title" style={{ marginBottom: '10px' }}>{stateData.grid2d.name}</div>
                    <table style={{ borderCollapse: 'collapse', color: '#d4d4d4', fontFamily: 'monospace' }}>
                      <thead>
                        <tr>
                          <th style={{ padding: '8px', borderBottom: '1px solid #3c3c3c', borderRight: '1px solid #3c3c3c' }}></th>
                          {stateData.grid2d.cols.map((col, cIdx) => (
                            <th key={cIdx} style={{ padding: '8px', borderBottom: '1px solid #3c3c3c', minWidth: '40px', textAlign: 'center' }}>
                              {col}
                            </th>
                          ))}
                        </tr>
                      </thead>
                      <tbody>
                        {stateData.grid2d.values.map((row, rIdx) => (
                          <tr key={rIdx}>
                            <th style={{ padding: '8px', borderRight: '1px solid #3c3c3c', textAlign: 'right' }}>
                              {stateData.grid2d!.rows[rIdx]}
                            </th>
                            {row.map((cell, cIdx) => {
                              const isActive = stateData.grid2d!.activeCell?.r === rIdx && stateData.grid2d!.activeCell?.c === cIdx;
                              const isCompare = stateData.grid2d!.compareCells?.some(c => c.r === rIdx && c.c === cIdx);
                              
                              let bg = 'transparent';
                              let color = '#d4d4d4';
                              if (isActive) {
                                bg = '#0e639c';
                                color = '#ffffff';
                              } else if (isCompare) {
                                bg = '#512700';
                                color = '#ffffff';
                              }

                              return (
                                <td key={cIdx} style={{ padding: '8px', border: '1px solid #333', textAlign: 'center', background: bg, color: color, transition: 'all 0.3s ease' }}>
                                  {cell}
                                </td>
                              );
                            })}
                          </tr>
                        ))}
                      </tbody>
                    </table>
                  </div>
                )}

                {/* Tree/Graph Visualizer */}
                {stateData.graphData && stateData.graphData.nodes.length > 0 && (
                   <div style={{ height: '350px', width: '100%', position: 'relative', border: '1px solid #3c3c3c', marginTop: '20px', borderRadius: '4px', overflow: 'hidden' }}>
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
