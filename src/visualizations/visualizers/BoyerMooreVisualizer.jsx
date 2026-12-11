import { useState, useMemo } from 'react';
import { VisualizerControls } from '../VisualizerControls';
import './visualizers.css';

export function BoyerMooreVisualizer() {
  const [step, setStep] = useState(0);
  const [isPlaying, setIsPlaying] = useState(false);
  const [speed, setSpeed] = useState(1);

  const T = 'ABABDABACDABABCABAB';
  const P = 'ABABCABAB';

  // Bad-character last table:
  // P = A B A B C A B A B
  // idx 0 1 2 3 4 5 6 7 8
  // last['A'] = 7, last['B'] = 8, last['C'] = 4, others = -1
  const lastTable = { A: 7, B: 8, C: 4 };

  const steps = useMemo(() => {
    return [
      {
        s: 0,
        j: 8,
        matchType: 'mismatch',
        exp: "Alignment s=0: Compare rightmost char P[8]='B' with T[8]='A'. Mismatch! T[8]='A' is the bad character.",
        state: "Mismatch at P[8]='B' vs T[8]='A'",
        badChar: 'A',
        shift: 8 - 7, // j - last['A'] = 8 - 7 = 1
        cmps: 1,
      },
      {
        s: 1,
        j: 8,
        matchType: 'mismatch',
        exp: "Shift by 1 to s=1: Compare P[8]='B' with T[9]='C'. Mismatch! Bad character 'C'. last['C']=4. Shift = 8 - 4 = 4.",
        state: "Mismatch at P[8]='B' vs T[9]='C' → shift +4",
        badChar: 'C',
        shift: 4,
        cmps: 2,
      },
      {
        s: 5,
        j: 8,
        matchType: 'mismatch',
        exp: "Shift by 4 to s=5: Compare P[8]='B' with T[13]='B' (Match!). Compare P[7]='A' with T[12]='A' (Match!). Compare P[6]='B' with T[11]='B' (Match!). Compare P[5]='A' with T[10]='A' (Match!). Compare P[4]='C' with T[9]='C' (Match!). Compare P[3]='B' with T[8]='A' (Mismatch!).",
        state: "5 matching chars, mismatch at P[3]='B' vs T[8]='A'",
        badChar: 'A',
        shift: 5, // shift to s=10
        cmps: 8,
      },
      {
        s: 10,
        j: -1,
        matchType: 'full-match',
        exp: 'Shift to s=10: Compare all 9 characters right-to-left. Every character matches! Full match found at index 10 with only 16 comparisons total (vs 29 in brute force)!',
        state: 'FULL MATCH at text index 10!',
        badChar: null,
        shift: 0,
        cmps: 16,
      },
    ];
  }, []);

  const currentStep = steps[step] || steps[0];

  return (
    <div className="viz-container">
      {/* Bad Character Lookup Table Header */}
      <div className="bm-last-table">
        <span className="mono-label">Bad Character Table (last[c]):</span>
        <div className="bm-table-row">
          <span className="bm-table-chip">A: 7</span>
          <span className="bm-table-chip">B: 8</span>
          <span className="bm-table-chip">C: 4</span>
          <span className="bm-table-chip">Other: -1</span>
        </div>
      </div>

      {/* Alignment Visual Track */}
      <div className="bm-track-area">
        {/* Text T Row */}
        <div className="bm-row-wrapper">
          <span className="bm-row-label">Text T:</span>
          <div className="bm-char-strip">
            {T.split('').map((ch, idx) => {
              const inPatternRange = idx >= currentStep.s && idx < currentStep.s + P.length;
              const pIdx = idx - currentStep.s;
              const isMismatch = inPatternRange && pIdx === currentStep.j;
              const isMatch = inPatternRange && currentStep.matchType === 'full-match';

              return (
                <div
                  key={`t-${idx}`}
                  className={`bm-char-box ${
                    isMatch ? 'bm-char-match' : isMismatch ? 'bm-char-mismatch' : inPatternRange ? 'bm-char-range' : ''
                  }`}
                >
                  <span className="bm-char">{ch}</span>
                  <span className="bm-idx">{idx}</span>
                </div>
              );
            })}
          </div>
        </div>

        {/* Pattern P Row aligned at offset s */}
        <div className="bm-row-wrapper">
          <span className="bm-row-label">Pattern P:</span>
          <div className="bm-char-strip">
            {/* Left spacers for offset s */}
            {Array.from({ length: currentStep.s }).map((_, idx) => (
              <div key={`spacer-${idx}`} className="bm-char-box bm-spacer" />
            ))}
            {/* Pattern characters */}
            {P.split('').map((ch, idx) => {
              const isMismatch = idx === currentStep.j;
              const isMatch = currentStep.matchType === 'full-match';

              return (
                <div
                  key={`p-${idx}`}
                  className={`bm-char-box bm-pattern-box ${
                    isMatch ? 'bm-char-match' : isMismatch ? 'bm-char-mismatch' : ''
                  }`}
                >
                  <span className="bm-char">{ch}</span>
                  <span className="bm-idx">{idx}</span>
                </div>
              );
            })}
          </div>
        </div>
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
        stateDetails={`Comparisons so far: ${currentStep.cmps} | ${currentStep.state}`}
      />
    </div>
  );
}
