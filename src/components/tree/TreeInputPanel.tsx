import React, { useState } from 'react';

export interface TreeGenerationConfig {
  treeArray: string;
}

interface TreeInputPanelProps {
  onGenerate: (config: TreeGenerationConfig) => void;
  onRandom: () => void;
  onReset: () => void;
  disabled?: boolean;
  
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

export const TreeInputPanel: React.FC<TreeInputPanelProps> = ({
  onGenerate,
  onRandom,
  onReset,
  disabled = false,
  customActions = [],
  customInputs = []
}) => {
  const [treeArray, setTreeArray] = useState("[10, 5, 15, 3, 7, null, 18]");
  const [customActionVal, setCustomActionVal] = useState("");

  const handleGenerate = () => {
    onGenerate({ treeArray });
  };

  return (
    <div className="lc-header-controls" style={{ flexWrap: 'wrap' }}>
      <div style={{ display: 'flex', gap: '8px', alignItems: 'center' }}>
        <label style={{ fontSize: '12px', color: 'var(--muted)' }}>Tree (Array):</label>
        <input 
          type="text" 
          value={treeArray} 
          onChange={(e) => setTreeArray(e.target.value)} 
          className="lc-input" 
          style={{ width: '180px' }}
          disabled={disabled}
        />
        <button className="lc-btn primary" onClick={handleGenerate} disabled={disabled}>Set Tree</button>
      </div>

      <button className="lc-btn" onClick={onRandom} disabled={disabled}>Random Tree</button>
      <button className="lc-btn" onClick={onReset} disabled={disabled}>Reset</button>

      {customInputs.length > 0 && (
        <div style={{ display: 'flex', gap: '8px', alignItems: 'center', marginLeft: 'auto', marginRight: customActions.length > 0 ? '8px' : '0' }}>
          {customInputs.map((input, idx) => (
            <div key={`input-${idx}`} style={{ display: 'flex', alignItems: 'center', gap: '4px' }}>
              <label style={{ fontSize: '12px', color: 'var(--muted)' }}>{input.label}</label>
              <input 
                type="text"
                value={input.value}
                onChange={(e) => input.onChange(e.target.value)}
                className="lc-input"
                style={{ width: '40px' }}
                disabled={disabled}
              />
            </div>
          ))}
        </div>
      )}

      {customActions.length > 0 && (
        <div style={{ display: 'flex', gap: '8px', alignItems: 'center', marginLeft: customInputs.length > 0 ? '0' : 'auto' }}>
          {customActions.some(a => a.requiresInput) && (
            <input 
              type="number" 
              value={customActionVal}
              onChange={(e) => setCustomActionVal(e.target.value)}
              className="lc-input"
              placeholder="Value"
              style={{ width: '60px' }}
              disabled={disabled}
            />
          )}
          {customActions.map((action, idx) => (
            <button 
              key={`action-${idx}`}
              className="lc-btn secondary" 
              onClick={() => action.onClick(customActionVal)} 
              disabled={disabled}
            >
              {action.label}
            </button>
          ))}
        </div>
      )}
    </div>
  );
};
