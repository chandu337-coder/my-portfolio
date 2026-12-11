import { useState, useMemo } from 'react';
import { VisualizerControls } from '../VisualizerControls';
import './visualizers.css';

export function TspVisualizer() {
  const [step, setStep] = useState(0);
  const [isPlaying, setIsPlaying] = useState(false);
  const [speed, setSpeed] = useState(1);

  // 4-city TSP matrix: A(0), B(1), C(2), D(3)
  // Distance matrix:
  //    A   B   C   D
  // A  0  10  15  20
  // B 10   0  35  25
  // C 15  35   0  30
  // D 20  25  30   0

  const steps = useMemo(() => {
    return [
      {
        currentNode: 'Root (0)',
        tour: [0],
        incumbentBest: 80, // Nearest-neighbour heuristic seed: A->B->D->C->A = 10+25+30+15 = 80
        lb: 70,
        nodesVisited: 1,
        exp: 'Initialize TSP Branch & Bound. Seed incumbent best tour using Nearest Neighbor heuristic: A→B→D→C→A (cost = 80). Root node lower bound LB = 70.',
        treeState: { root: 'active' },
      },
      {
        currentNode: 'Node A → B',
        tour: [0, 1],
        incumbentBest: 80,
        lb: 70,
        nodesVisited: 2,
        exp: 'Branch to city B: Partial tour [A, B], path cost = 10. Lower bound LB = 10 + min_out(B) + min_out(C) + min_out(D) = 70. Since LB=70 < incumbent=80, continue exploring!',
        treeState: { root: 'done', b: 'active' },
      },
      {
        currentNode: 'Node A → B → C',
        tour: [0, 1, 2],
        incumbentBest: 80,
        lb: 95,
        nodesVisited: 3,
        exp: 'Branch to city C: Partial tour [A, B, C], path cost = 10+35 = 45. Lower bound LB = 45 + 30 (D) + 20 (return A) = 95. Since LB=95 ≥ incumbent=80, PRUNE THIS SUBTREE!',
        treeState: { root: 'done', b: 'done', bc: 'pruned' },
        pruned: true,
      },
      {
        currentNode: 'Node A → B → D',
        tour: [0, 1, 3],
        incumbentBest: 80,
        lb: 80,
        nodesVisited: 4,
        exp: 'Backtrack and branch to city D: Partial tour [A, B, D], path cost = 10+25 = 35. Lower bound LB = 35 + 30 (C) + 15 (return A) = 80. Since LB=80 ≤ incumbent=80, evaluate leaf!',
        treeState: { root: 'done', b: 'done', bc: 'pruned', bd: 'active' },
      },
      {
        currentNode: 'Leaf A → B → D → C → A',
        tour: [0, 1, 3, 2, 0],
        incumbentBest: 80,
        lb: 80,
        nodesVisited: 5,
        exp: 'Leaf reached: Tour A→B→D→C→A total cost = 80. Matches current incumbent best cost 80.',
        treeState: { root: 'done', b: 'done', bc: 'pruned', bd: 'leaf' },
      },
      {
        currentNode: 'Node A → C',
        tour: [0, 2],
        incumbentBest: 80,
        lb: 80,
        nodesVisited: 6,
        exp: 'Backtrack to root and branch to city C: Partial tour [A, C], path cost = 15. Lower bound LB = 80. LB=80 ≥ incumbent=80 → PRUNE SUBTREE!',
        treeState: { root: 'done', b: 'done', bc: 'pruned', bd: 'leaf', c: 'pruned' },
        pruned: true,
      },
      {
        currentNode: 'Node A → D',
        tour: [0, 3],
        incumbentBest: 80,
        lb: 80,
        nodesVisited: 7,
        exp: 'Backtrack to root and branch to city D: Partial tour [A, D], path cost = 20. Lower bound LB = 80. LB=80 ≥ incumbent=80 → PRUNE SUBTREE!',
        treeState: { root: 'done', b: 'done', bc: 'pruned', bd: 'leaf', c: 'pruned', d: 'pruned' },
        pruned: true,
      },
      {
        currentNode: 'Search Complete',
        tour: [0, 1, 3, 2, 0],
        incumbentBest: 80,
        lb: 80,
        nodesVisited: 10,
        exp: 'Search finished! Optimal Tour: A → B → D → C → A with minimum cost = 80. Subtrees pruned successfully via lower bounds!',
        treeState: { root: 'done', b: 'done', bc: 'pruned', bd: 'leaf', c: 'pruned', d: 'pruned' },
        finished: true,
      },
    ];
  }, []);

  const currentStep = steps[step] || steps[0];

  const cityNames = ['A', 'B', 'C', 'D'];

  return (
    <div className="viz-container">
      {/* Metrics Row */}
      <div className="tsp-metrics-bar">
        <div className="tsp-metric">
          <span className="mono-label">Incumbent Best Cost</span>
          <span className="tsp-metric-val val-gold">{currentStep.incumbentBest}</span>
        </div>
        <div className="tsp-metric">
          <span className="mono-label">Current Node LB</span>
          <span className={`tsp-metric-val ${currentStep.pruned ? 'val-pruned' : 'val-normal'}`}>
            {currentStep.lb}
          </span>
        </div>
        <div className="tsp-metric">
          <span className="mono-label">Nodes Visited</span>
          <span className="tsp-metric-val">{currentStep.nodesVisited} / 10</span>
        </div>
        <div className="tsp-metric">
          <span className="mono-label">Active Path</span>
          <span className="tsp-metric-val val-gold">
            {currentStep.tour.map((c) => cityNames[c]).join(' → ')}
          </span>
        </div>
      </div>

      {/* State-Space Tree Visualization */}
      <div className="tsp-tree-container">
        {/* Level 0: Root */}
        <div className="tsp-tree-level">
          <div
            className={`tsp-tree-node ${
              currentStep.treeState.root === 'active' ? 'node-active-gold' : 'node-done'
            }`}
          >
            Root [A] (LB: 70)
          </div>
        </div>

        <div className="tree-connector-lines">│</div>

        {/* Level 1 Branches */}
        <div className="tsp-tree-level level-branches">
          {/* Branch B */}
          <div className="tsp-branch-group">
            <div
              className={`tsp-tree-node ${
                currentStep.treeState.b === 'active'
                  ? 'node-active-gold'
                  : currentStep.treeState.b === 'done'
                  ? 'node-done'
                  : ''
              }`}
            >
              [A, B] (LB: 70)
            </div>

            {/* Sub-branches under B */}
            <div className="tsp-subbranches">
              <div
                className={`tsp-tree-node ${
                  currentStep.treeState.bc === 'pruned' ? 'node-pruned' : ''
                }`}
              >
                [A, B, C] (LB: 95) ✂
              </div>
              <div
                className={`tsp-tree-node ${
                  currentStep.treeState.bd === 'leaf'
                    ? 'node-leaf-gold'
                    : currentStep.treeState.bd === 'active'
                    ? 'node-active-gold'
                    : ''
                }`}
              >
                [A, B, D, C, A] (80) ★
              </div>
            </div>
          </div>

          {/* Branch C */}
          <div className="tsp-branch-group">
            <div
              className={`tsp-tree-node ${
                currentStep.treeState.c === 'pruned' ? 'node-pruned' : ''
              }`}
            >
              [A, C] (LB: 80) ✂
            </div>
          </div>

          {/* Branch D */}
          <div className="tsp-branch-group">
            <div
              className={`tsp-tree-node ${
                currentStep.treeState.d === 'pruned' ? 'node-pruned' : ''
              }`}
            >
              [A, D] (LB: 80) ✂
            </div>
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
        stateDetails={`Optimal Tour: A → B → D → C → A (Cost: 80)`}
      />
    </div>
  );
}
