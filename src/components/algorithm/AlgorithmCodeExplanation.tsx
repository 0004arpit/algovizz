import React, { useState } from "react";
import { useOutletContext } from "react-router-dom";
import { AlgorithmModuleData } from "../../types/AlgorithmModule";

const AlgorithmCodeExplanation: React.FC = () => {
  const data = useOutletContext<AlgorithmModuleData>();
  const { codeExplanation } = data;
  const [selectedLine, setSelectedLine] = useState<number | null>(null);

  const getExplanationForLine = (lineNumber: number) => {
    return codeExplanation.lines.find(l => l.line === lineNumber);
  };

  const codeLines = codeExplanation.code.trim().split('\n');

  return (
    <div className="algo-section-container code-explanation-container">
      <h2>Code Explanation</h2>
      <p style={{ color: "var(--muted)", marginBottom: "20px" }}>Click on a line of code to see detailed explanation.</p>

      <div className="code-split-view">
        <div className="code-pane">
          <pre className="interactive-code">
            {codeLines.map((lineContent, idx) => {
              const lineNum = idx + 1;
              const hasExplanation = !!getExplanationForLine(lineNum);
              return (
                <div 
                  key={lineNum} 
                  className={`code-line-interactive ${selectedLine === lineNum ? 'selected' : ''} ${hasExplanation ? 'clickable' : ''}`}
                  onClick={() => hasExplanation && setSelectedLine(lineNum)}
                >
                  <span className="line-number">{lineNum}</span>
                  <span className="line-content">{lineContent}</span>
                </div>
              );
            })}
          </pre>
        </div>

        <div className="explanation-pane">
          {selectedLine ? (
            <div className="explanation-details">
              <h3>Line {selectedLine}</h3>
              <code className="selected-code-snippet">{codeLines[selectedLine - 1].trim()}</code>
              
              <div className="explanation-prop">
                <h4>Explanation</h4>
                <p>{getExplanationForLine(selectedLine)?.explanation}</p>
              </div>

              <div className="explanation-prop">
                <h4>Purpose</h4>
                <p>{getExplanationForLine(selectedLine)?.purpose}</p>
              </div>

              <div className="explanation-prop">
                <h4>Variables Involved</h4>
                <ul>
                  {getExplanationForLine(selectedLine)?.variables.map((v, i) => (
                    <li key={i}>{v}</li>
                  ))}
                </ul>
              </div>

              <div className="explanation-prop highlight">
                <h4>Memory Effect</h4>
                <p>{getExplanationForLine(selectedLine)?.memoryEffect}</p>
              </div>
            </div>
          ) : (
            <div className="empty-explanation">
              Select a highlighted line to view details.
            </div>
          )}
        </div>
      </div>
    </div>
  );
};

export default AlgorithmCodeExplanation;
