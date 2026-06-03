import React from "react";

interface PointerProps {
  index: number;
  label?: string;
  color?: "blue" | "red" | "green" | "yellow";
  style?: React.CSSProperties;
}

const Pointer: React.FC<PointerProps> = ({ index, label, color = "blue", style }) => {
  const pointerStyle = {
    ...style,
    "--pointer-index": index,
  } as React.CSSProperties & { "--pointer-index": number };

  return (
    <div className={`pointer pointer-${color}`} style={pointerStyle}>
      <div className="pointer-arrow">↓</div>
      {label && <div className="pointer-label">{label}</div>}
    </div>
  );
};

export default Pointer;
