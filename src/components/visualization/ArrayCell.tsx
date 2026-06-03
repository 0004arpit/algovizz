import React from "react";

interface ArrayCellProps {
  value: number | string | null;
  index: number;
  status: "future" | "active" | "processed";
  showLabel?: boolean;
  label?: string;
}

const ArrayCell: React.FC<ArrayCellProps> = ({
  value,
  index,
  status,
  showLabel = false,
  label,
}) => {
  const displayValue = value === null || value === "" ? "_" : value;

  return (
    <div className={`array-cell array-cell-${status}`} title={`Index: ${index}, Value: ${displayValue}`}>
      <div className="cell-value">{displayValue}</div>
      {showLabel && label && <div className="cell-label">{label}</div>}
      {showLabel && !label && <div className="cell-label">Index {index}</div>}
    </div>
  );
};

export default ArrayCell;
