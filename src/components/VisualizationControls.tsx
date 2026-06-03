type VisualizationControlsProps = {
  isPlaying: boolean;
  currentStep: number;
  totalSteps: number;
  onPlay: () => void;
  onPause: () => void;
  onNext: () => void;
  onPrevious: () => void;
  onReset: () => void;
  onJumpToStep: (index: number) => void;
  speed: number;
  onSpeedChange: (value: number) => void;
};

const VisualizationControls = ({
  isPlaying,
  currentStep,
  totalSteps,
  onPlay,
  onPause,
  onNext,
  onPrevious,
  onReset,
  onJumpToStep,
  speed,
  onSpeedChange,
}: VisualizationControlsProps) => (
  <div className="visualization-controls">
    <div className="step-indicator">
      <span className="step-label">Step</span>
      <span className="step-number">{currentStep + 1}</span>
      <span className="step-separator">/</span>
      <span className="step-total">{totalSteps}</span>
    </div>

    <div className="control-buttons">
      <button type="button" onClick={onPlay} disabled={isPlaying}>
        ▶ Play
      </button>
      <button type="button" onClick={onPause} disabled={!isPlaying}>
        ⏸ Pause
      </button>
      <button type="button" onClick={onPrevious} disabled={currentStep === 0}>
        ⬅ Previous
      </button>
      <button type="button" onClick={onNext} disabled={currentStep === totalSteps - 1}>
        Next ➡
      </button>
      <button type="button" onClick={onReset}>
        ⟲ Reset
      </button>
    </div>

    <div className="speed-control">
      <label htmlFor="speedRange">Speed:</label>
      <input
        id="speedRange"
        type="range"
        min={100}
        max={2000}
        step={100}
        value={speed}
        onChange={(event) => onSpeedChange(Number(event.target.value))}
      />
      <span className="speed-value">{speed}ms</span>
    </div>

    <div className="step-jumper">
      <label htmlFor="stepInput">Jump to step:</label>
      <input
        id="stepInput"
        type="number"
        min={1}
        max={totalSteps}
        value={currentStep + 1}
        onChange={(event) => {
          const value = Number(event.target.value) - 1;
          if (value >= 0 && value < totalSteps) {
            onJumpToStep(value);
          }
        }}
      />
    </div>
  </div>
);

export default VisualizationControls;
