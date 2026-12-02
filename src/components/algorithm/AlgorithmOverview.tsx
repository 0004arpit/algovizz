import React from "react";
import { useOutletContext } from "react-router-dom";
import { AlgorithmModuleData } from "../../types/AlgorithmModule";

const AlgorithmOverview: React.FC = () => {
  const data = useOutletContext<AlgorithmModuleData>();
  const { overview } = data;

  return (
    <div className="algo-section-container">
      <h2>Overview: {data.title}</h2>
      
      <div className="algo-card">
        <h3>What is it?</h3>
        <p>{overview.whatIsIt}</p>
      </div>

      <div className="algo-card">
        <h3>Why is it useful?</h3>
        <p>{overview.whyUseful}</p>
      </div>

      <div className="algo-grid-2">
        <div className="algo-card">
          <h3>Advantages</h3>
          <ul>
            {overview.advantages.map((adv, idx) => (
              <li key={idx}>{adv}</li>
            ))}
          </ul>
        </div>
        <div className="algo-card">
          <h3>Limitations</h3>
          <ul>
            {overview.limitations.map((lim, idx) => (
              <li key={idx}>{lim}</li>
            ))}
          </ul>
        </div>
      </div>

      <div className="algo-card">
        <h3>When to use?</h3>
        <p>{overview.whenToUse}</p>
        <h4 style={{ marginTop: '16px', color: 'var(--blue)' }}>Real-World Applications</h4>
        <ul>
          {overview.realWorldApplications.map((app, idx) => (
            <li key={idx}>{app}</li>
          ))}
        </ul>
      </div>

      <div className="algo-card highlight-card">
        <h3>Example</h3>
        <div className="example-block">
          <div className="example-item">
            <span className="example-label">Input Array:</span>
            <code className="example-value">{overview.example.input}</code>
          </div>
          <div className="example-item">
            <span className="example-label">Prefix Array:</span>
            <code className="example-value">{overview.example.output}</code>
          </div>
        </div>
        <div className="example-explanation">
          <h4>How we get this:</h4>
          <pre>{overview.example.explanation}</pre>
        </div>
      </div>
    </div>
  );
};

export default AlgorithmOverview;
