import type { AlgorithmState } from "../types/AlgorithmState";

type StateExplanationProps = {
  state: AlgorithmState | null;
};

const StateExplanation = ({ state }: StateExplanationProps) => (
  <div className="state-explanation">
    {state ? (
      <>
        <div className="explanation-header">
          <h2>{state.title}</h2>
          <span className="step-badge">Step {state.step}</span>
        </div>
        <p className="explanation-description">{state.description}</p>
        {state.notes && <p className="explanation-notes">{state.notes}</p>}
      </>
    ) : (
      <p>No state available.</p>
    )}
  </div>
);

export default StateExplanation;
