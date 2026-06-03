import React, { useState } from 'react';

export interface StringGenerationConfig {
  text: string;
  pattern?: string;
  isCustom: boolean;
}

interface StringInputPanelProps {
  onGenerate: (config: StringGenerationConfig) => void;
  disabled: boolean;
  requiresPattern?: boolean;
}

export const StringInputPanel: React.FC<StringInputPanelProps> = ({ 
  onGenerate, 
  disabled, 
  requiresPattern = true 
}) => {
  const [text, setText] = useState('ababcabcabababd');
  const [pattern, setPattern] = useState('ababd');

  const handleGenerate = () => {
    onGenerate({
      text,
      pattern: requiresPattern ? pattern : undefined,
      isCustom: true
    });
  };

  return (
    <div className="lc-graph-controls" style={{ display: 'flex', gap: '8px', alignItems: 'center' }}>
      <input
        type="text"
        className="lc-input"
        placeholder="Text"
        value={text}
        onChange={(e) => setText(e.target.value)}
        disabled={disabled}
        style={{ width: '120px' }}
      />
      {requiresPattern && (
        <input
          type="text"
          className="lc-input"
          placeholder="Pattern"
          value={pattern}
          onChange={(e) => setPattern(e.target.value)}
          disabled={disabled}
          style={{ width: '80px' }}
        />
      )}
      <button 
        className="lc-btn primary"
        onClick={handleGenerate}
        disabled={disabled || text.length === 0 || (requiresPattern && pattern.length === 0)}
      >
        Generate
      </button>
    </div>
  );
};
