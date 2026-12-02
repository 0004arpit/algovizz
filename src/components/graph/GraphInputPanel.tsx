import React, { useState } from 'react';

export interface GraphGenerationConfig {
  nodes: number;
  edges: number;
  isDirected: boolean;
  isWeighted: boolean;
  isConnected: boolean;
  isDAG: boolean;
}

interface GraphInputPanelProps {
  onGenerate: (config: GraphGenerationConfig) => void;
  onImport: (json: string) => void;
  onReset: () => void;
  disabled?: boolean;
}

export const GraphInputPanel: React.FC<GraphInputPanelProps> = ({
  onGenerate,
  onImport,
  onReset,
  disabled = false
}) => {
  const [nodes, setNodes] = useState(6);
  const [edges, setEdges] = useState(8);
  const [isDirected, setIsDirected] = useState(false);
  const [isWeighted, setIsWeighted] = useState(false);
  const [isConnected, setIsConnected] = useState(true);
  const [isDAG, setIsDAG] = useState(false);

  const handleGenerate = () => {
    onGenerate({ nodes, edges, isDirected, isWeighted, isConnected, isDAG });
  };

  return (
    <div className="lc-header-controls">
      <div style={{ display: 'flex', gap: '8px', alignItems: 'center' }}>
        <label style={{ fontSize: '12px', color: 'var(--muted)' }}>Nodes:</label>
        <input 
          type="number" 
          value={nodes} 
          onChange={(e) => setNodes(parseInt(e.target.value) || 0)} 
          className="lc-input" 
          style={{ width: '50px' }}
          disabled={disabled}
        />
      </div>
      <div style={{ display: 'flex', gap: '8px', alignItems: 'center' }}>
        <label style={{ fontSize: '12px', color: 'var(--muted)' }}>Edges:</label>
        <input 
          type="number" 
          value={edges} 
          onChange={(e) => setEdges(parseInt(e.target.value) || 0)} 
          className="lc-input" 
          style={{ width: '50px' }}
          disabled={disabled}
        />
      </div>

      <div style={{ display: 'flex', gap: '8px', alignItems: 'center' }}>
        <label style={{ fontSize: '12px', color: 'var(--muted)', display: 'flex', gap: '4px' }}>
          <input type="checkbox" checked={isDirected} onChange={e => setIsDirected(e.target.checked)} disabled={disabled} /> Directed
        </label>
        <label style={{ fontSize: '12px', color: 'var(--muted)', display: 'flex', gap: '4px' }}>
          <input type="checkbox" checked={isWeighted} onChange={e => setIsWeighted(e.target.checked)} disabled={disabled} /> Weighted
        </label>
      </div>

      <button className="lc-btn primary" onClick={handleGenerate} disabled={disabled}>Generate</button>
      <button className="lc-btn" onClick={onReset} disabled={disabled}>Reset</button>
    </div>
  );
};
