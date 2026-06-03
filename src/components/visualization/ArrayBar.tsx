import React from "react";
import ArrayCell from "./ArrayCell";

interface ArrayBarProps {
  array: (number | string | null)[];
  currentIndex?: number;
  processedIndices?: Set<number>;
  title?: string;
  showLabels?: boolean;
}

const ArrayBar: React.FC<ArrayBarProps> = ({
  array,
  currentIndex = -1,
  processedIndices = new Set(),
  title,
  showLabels = false,
}) => {
  return (
    <div className="array-bar-wrapper">
      {title && <div className="array-title">{title}</div>}
      <div className="array-bar">
        {array.map((value, idx) => {
          let status: "future" | "active" | "processed" = "future";
          if (idx === currentIndex) {
            status = "active";
          } else if (processedIndices.has(idx)) {
            status = "processed";
          }
          return (
            <ArrayCell
              key={idx}
              value={value !== null ? value : ""}
              index={idx}
              status={status}
              showLabel={showLabels}
            />
          );
        })}
      </div>
    </div>
  );
};

export default ArrayBar;
