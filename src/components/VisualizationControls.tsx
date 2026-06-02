type VisualizationControlsProps = {
  isPlaying: boolean;
  onPlay: () => void;
  onPause: () => void;
  onNext: () => void;
  onPrevious: () => void;
  onReset: () => void;
  speed: number;
  onSpeedChange: (value: number) => void;
};

const VisualizationControls = ({
  isPlaying,
  onPlay,
  onPause,
  onNext,
  onPrevious,
  onReset,
  speed,
  onSpeedChange,
}: VisualizationControlsProps) => (
  <div className="visualization-controls">
    <div className="control-buttons">
      <button type="button" onClick={onPlay} disabled={isPlaying}>
        Play
      </button>
      <button type="button" onClick={onPause} disabled={!isPlaying}>
        Pause
      </button>
      <button type="button" onClick={onPrevious}>
        Previous
      </button>
      <button type="button" onClick={onNext}>
        Next
      </button>
      <button type="button" onClick={onReset}>
        Reset
      </button>
    </div>

    <div className="speed-control">
      <label htmlFor="speedRange">Speed</label>
      <input
        id="speedRange"
        type="range"
        min={100}
        max={2000}
        step={100}
        value={speed}
        onChange={(event) => onSpeedChange(Number(event.target.value))}
      />
      <span>{speed} ms</span>
    </div>
  </div>
);

export default VisualizationControls;
