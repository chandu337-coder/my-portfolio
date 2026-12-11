import { useEffect, useRef } from 'react';
import './VisualizerControls.css';

export function VisualizerControls({
  step,
  totalSteps,
  isPlaying,
  speed,
  onPlay,
  onPause,
  onStepChange,
  onSpeedChange,
  explanation,
  stateDetails,
}) {
  const timerRef = useRef(null);

  useEffect(() => {
    if (isPlaying) {
      const interval = 1200 / speed;
      timerRef.current = setInterval(() => {
        if (step < totalSteps - 1) {
          onStepChange(step + 1);
        } else {
          onPause();
        }
      }, interval);
    } else {
      clearInterval(timerRef.current);
    }
    return () => clearInterval(timerRef.current);
  }, [isPlaying, step, totalSteps, speed, onStepChange, onPause]);

  const handlePrev = () => {
    if (isPlaying) onPause();
    if (step > 0) onStepChange(step - 1);
  };

  const handleNext = () => {
    if (isPlaying) onPause();
    if (step < totalSteps - 1) onStepChange(step + 1);
  };

  const handleReset = () => {
    if (isPlaying) onPause();
    onStepChange(0);
  };

  const handleTogglePlay = () => {
    if (isPlaying) {
      onPause();
    } else {
      if (step >= totalSteps - 1) {
        onStepChange(0);
      }
      onPlay();
    }
  };

  const speeds = [0.5, 1, 1.5, 2];

  return (
    <div className="viz-controls-wrapper">
      {/* Top Explanation & State Bar */}
      <div className="viz-status-bar">
        <div className="viz-step-counter">
          <span className="mono-label">Step {step + 1} / {totalSteps}</span>
          <div className="viz-progress-track">
            <div
              className="viz-progress-fill"
              style={{ width: `${((step + 1) / totalSteps) * 100}%` }}
            />
          </div>
        </div>
        <div className="viz-explanation">
          <span className="viz-exp-tag">ACTION</span>
          <p className="viz-exp-text">{explanation}</p>
        </div>
        {stateDetails && (
          <div className="viz-state-details">
            <span className="mono-label">State</span>
            <span className="viz-state-text">{stateDetails}</span>
          </div>
        )}
      </div>

      {/* Primary Control Buttons */}
      <div className="viz-control-bar">
        <div className="viz-btn-group">
          <button
            type="button"
            className="viz-btn viz-btn-secondary"
            onClick={handleReset}
            title="Reset to beginning"
          >
            ↺ Reset
          </button>
          <button
            type="button"
            className="viz-btn viz-btn-secondary"
            onClick={handlePrev}
            disabled={step <= 0}
            title="Previous step"
          >
            ← Prev
          </button>
          <button
            type="button"
            className={`viz-btn viz-btn-primary ${isPlaying ? 'viz-btn-active' : ''}`}
            onClick={handleTogglePlay}
            title={isPlaying ? 'Pause animation' : 'Play animation'}
          >
            {isPlaying ? '⏸ Pause' : '▶ Play'}
          </button>
          <button
            type="button"
            className="viz-btn viz-btn-secondary"
            onClick={handleNext}
            disabled={step >= totalSteps - 1}
            title="Next step"
          >
            Next →
          </button>
        </div>

        {/* Speed Selector */}
        <div className="viz-speed-selector">
          <span className="mono-label viz-speed-label">Speed</span>
          <div className="viz-speed-chips">
            {speeds.map((s) => (
              <button
                key={s}
                type="button"
                className={`viz-speed-chip ${speed === s ? 'viz-speed-active' : ''}`}
                onClick={() => onSpeedChange(s)}
              >
                {s}x
              </button>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}
