import React from "react";
import { useOutletContext } from "react-router-dom";
import { AlgorithmModuleData } from "../../types/AlgorithmModule";

const AlgorithmDryRun: React.FC = () => {
  const data = useOutletContext<AlgorithmModuleData>();
  const { dryRun } = data;

  return (
    <div className="algo-section-container">
      <h2>Dry Run</h2>
      <p style={{ color: "var(--muted)", marginBottom: "20px" }}>Let's manually trace the algorithm with a sample input.</p>

      <div className="dry-run-timeline">
        {dryRun.map((step) => (
          <div key={step.stepNumber} className="dry-run-step">
            <div className="dry-run-step-header">
              <span className="step-badge">Step {step.stepNumber}</span>
              <h3>{step.description}</h3>
            </div>
            
            <div className="dry-run-details">
              <div className="detail-row">
                <span className="detail-label">Formula:</span>
                <code className="detail-formula">{step.formula}</code>
              </div>
              <div className="detail-row">
                <span className="detail-label">Calculation:</span>
                <code className="detail-calc">{step.calculation}</code>
              </div>
              <div className="detail-row state-change">
                <span className="detail-label">State:</span>
                <code className="detail-state">{step.stateChange}</code>
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

export default AlgorithmDryRun;
