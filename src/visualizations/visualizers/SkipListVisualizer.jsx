import { useState, useMemo } from 'react';
import { VisualizerControls } from '../VisualizerControls';
import './visualizers.css';

export function SkipListVisualizer() {
  const [op, setOp] = useState('search-hit'); // 'search-hit' | 'search-miss' | 'insert' | 'erase'
  const [step, setStep] = useState(0);
  const [isPlaying, setIsPlaying] = useState(false);
  const [speed, setSpeed] = useState(1);

  // Standard skip list configuration
  // Keys: 10, 20, 25, 30, 35, 40
  // Levels:
  // L3: head -> 20 -> 30
  // L2: head -> 20 -> 25 -> 30
  // L1: head -> 10 -> 20 -> 25 -> 30 -> 35
  // L0: head -> 10 -> 20 -> 25 -> 30 -> 35 -> 40

  const steps = useMemo(() => {
    if (op === 'search-hit') {
      // Search for key 25
      return [
        {
          activePos: { level: 3, key: 'head' },
          exp: 'Start search for key 25 at top level (L3), head sentinel.',
          state: 'L3: at head',
        },
        {
          activePos: { level: 3, key: 20 },
          exp: 'L3: next node is 20 (20 < 25) → advance right to node 20.',
          state: 'L3: advanced to 20',
        },
        {
          activePos: { level: 3, key: 20 },
          exp: 'L3: next node from 20 is 30 (30 > 25) → cannot advance. Drop down to L2 at node 20.',
          state: 'Drop L3 → L2 at 20',
        },
        {
          activePos: { level: 2, key: 25 },
          exp: 'L2: next node from 20 is 25 (25 == target) → Found target key 25 at Level 2!',
          state: 'Target 25 FOUND at L2',
          found: true,
        },
      ];
    } else if (op === 'search-miss') {
      // Search for key 99 (not in list)
      return [
        {
          activePos: { level: 3, key: 'head' },
          exp: 'Start search for key 99 at top level (L3), head sentinel.',
          state: 'L3: at head',
        },
        {
          activePos: { level: 3, key: 20 },
          exp: 'L3: advance to 20 (20 < 99).',
          state: 'L3: at 20',
        },
        {
          activePos: { level: 3, key: 30 },
          exp: 'L3: advance to 30 (30 < 99). Next is NULL → drop to L2 at 30.',
          state: 'L3: at 30 → drop to L2',
        },
        {
          activePos: { level: 2, key: 30 },
          exp: 'L2: at 30, next is NULL → drop to L1 at 30.',
          state: 'L2: at 30 → drop to L1',
        },
        {
          activePos: { level: 1, key: 35 },
          exp: 'L1: advance to 35 (35 < 99). Next is NULL → drop to L0 at 35.',
          state: 'L1: at 35 → drop to L0',
        },
        {
          activePos: { level: 0, key: 40 },
          exp: 'L0: advance to 40 (40 < 99). Next is NULL at base level.',
          state: 'L0: at 40 (end of list)',
        },
        {
          activePos: { level: 0, key: 40 },
          exp: 'Base level reached and next key is NULL (or > 99). Key 99 is MISSING from the skip list.',
          state: 'Key 99 NOT FOUND',
          missing: true,
        },
      ];
    } else if (op === 'insert') {
      // Insert key 15
      return [
        {
          activePos: { level: 3, key: 'head' },
          exp: 'Search for insertion predecessors for key 15 starting at top L3.',
          state: 'L3: find predecessors',
        },
        {
          activePos: { level: 1, key: 10 },
          exp: 'Predecessors located: L3: head, L2: head, L1: 10, L0: 10.',
          state: 'Predecessors recorded: [head, head, 10, 10]',
        },
        {
          activePos: { level: 0, key: 15 },
          exp: 'Coin flips generate random height for 15: flip 1 (heads), flip 2 (tails) → Height = 2 levels (L0, L1).',
          state: 'New node 15: Height = 2',
          inserting: true,
        },
        {
          activePos: { level: 1, key: 15 },
          exp: 'Splice pointers: connect predecessor 10 to 15 at L0 and L1, then 15 to 20. Insertion complete in O(log n)!',
          state: 'Node 15 successfully linked into L0 and L1',
          inserted: true,
        },
      ];
    } else {
      // Erase key 25
      return [
        {
          activePos: { level: 2, key: 25 },
          exp: 'Locate node 25 and its predecessors at levels L2, L1, L0 (node 20 at each level).',
          state: 'Located victim 25 with predecessors [20, 20, 20]',
        },
        {
          activePos: { level: 2, key: 25 },
          exp: 'Bypass pointers: re-link node 20 next pointers directly to node 30 across L2, L1, and L0.',
          state: 'Bypassing node 25 pointers',
          erasing: true,
        },
        {
          activePos: { level: 0, key: 20 },
          exp: 'Deallocate memory for node 25. Check and shrink top levels if vacant. Deletion complete!',
          state: 'Node 25 removed and deallocated',
          erased: true,
        },
      ];
    }
  }, [op]);

  const currentStep = steps[step] || steps[0];

  const handleOpChange = (newOp) => {
    setOp(newOp);
    setStep(0);
    setIsPlaying(false);
  };

  // Base list of keys to display
  const allKeys = [10, 20, 25, 30, 35, 40];

  return (
    <div className="viz-container">
      {/* Operation Selector */}
      <div className="comb-mode-bar">
        <span className="mono-label">Operation:</span>
        <div className="comb-mode-buttons">
          <button
            type="button"
            className={`comb-mode-btn ${op === 'search-hit' ? 'mode-active' : ''}`}
            onClick={() => handleOpChange('search-hit')}
          >
            Search(25) [Hit]
          </button>
          <button
            type="button"
            className={`comb-mode-btn ${op === 'search-miss' ? 'mode-active' : ''}`}
            onClick={() => handleOpChange('search-miss')}
          >
            Search(99) [Miss]
          </button>
          <button
            type="button"
            className={`comb-mode-btn ${op === 'insert' ? 'mode-active' : ''}`}
            onClick={() => handleOpChange('insert')}
          >
            Insert(15)
          </button>
          <button
            type="button"
            className={`comb-mode-btn ${op === 'erase' ? 'mode-active' : ''}`}
            onClick={() => handleOpChange('erase')}
          >
            Erase(25)
          </button>
        </div>
      </div>

      {/* Skip List Visual Lanes */}
      <div className="skiplist-visual-container">
        {[3, 2, 1, 0].map((lvl) => {
          // Keys present at this level
          let levelKeys = [];
          if (lvl === 3) levelKeys = [20, 30];
          else if (lvl === 2) {
            levelKeys = op === 'erase' && currentStep.erased ? [20, 30] : [20, 25, 30];
          } else if (lvl === 1) {
            levelKeys =
              op === 'erase' && currentStep.erased
                ? [10, 20, 30, 35]
                : op === 'insert' && currentStep.inserted
                ? [10, 15, 20, 25, 30, 35]
                : [10, 20, 25, 30, 35];
          } else {
            levelKeys =
              op === 'erase' && currentStep.erased
                ? [10, 20, 30, 35, 40]
                : op === 'insert' && currentStep.inserted
                ? [10, 15, 20, 25, 30, 35, 40]
                : allKeys;
          }

          const isCurrentLevel = currentStep.activePos && currentStep.activePos.level === lvl;

          return (
            <div key={`lvl-${lvl}`} className={`skiplist-lane ${isCurrentLevel ? 'lane-active' : ''}`}>
              <div className="lane-header">
                <span className="lane-badge">L{lvl}</span>
              </div>
              <div className="lane-track">
                {/* Head sentinel */}
                <div
                  className={`skiplist-node head-node ${
                    isCurrentLevel && currentStep.activePos.key === 'head' ? 'node-highlight' : ''
                  }`}
                >
                  head
                </div>
                <div className="lane-arrow">→</div>

                {/* Nodes on this level */}
                {levelKeys.map((k, idx) => {
                  const isNodeActive = isCurrentLevel && currentStep.activePos.key === k;
                  const isErasedNode = op === 'erase' && currentStep.erasing && k === 25;
                  const isInsertedNode = op === 'insert' && k === 15;

                  return (
                    <div key={`n-${lvl}-${k}`} className="skiplist-node-wrapper">
                      <div
                        className={`skiplist-node ${isNodeActive ? 'node-highlight' : ''} ${
                          isErasedNode ? 'node-erasing' : ''
                        } ${isInsertedNode ? 'node-inserted' : ''}`}
                      >
                        {k}
                      </div>
                      {idx < levelKeys.length - 1 && <div className="lane-arrow">→</div>}
                    </div>
                  );
                })}
              </div>
            </div>
          );
        })}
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
