import React from "react";

interface ProgressBarProps {
  current: number;
  total: number;
  showPercentage?: boolean;
}

const ProgressBar: React.FC<ProgressBarProps> = ({
  current,
  total,
  showPercentage = true,
}) => {
  const percentage = total > 0 ? (current / total) * 100 : 0;

  return (
    <div className="progress-bar-wrapper">
      <div className="progress-bar-container">
        <div className="progress-bar-background">
          <div
            className="progress-bar-fill"
            style={{ width: `${percentage}%` }}
          />
        </div>
      </div>
      {showPercentage && (
        <div className="progress-info">
          <span className="progress-current">{current}</span>
          <span className="progress-separator">/</span>
          <span className="progress-total">{total}</span>
          <span className="progress-percentage">({Math.round(percentage)}%)</span>
        </div>
      )}
    </div>
  );
};

export default ProgressBar;
