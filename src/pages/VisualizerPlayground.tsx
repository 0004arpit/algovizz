import StateExplanation from "../components/StateExplanation";
import VisualizationControls from "../components/VisualizationControls";
import { useVisualizationPlayer } from "../hooks/useVisualizationPlayer";
import type { AlgorithmState } from "../types/AlgorithmState";

const sampleStates: AlgorithmState<number[]>[] = [
  {
    label: "Initial state",
    description: "Start with a simple array to visualize step progression.",
    payload: [4, 1, 3, 5, 2],
  },
  {
    label: "Step 1",
    description: "Compare the first two values and move to the next pair.",
    payload: [4, 1, 3, 5, 2],
  },
  {
    label: "Step 2",
    description: "Swap the first pair to improve order in the array.",
    payload: [1, 4, 3, 5, 2],
  },
  {
    label: "Step 3",
    description: "Continue scanning the array while preserving previous progress.",
    payload: [1, 3, 4, 5, 2],
  },
  {
    label: "Step 4",
    description: "Finalize the array with a completed sorted view.",
    payload: [1, 3, 4, 5, 2],
  },
];

const VisualizerPlayground = () => {
  const {
    currentIndex,
    total,
    state,
    isPlaying,
    speed,
    play,
    pause,
    next,
    previous,
    reset,
    setSpeed,
  } = useVisualizationPlayer(sampleStates, 700);

  return (
    <section>
      <h1>Visualizer Playground</h1>
      <p>Use the playback controls to move through algorithm states.</p>

      <VisualizationControls
        isPlaying={isPlaying}
        onPlay={play}
        onPause={pause}
        onNext={next}
        onPrevious={previous}
        onReset={reset}
        speed={speed}
        onSpeedChange={setSpeed}
      />

      <StateExplanation state={state} position={currentIndex + 1} total={total} />

      <div className="visualizer-playground">
        <div className="visualizer-array">
          {state.payload?.map((value, index) => (
            <div key={index} className="array-cell">
              {value}
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default VisualizerPlayground;
