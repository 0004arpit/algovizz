import React from "react";

interface StepExplanationProps {
  stepNumber: number;
  title: string;
  explanation: string;
  details?: { label: string; value: string | number }[];
  highlight?: string;
}

const StepExplanation: React.FC<StepExplanationProps> = ({
  stepNumber,
  title,
  explanation,
  details,
  highlight,
}) => {
  return (
    <div className="step-explanation">
      <div className="step-header">
        <div className="step-badge">Step {stepNumber}</div>
        <h3 className="step-title">{title}</h3>
      </div>
      <p className="step-text">{explanation}</p>
      {highlight && <div className="step-highlight">{highlight}</div>}
      {details && details.length > 0 && (
        <div className="step-details">
          {details.map((detail, idx) => (
            <div key={idx} className="detail-item">
              <span className="detail-label">{detail.label}</span>
              <span className="detail-value">{detail.value}</span>
            </div>
          ))}
        </div>
      )}
    </div>
  );
};

export default StepExplanation;
