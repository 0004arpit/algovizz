import StateExplanation from "../components/StateExplanation";
import VisualizationControls from "../components/VisualizationControls";
import { useVisualizationPlayer } from "../hooks/useVisualizationPlayer";
import type { AlgorithmState } from "../types/AlgorithmState";

const sampleStates: AlgorithmState<Record<string, unknown>>[] = [
  {
    step: 1,
    title: "Initialization",
    description: "Starting algorithm execution.",
    data: { array: [5, 2, 8, 1, 9], cursor: 0 },
    notes: "Algorithm initialized with sample data.",
  },
  {
    step: 2,
    title: "Process Element",
    description: "Processing current element at index 0.",
    data: { array: [5, 2, 8, 1, 9], cursor: 1 },
    notes: "Comparing first element with the rest.",
  },
  {
    step: 3,
    title: "Update State",
    description: "Updating algorithm state after processing.",
    data: { array: [2, 5, 8, 1, 9], cursor: 2 },
    notes: "State updated, moving to next position.",
  },
  {
    step: 4,
    title: "Finished",
    description: "Algorithm execution completed.",
    data: { array: [1, 2, 5, 8, 9], cursor: 5 },
    notes: "Algorithm successfully finished all operations.",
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
    jumpToStep,
    setSpeed,
  } = useVisualizationPlayer(sampleStates, 800);

  return (
    <section className="visualizer-page">
      <h1>Visualizer Playground</h1>
      <p>
        Use the playback controls below to step through the algorithm states. Click Play to
        automatically advance through each step.
      </p>

      <VisualizationControls
        isPlaying={isPlaying}
        currentStep={currentIndex}
        totalSteps={total}
        onPlay={play}
        onPause={pause}
        onNext={next}
        onPrevious={previous}
        onReset={reset}
        onJumpToStep={jumpToStep}
        speed={speed}
        onSpeedChange={setSpeed}
      />

      <StateExplanation state={state} />

      <div className="visualizer-display">
        <div className="data-panel">
          <h3>Current State Data</h3>
          <div className="data-container">
            {state.data && typeof state.data === "object" && (
              <dl className="data-list">
                {Object.entries(state.data).map(([key, value]) => (
                  <div key={key} className="data-item">
                    <dt>{key}:</dt>
                    <dd>
                      {Array.isArray(value) ? (
                        <div className="data-array">
                          {value.map((item, index) => (
                            <span key={index} className="array-item">
                              {String(item)}
                            </span>
                          ))}
                        </div>
                      ) : (
                        <span className="data-value">{String(value)}</span>
                      )}
                    </dd>
                  </div>
                ))}
              </dl>
            )}
          </div>
        </div>
      </div>
    </section>
  );
};

export default VisualizerPlayground;
