import React, { useRef, useState, useEffect } from 'react';
import { VisualizationPlayerResult } from '../../hooks/useVisualizationPlayer';
import { TreeVisualState } from './TreeTypes';
import { GraphRenderer } from '../graph/GraphRenderer';
import { TreeInputPanel, TreeGenerationConfig } from './TreeInputPanel';
import '../../styles/graph.css'; // Reuse graph CSS for nodes and edges

interface TreeAlgorithmLayoutProps {
  algorithmId: string;
  codeSnippet: string;
  onGenerateTree: (config: TreeGenerationConfig) => void;
  onRandomTree?: () => void;
  onResetTree?: () => void;
  player: VisualizationPlayerResult<TreeVisualState>;

  // Custom action buttons (e.g. for BST)
  customActions?: {
    label: string;
    onClick: (val: string) => void;
    requiresInput?: boolean;
  }[];

  // Custom static inputs (e.g. for LCA p and q)
  customInputs?: {
    label: string;
    value: string;
    onChange: (val: string) => void;
  }[];
}

export const TreeAlgorithmLayout: React.FC<TreeAlgorithmLayoutProps> = ({
  codeSnippet,
  onGenerateTree,
  onRandomTree,
  onResetTree,
  player,
  customActions,
  customInputs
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

  // --- Resizer logic (percentage-based, matching GraphAlgorithmLayout) ---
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

  // This component renders the CONTENTS of .leetcode-layout.
  // The parent page (TreeDFS.tsx / TreeBFS.tsx) provides the <div className="leetcode-layout"> wrapper.
  return (
    <>
      {/* Left Panel - Code & Explanation */}
      <div className="lc-panel" style={{ width: `${leftWidth}%`, flexShrink: 0 }}>
        {/* Fixed Explanation Panel */}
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

      {/* Center Panel - Visualization */}
      <div className="lc-panel" style={{ flex: 1, minWidth: 0 }}>
        <div className="lc-panel-header">
          <span>Visualization</span>
        </div>
        <div style={{ padding: '8px 16px', background: '#1e1e1e', borderBottom: '1px solid #3c3c3c', overflowX: 'auto' }}>
          <TreeInputPanel
            onGenerate={onGenerateTree}
            onRandom={onRandomTree || (() => {})}
            onReset={onResetTree || reset}
            disabled={isPlaying || currentIndex > 0}
            customActions={customActions}
            customInputs={customInputs}
          />
        </div>

        <div className="lc-panel-content lc-visualization-container">
          <div className="lc-canvas" style={{ padding: 0, position: 'relative' }}>
            {stateData ? (
              <>
                <GraphRenderer nodes={stateData.nodes} edges={stateData.edges} />
                {stateData.dataStructure && stateData.dataStructure.elements.length > 0 && (
                  <div className="lc-graph-data-structure">
                    <div className="lc-graph-ds-title">{stateData.dataStructure.type}</div>
                    <div className="lc-graph-ds-elements">
                      {stateData.dataStructure.type === 'Queue' && <div className="lc-graph-ds-label">Front ➡</div>}
                      {stateData.dataStructure.elements.map((el, idx) => (
                        <div key={idx} className="lc-graph-ds-element">{el}</div>
                      ))}
                      {stateData.dataStructure.type === 'Queue' && <div className="lc-graph-ds-label">⬅ Back</div>}
                      {stateData.dataStructure.type === 'Stack' && <div className="lc-graph-ds-label">⬅ Top</div>}
                    </div>
                  </div>
                )}
              </>
            ) : (
              <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'center', height: '100%', color: '#858585' }}>
                <p>Click "Set Tree" to generate a tree</p>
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
            {stateData?.heap?.map((block, idx) => (
              <div key={idx} className="lc-heap-block">
                <div className="lc-heap-header">
                  <span className="lc-heap-name">{block.name}</span>
                  <span className="lc-heap-address">{block.address}</span>
                </div>
                <div className="lc-heap-cells">
                  {block.values.map((v: string | null, i: number) => {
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
