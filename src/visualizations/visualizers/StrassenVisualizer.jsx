import { useState } from 'react';
import { VisualizerControls } from '../VisualizerControls';
import './visualizers.css';

export function StrassenVisualizer() {
  const [step, setStep] = useState(0);
  const [isPlaying, setIsPlaying] = useState(false);
  const [speed, setSpeed] = useState(1);

  // Default A = [[1,2],[3,4]], B = [[5,6],[7,8]]
  const [A, setA] = useState([[1, 2], [3, 4]]);
  const [B, setB] = useState([[5, 6], [7, 8]]);

  const a11 = A[0][0], a12 = A[0][1], a21 = A[1][0], a22 = A[1][1];
  const b11 = B[0][0], b12 = B[0][1], b21 = B[1][0], b22 = B[1][1];

  const m1 = (a11 + a22) * (b11 + b22);
  const m2 = (a21 + a22) * b11;
  const m3 = a11 * (b12 - b22);
  const m4 = a22 * (b21 - b11);
  const m5 = (a11 + a12) * b22;
  const m6 = (a21 - a11) * (b11 + b12);
  const m7 = (a12 - a22) * (b21 + b22);

  const c11 = m1 + m4 - m5 + m7;
  const c12 = m3 + m5;
  const c21 = m2 + m4;
  const c22 = m1 - m2 + m3 + m6;

  const steps = [
    {
      title: 'Initial Input Matrices',
      exp: 'Input 2×2 matrices A and B ready for multiplication.',
      state: `A = [[${a11}, ${a12}], [${a21}, ${a22}]], B = [[${b11}, ${b12}], [${b21}, ${b22}]]`,
      active: 'inputs',
    },
    {
      title: 'Matrix Division into 4 Quadrants',
      exp: 'Divide A into A11, A12, A21, A22 and B into B11, B12, B21, B22.',
      state: `A11=${a11}, A12=${a12}, A21=${a21}, A22=${a22} | B11=${b11}, B12=${b12}, B21=${b21}, B22=${b22}`,
      active: 'quadrants',
    },
    {
      title: 'Compute M1 = (A11 + A22) × (B11 + B22)',
      exp: `M1 = (${a11} + ${a22}) × (${b11} + ${b22}) = ${a11 + a22} × ${b11 + b22} = ${m1}`,
      state: `M1 = ${m1}`,
      active: 'm1',
    },
    {
      title: 'Compute M2 = (A21 + A22) × B11',
      exp: `M2 = (${a21} + ${a22}) × ${b11} = ${a21 + a22} × ${b11} = ${m2}`,
      state: `M2 = ${m2}`,
      active: 'm2',
    },
    {
      title: 'Compute M3 = A11 × (B12 - B22)',
      exp: `M3 = ${a11} × (${b12} - ${b22}) = ${a11} × ${b12 - b22} = ${m3}`,
      state: `M3 = ${m3}`,
      active: 'm3',
    },
    {
      title: 'Compute M4 = A22 × (B21 - B11)',
      exp: `M4 = ${a22} × (${b21} - ${b11}) = ${a22} × ${b21 - b11} = ${m4}`,
      state: `M4 = ${m4}`,
      active: 'm4',
    },
    {
      title: 'Compute M5 = (A11 + A12) × B22',
      exp: `M5 = (${a11} + ${a12}) × ${b22} = ${a11 + a12} × ${b22} = ${m5}`,
      state: `M5 = ${m5}`,
      active: 'm5',
    },
    {
      title: 'Compute M6 = (A21 - A11) × (B11 + B12)',
      exp: `M6 = (${a21} - ${a11}) × (${b11} + ${b12}) = ${a21 - a11} × ${b11 + b12} = ${m6}`,
      state: `M6 = ${m6}`,
      active: 'm6',
    },
    {
      title: 'Compute M7 = (A12 - A22) × (B21 + B22)',
      exp: `M7 = (${a12} - ${a22}) × (${b21} + ${b22}) = ${a12 - a22} × ${b21 + b22} = ${m7}`,
      state: `M7 = ${m7}`,
      active: 'm7',
    },
    {
      title: 'Recombine M1..M7 into Quadrants C11, C12, C21, C22',
      exp: `C11=M1+M4-M5+M7=${c11}, C12=M3+M5=${c12}, C21=M2+M4=${c21}, C22=M1-M2+M3+M6=${c22}`,
      state: `C11=${c11}, C12=${c12}, C21=${c21}, C22=${c22}`,
      active: 'recombine',
    },
    {
      title: 'Final Product Matrix C',
      exp: `Result matrix C = [[${c11}, ${c12}], [${c21}, ${c22}]]. Matches conventional multiplication!`,
      state: `C = [[${c11}, ${c12}], [${c21}, ${c22}]]`,
      active: 'final',
    },
  ];

  const currentStep = steps[step];

  const handleCellChange = (mat, r, c, val) => {
    const num = Math.min(99, Math.max(-99, parseInt(val, 10) || 0));
    if (mat === 'A') {
      const next = A.map((row, ri) => row.map((v, ci) => (ri === r && ci === c ? num : v)));
      setA(next);
    } else {
      const next = B.map((row, ri) => row.map((v, ci) => (ri === r && ci === c ? num : v)));
      setB(next);
    }
  };

  return (
    <div className="viz-container">
      <div className="strassen-layout">
        {/* Input Matrices Display */}
        <div className="strassen-matrices-panel">
          <div className="strassen-mat-box">
            <span className="mono-label">Matrix A</span>
            <div className="mat-grid">
              {A.map((row, r) =>
                row.map((val, c) => (
                  <input
                    key={`A-${r}-${c}`}
                    type="number"
                    className={`mat-cell ${currentStep.active === 'quadrants' ? `mat-highlight-a${r + 1}${c + 1}` : ''}`}
                    value={val}
                    onChange={(e) => handleCellChange('A', r, c, e.target.value)}
                  />
                ))
              )}
            </div>
          </div>

          <span className="mat-op">×</span>

          <div className="strassen-mat-box">
            <span className="mono-label">Matrix B</span>
            <div className="mat-grid">
              {B.map((row, r) =>
                row.map((val, c) => (
                  <input
                    key={`B-${r}-${c}`}
                    type="number"
                    className={`mat-cell ${currentStep.active === 'quadrants' ? `mat-highlight-b${r + 1}${c + 1}` : ''}`}
                    value={val}
                    onChange={(e) => handleCellChange('B', r, c, e.target.value)}
                  />
                ))
              )}
            </div>
          </div>

          <span className="mat-op">=</span>

          <div className="strassen-mat-box strassen-mat-result">
            <span className="mono-label">Matrix C (Result)</span>
            <div className="mat-grid">
              <div className={`mat-cell-static ${currentStep.active === 'final' || currentStep.active === 'recombine' ? 'cell-active' : ''}`}>
                {c11}
              </div>
              <div className={`mat-cell-static ${currentStep.active === 'final' || currentStep.active === 'recombine' ? 'cell-active' : ''}`}>
                {c12}
              </div>
              <div className={`mat-cell-static ${currentStep.active === 'final' || currentStep.active === 'recombine' ? 'cell-active' : ''}`}>
                {c21}
              </div>
              <div className={`mat-cell-static ${currentStep.active === 'final' || currentStep.active === 'recombine' ? 'cell-active' : ''}`}>
                {c22}
              </div>
            </div>
          </div>
        </div>

        {/* 7 Products Breakdown Grid */}
        <div className="strassen-m-grid">
          {[
            { id: 'm1', label: 'M1', val: m1, formula: '(A11+A22)(B11+B22)' },
            { id: 'm2', label: 'M2', val: m2, formula: '(A21+A22)B11' },
            { id: 'm3', label: 'M3', val: m3, formula: 'A11(B12-B22)' },
            { id: 'm4', label: 'M4', val: m4, formula: 'A22(B21-B11)' },
            { id: 'm5', label: 'M5', val: m5, formula: '(A11+A12)B22' },
            { id: 'm6', label: 'M6', val: m6, formula: '(A21-A11)(B11+B12)' },
            { id: 'm7', label: 'M7', val: m7, formula: '(A12-A22)(B21+B22)' },
          ].map((item) => (
            <div
              key={item.id}
              className={`strassen-m-card ${currentStep.active === item.id ? 'm-card-active' : ''}`}
            >
              <div className="m-card-head">
                <span className="m-card-name">{item.label}</span>
                <span className="m-card-val">{item.val}</span>
              </div>
              <span className="m-card-formula">{item.formula}</span>
            </div>
          ))}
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
        stateDetails={currentStep.state}
      />
    </div>
  );
}
