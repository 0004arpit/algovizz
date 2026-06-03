import React from "react";

interface VisualizationCanvasProps {
  children: React.ReactNode;
  title?: string;
  description?: string;
}

const VisualizationCanvas: React.FC<VisualizationCanvasProps> = ({
  children,
  title,
  description,
}) => {
  return (
    <div className="visualization-canvas">
      {(title || description) && (
        <div className="canvas-header">
          {title && <h2 className="canvas-title">{title}</h2>}
          {description && <p className="canvas-description">{description}</p>}
        </div>
      )}
      <div className="canvas-content">{children}</div>
    </div>
  );
};

export default VisualizationCanvas;
