import React from "react";
import { useOutletContext } from "react-router-dom";
import { AlgorithmModuleData } from "../../types/AlgorithmModule";

const AlgorithmTheory: React.FC = () => {
  const data = useOutletContext<AlgorithmModuleData>();
  const { theory } = data;

  return (
    <div className="algo-section-container">
      <h2>Theory behind {data.title}</h2>
      
      <div className="algo-card">
        <h3>Concept</h3>
        <p>{theory.concept}</p>
      </div>

      <div className="algo-card formula-card">
        <h3>Mathematical Foundation</h3>
        <pre className="math-formula">{theory.mathematicalExplanation}</pre>
      </div>

      <div className="algo-card">
        <h3>Cumulative Sums Explained</h3>
        <p>{theory.cumulativeSums}</p>
        
        <div className="visual-diagram-container">
          <h4>Visual Diagram</h4>
          <pre className="ascii-diagram">{theory.visualDiagramData}</pre>
        </div>
      </div>

      <div className="algo-card highlight-card">
        <h3>Range Queries</h3>
        <p style={{ whiteSpace: "pre-wrap" }}>{theory.rangeQueryExplanation}</p>
      </div>
    </div>
  );
};

export default AlgorithmTheory;
