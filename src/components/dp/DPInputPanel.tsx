import React, { useState } from 'react';
import { DPGenerationConfig } from './DPTypes';

interface DPInputPanelProps {
  onGenerate: (config: DPGenerationConfig) => void;
  onRandomize?: () => Partial<DPGenerationConfig>;
  disabled?: boolean;
  requiresArray?: boolean;
  requiresString1?: boolean;
  requiresString2?: boolean;
  requiresTarget?: boolean;
  requiresRows?: boolean;
  requiresCols?: boolean;
  requiresWeightsValues?: boolean;
}

export const DPInputPanel: React.FC<DPInputPanelProps> = ({
  onGenerate,
  onRandomize,
  disabled,
  requiresArray,
  requiresString1,
  requiresString2,
  requiresTarget,
  requiresRows,
  requiresCols,
  requiresWeightsValues
}) => {
  const [inputArray, setInputArray] = useState('2, 7, 9, 3, 1');
  const [inputString1, setInputString1] = useState('abcde');
  const [inputString2, setInputString2] = useState('ace');
  const [target, setTarget] = useState(11);
  const [rows, setRows] = useState(3);
  const [cols, setCols] = useState(4);
  const [weights, setWeights] = useState('1, 2, 3');
  const [values, setValues] = useState('60, 100, 120');

  const handleGenerate = () => {
    onGenerate({
      inputArray: requiresArray ? inputArray : undefined,
      inputString1: requiresString1 ? inputString1 : undefined,
      inputString2: requiresString2 ? inputString2 : undefined,
      target: requiresTarget ? target : undefined,
      rows: requiresRows ? rows : undefined,
      cols: requiresCols ? cols : undefined,
      weightsArray: requiresWeightsValues ? weights : undefined,
      valuesArray: requiresWeightsValues ? values : undefined,
    });
  };

  const handleRandomize = () => {
    if (onRandomize) {
      const updates = onRandomize();
      if (updates.inputArray !== undefined) setInputArray(updates.inputArray);
      if (updates.inputString1 !== undefined) setInputString1(updates.inputString1);
      if (updates.inputString2 !== undefined) setInputString2(updates.inputString2);
      if (updates.target !== undefined) setTarget(updates.target);
      if (updates.rows !== undefined) setRows(updates.rows);
      if (updates.cols !== undefined) setCols(updates.cols);
      if (updates.weightsArray !== undefined) setWeights(updates.weightsArray);
      if (updates.valuesArray !== undefined) setValues(updates.valuesArray);
      
      onGenerate({
        inputArray: updates.inputArray !== undefined ? updates.inputArray : (requiresArray ? inputArray : undefined),
        inputString1: updates.inputString1 !== undefined ? updates.inputString1 : (requiresString1 ? inputString1 : undefined),
        inputString2: updates.inputString2 !== undefined ? updates.inputString2 : (requiresString2 ? inputString2 : undefined),
        target: updates.target !== undefined ? updates.target : (requiresTarget ? target : undefined),
        rows: updates.rows !== undefined ? updates.rows : (requiresRows ? rows : undefined),
        cols: updates.cols !== undefined ? updates.cols : (requiresCols ? cols : undefined),
        weightsArray: updates.weightsArray !== undefined ? updates.weightsArray : (requiresWeightsValues ? weights : undefined),
        valuesArray: updates.valuesArray !== undefined ? updates.valuesArray : (requiresWeightsValues ? values : undefined),
      });
    }
  };

  return (
    <div className="dp-input-panel" style={{ display: 'flex', gap: '10px', alignItems: 'center', flexWrap: 'wrap' }}>
      {requiresArray && (
        <div style={{ display: 'flex', alignItems: 'center', gap: '5px' }}>
          <label style={{ fontSize: '12px', color: 'var(--muted)' }}>Array:</label>
          <input
            type="text"
            value={inputArray}
            onChange={(e) => setInputArray(e.target.value)}
            disabled={disabled}
            style={{ padding: '4px 8px', background: 'var(--paper)', border: '1px solid var(--line)', color: '#fff', borderRadius: '4px', width: '150px' }}
          />
        </div>
      )}
      
      {requiresString1 && (
        <div style={{ display: 'flex', alignItems: 'center', gap: '5px' }}>
          <label style={{ fontSize: '12px', color: 'var(--muted)' }}>String 1:</label>
          <input
            type="text"
            value={inputString1}
            onChange={(e) => setInputString1(e.target.value)}
            disabled={disabled}
            style={{ padding: '4px 8px', background: 'var(--paper)', border: '1px solid var(--line)', color: '#fff', borderRadius: '4px', width: '100px' }}
          />
        </div>
      )}

      {requiresString2 && (
        <div style={{ display: 'flex', alignItems: 'center', gap: '5px' }}>
          <label style={{ fontSize: '12px', color: 'var(--muted)' }}>String 2:</label>
          <input
            type="text"
            value={inputString2}
            onChange={(e) => setInputString2(e.target.value)}
            disabled={disabled}
            style={{ padding: '4px 8px', background: 'var(--paper)', border: '1px solid var(--line)', color: '#fff', borderRadius: '4px', width: '100px' }}
          />
        </div>
      )}

      {requiresTarget && (
        <div style={{ display: 'flex', alignItems: 'center', gap: '5px' }}>
          <label style={{ fontSize: '12px', color: 'var(--muted)' }}>Target/Capacity:</label>
          <input
            type="number"
            value={target}
            onChange={(e) => setTarget(Number(e.target.value))}
            disabled={disabled}
            style={{ padding: '4px 8px', background: 'var(--paper)', border: '1px solid var(--line)', color: '#fff', borderRadius: '4px', width: '60px' }}
          />
        </div>
      )}

      {requiresRows && (
        <div style={{ display: 'flex', alignItems: 'center', gap: '5px' }}>
          <label style={{ fontSize: '12px', color: 'var(--muted)' }}>Rows (m):</label>
          <input
            type="number"
            value={rows}
            onChange={(e) => setRows(Number(e.target.value))}
            disabled={disabled}
            style={{ padding: '4px 8px', background: 'var(--paper)', border: '1px solid var(--line)', color: '#fff', borderRadius: '4px', width: '60px' }}
          />
        </div>
      )}

      {requiresCols && (
        <div style={{ display: 'flex', alignItems: 'center', gap: '5px' }}>
          <label style={{ fontSize: '12px', color: 'var(--muted)' }}>Cols (n):</label>
          <input
            type="number"
            value={cols}
            onChange={(e) => setCols(Number(e.target.value))}
            disabled={disabled}
            style={{ padding: '4px 8px', background: 'var(--paper)', border: '1px solid var(--line)', color: '#fff', borderRadius: '4px', width: '60px' }}
          />
        </div>
      )}

      {requiresWeightsValues && (
        <>
          <div style={{ display: 'flex', alignItems: 'center', gap: '5px' }}>
            <label style={{ fontSize: '12px', color: 'var(--muted)' }}>Weights:</label>
            <input
              type="text"
              value={weights}
              onChange={(e) => setWeights(e.target.value)}
              disabled={disabled}
              style={{ padding: '4px 8px', background: 'var(--paper)', border: '1px solid var(--line)', color: '#fff', borderRadius: '4px', width: '100px' }}
            />
          </div>
          <div style={{ display: 'flex', alignItems: 'center', gap: '5px' }}>
            <label style={{ fontSize: '12px', color: 'var(--muted)' }}>Values:</label>
            <input
              type="text"
              value={values}
              onChange={(e) => setValues(e.target.value)}
              disabled={disabled}
              style={{ padding: '4px 8px', background: 'var(--paper)', border: '1px solid var(--line)', color: '#fff', borderRadius: '4px', width: '100px' }}
            />
          </div>
        </>
      )}

      <button
        onClick={handleGenerate}
        disabled={disabled}
        className="lc-btn primary"
        style={{ padding: '4px 12px' }}
      >
        Generate
      </button>

      {onRandomize && (
        <button
          onClick={handleRandomize}
          disabled={disabled}
          className="lc-btn"
          style={{ padding: '4px 12px' }}
        >
          Randomize Cities
        </button>
      )}
    </div>
  );
};
