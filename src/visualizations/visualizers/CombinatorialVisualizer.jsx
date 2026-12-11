import { useState, useMemo } from 'react';
import { VisualizerControls } from '../VisualizerControls';
import './visualizers.css';

export function CombinatorialVisualizer() {
  const [mode, setMode] = useState('perm'); // 'perm' | 'comb' | 'sub'
  const [step, setStep] = useState(0);
  const [isPlaying, setIsPlaying] = useState(false);
  const [speed, setSpeed] = useState(1);

  // Generate sequence of steps based on mode
  const steps = useMemo(() => {
    if (mode === 'perm') {
      // Permutations of {1, 2, 3}
      const initial = [1, 2, 3];
      const perms = [
        { arr: [1, 2, 3], exp: 'Initial permutation: sorted ascending order [1, 2, 3].', pivot: -1 },
        { arr: [1, 3, 2], exp: 'Swap 2 and 3: next lexicographic permutation [1, 3, 2].', pivot: 1 },
        { arr: [2, 1, 3], exp: 'Swap 1 and 2, reverse suffix: next permutation [2, 1, 3].', pivot: 0 },
        { arr: [2, 3, 1], exp: 'Swap 1 and 3: next permutation [2, 3, 1].', pivot: 1 },
        { arr: [3, 1, 2], exp: 'Swap 2 and 3, reverse suffix: next permutation [3, 1, 2].', pivot: 0 },
        { arr: [3, 2, 1], exp: 'Swap 1 and 2: final descending permutation [3, 2, 1].', pivot: 1 },
      ];
      return perms.map((p, idx) => ({
        data: p.arr,
        title: `Permutation #${idx + 1}`,
        exp: p.exp,
        state: `[ ${p.arr.join(', ')} ] (${idx + 1} of 6)`,
        highlight: p.pivot,
      }));
    } else if (mode === 'comb') {
      // Combinations C(5, 3) from {1, 2, 3, 4, 5}
      const combs = [
        { arr: [1, 2, 3], exp: 'Initial k-combination: smallest prefix {1, 2, 3}.' },
        { arr: [1, 2, 4], exp: 'Increment last element: {1, 2, 4}.' },
        { arr: [1, 2, 5], exp: 'Increment last element to max (n=5): {1, 2, 5}.' },
        { arr: [1, 3, 4], exp: 'Increment second element to 3, reset suffix: {1, 3, 4}.' },
        { arr: [1, 3, 5], exp: 'Increment last element: {1, 3, 5}.' },
        { arr: [1, 4, 5], exp: 'Increment second element to 4, reset suffix: {1, 4, 5}.' },
        { arr: [2, 3, 4], exp: 'Increment first element to 2, reset suffix: {2, 3, 4}.' },
        { arr: [2, 3, 5], exp: 'Increment last element: {2, 3, 5}.' },
        { arr: [2, 4, 5], exp: 'Increment second element to 4: {2, 4, 5}.' },
        { arr: [3, 4, 5], exp: 'Final combination: all elements at maximum positions {3, 4, 5}.' },
      ];
      return combs.map((c, idx) => ({
        data: c.arr,
        title: `Combination #${idx + 1}`,
        exp: c.exp,
        state: `{ ${c.arr.join(', ')} } (${idx + 1} of 10)`,
      }));
    } else {
      // Subsets of {1, 2, 3} via binary mask
      const subs = [];
      const base = [1, 2, 3];
      for (let mask = 0; mask < 8; mask++) {
        const binStr = mask.toString(2).padStart(3, '0');
        const elements = base.filter((_, i) => (mask & (1 << i)) !== 0);
        subs.push({
          mask,
          binStr,
          data: elements,
          title: `Mask ${binStr} (${mask})`,
          exp: `Binary mask ${binStr} (decimal ${mask}): includes {${elements.join(', ') || '∅'}}`,
          state: `{ ${elements.join(', ') || '∅'} }`,
        });
      }
      return subs;
    }
  }, [mode]);

  const currentStep = steps[step] || steps[0];

  const handleModeChange = (newMode) => {
    setMode(newMode);
    setStep(0);
    setIsPlaying(false);
  };

  return (
    <div className="viz-container">
      {/* Mode Switcher */}
      <div className="comb-mode-bar">
        <span className="mono-label">Object Type:</span>
        <div className="comb-mode-buttons">
          <button
            type="button"
            className={`comb-mode-btn ${mode === 'perm' ? 'mode-active' : ''}`}
            onClick={() => handleModeChange('perm')}
          >
            Permutations (n=3)
          </button>
          <button
            type="button"
            className={`comb-mode-btn ${mode === 'comb' ? 'mode-active' : ''}`}
            onClick={() => handleModeChange('comb')}
          >
            Combinations C(5, 3)
          </button>
          <button
            type="button"
            className={`comb-mode-btn ${mode === 'sub' ? 'mode-active' : ''}`}
            onClick={() => handleModeChange('sub')}
          >
            Subsets (2³ = 8)
          </button>
        </div>
      </div>

      {/* Main Display Area */}
      <div className="comb-display-area">
        {mode === 'perm' && (
          <div className="comb-perm-view">
            <div className="comb-current-token-row">
              {currentStep.data.map((val, idx) => (
                <div
                  key={`perm-${idx}`}
                  className={`comb-token ${currentStep.highlight === idx ? 'token-pivot' : ''}`}
                >
                  {val}
                </div>
              ))}
            </div>
            <div className="comb-history-grid">
              {steps.map((s, idx) => (
                <div
                  key={`h-${idx}`}
                  className={`comb-history-pill ${idx === step ? 'pill-active' : idx < step ? 'pill-done' : ''}`}
                >
                  #{idx + 1}: [{s.data.join(', ')}]
                </div>
              ))}
            </div>
          </div>
        )}

        {mode === 'comb' && (
          <div className="comb-comb-view">
            <div className="comb-current-token-row">
              {currentStep.data.map((val, idx) => (
                <div key={`comb-${idx}`} className="comb-token comb-token-gold">
                  {val}
                </div>
              ))}
            </div>
            <div className="comb-history-grid">
              {steps.map((s, idx) => (
                <div
                  key={`h-comb-${idx}`}
                  className={`comb-history-pill ${idx === step ? 'pill-active' : idx < step ? 'pill-done' : ''}`}
                >
                  #{idx + 1}: {'{' + s.data.join(', ') + '}'}
                </div>
              ))}
            </div>
          </div>
        )}

        {mode === 'sub' && (
          <div className="comb-sub-view">
            <div className="sub-mask-bits">
              <span className="mono-label">Binary Mask:</span>
              <div className="mask-bits-row">
                {currentStep.binStr.split('').map((bit, bitIdx) => (
                  <div
                    key={`b-${bitIdx}`}
                    className={`mask-bit ${bit === '1' ? 'bit-active' : 'bit-zero'}`}
                  >
                    <span className="bit-num">{bit}</span>
                    <span className="bit-elem">elem #{3 - bitIdx}</span>
                  </div>
                ))}
              </div>
            </div>

            <div className="comb-current-token-row">
              {currentStep.data.length === 0 ? (
                <div className="comb-token token-empty">∅ (Empty Set)</div>
              ) : (
                currentStep.data.map((val, idx) => (
                  <div key={`sub-${idx}`} className="comb-token comb-token-gold">
                    {val}
                  </div>
                ))
              )}
            </div>

            <div className="comb-history-grid">
              {steps.map((s, idx) => (
                <div
                  key={`h-sub-${idx}`}
                  className={`comb-history-pill ${idx === step ? 'pill-active' : idx < step ? 'pill-done' : ''}`}
                >
                  {s.binStr} → {'{' + (s.data.join(', ') || '∅') + '}'}
                </div>
              ))}
            </div>
          </div>
        )}
      </div>

      <VisualizerControls
        step={step}
        totalSteps={steps.length}
        isPlaying={isPlaying}
        speed={speed}
        onPlay={() => setIsPlaying(true)}
        onPause={() => setIsPlaying(false)}
        onStepChange={setStep}
        onSpeedChange={setSpeed}
        explanation={currentStep.exp}
        stateDetails={currentStep.state}
      />
    </div>
  );
}
