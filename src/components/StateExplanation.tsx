import type { AlgorithmState } from "../types/AlgorithmState";

type StateExplanationProps = {
  state: AlgorithmState | null;
  position: number;
  total: number;
};

const StateExplanation = ({ state, position, total }: StateExplanationProps) => (
  <div className="state-explanation">
    <div className="state-header">
      <strong>Step {position}</strong>
      <span>{total} total</span>
    </div>
    {state ? (
      <>
        <h2>{state.label}</h2>
        <p>{state.description}</p>
      </>
    ) : (
      <p>No state available.</p>
    )}
  </div>
);

export default StateExplanation;
