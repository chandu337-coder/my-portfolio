import { useState, useMemo } from 'react';
import { VisualizerControls } from '../VisualizerControls';
import './visualizers.css';

export function TopoVisualizer() {
  const [graphType, setGraphType] = useState('dag'); // 'dag' | 'cyclic'
  const [step, setStep] = useState(0);
  const [isPlaying, setIsPlaying] = useState(false);
  const [speed, setSpeed] = useState(1);

  // Node positions for SVG rendering
  const dagNodes = [
    { id: 0, label: 'A', x: 60, y: 70 },
    { id: 1, label: 'B', x: 60, y: 190 },
    { id: 2, label: 'C', x: 380, y: 130 },
    { id: 3, label: 'D', x: 180, y: 70 },
    { id: 4, label: 'E', x: 260, y: 70 },
    { id: 5, label: 'F', x: 320, y: 190 },
  ];
  // Edges: A->C, A->D, B->C, D->E, E->F, F->C
  const dagEdges = [
    { from: 0, to: 2 },
    { from: 0, to: 3 },
    { from: 1, to: 2 },
    { from: 3, to: 4 },
    { from: 4, to: 5 },
    { from: 5, to: 2 },
  ];

  // Cyclic graph: 0->1->2->3->1 (Cycle!)
  const cyclicNodes = [
    { id: 0, label: 'A', x: 100, y: 130 },
    { id: 1, label: 'B', x: 200, y: 60 },
    { id: 2, label: 'C', x: 320, y: 130 },
    { id: 3, label: 'D', x: 200, y: 200 },
  ];
  const cyclicEdges = [
    { from: 0, to: 1 },
    { from: 1, to: 2 },
    { from: 2, to: 3 },
    { from: 3, to: 1 }, // back-edge to B
  ];

  const steps = useMemo(() => {
    if (graphType === 'dag') {
      return [
        {
          colors: { 0: 'WHITE', 1: 'WHITE', 2: 'WHITE', 3: 'WHITE', 4: 'WHITE', 5: 'WHITE' },
          stack: [],
          order: [],
          exp: 'Start DFS on unvisited vertices. All vertices initially WHITE.',
          activeEdge: null,
          cycle: false,
        },
        {
          colors: { 0: 'GRAY', 1: 'WHITE', 2: 'WHITE', 3: 'WHITE', 4: 'WHITE', 5: 'WHITE' },
          stack: ['A'],
          order: [],
          exp: 'Visit vertex A (turn GRAY). Push A to call stack.',
          activeEdge: null,
          cycle: false,
        },
        {
          colors: { 0: 'GRAY', 1: 'WHITE', 2: 'WHITE', 3: 'GRAY', 4: 'WHITE', 5: 'WHITE' },
          stack: ['A', 'D'],
          order: [],
          exp: 'Traverse edge A → D. Visit vertex D (turn GRAY). Push D.',
          activeEdge: { from: 0, to: 3 },
          cycle: false,
        },
        {
          colors: { 0: 'GRAY', 1: 'WHITE', 2: 'WHITE', 3: 'GRAY', 4: 'GRAY', 5: 'WHITE' },
          stack: ['A', 'D', 'E'],
          order: [],
          exp: 'Traverse edge D → E. Visit vertex E (turn GRAY). Push E.',
          activeEdge: { from: 3, to: 4 },
          cycle: false,
        },
        {
          colors: { 0: 'GRAY', 1: 'WHITE', 2: 'WHITE', 3: 'GRAY', 4: 'GRAY', 5: 'GRAY' },
          stack: ['A', 'D', 'E', 'F'],
          order: [],
          exp: 'Traverse edge E → F. Visit vertex F (turn GRAY). Push F.',
          activeEdge: { from: 4, to: 5 },
          cycle: false,
        },
        {
          colors: { 0: 'GRAY', 1: 'WHITE', 2: 'GRAY', 3: 'GRAY', 4: 'GRAY', 5: 'GRAY' },
          stack: ['A', 'D', 'E', 'F', 'C'],
          order: [],
          exp: 'Traverse edge F → C. Visit vertex C (turn GRAY). Push C.',
          activeEdge: { from: 5, to: 2 },
          cycle: false,
        },
        {
          colors: { 0: 'GRAY', 1: 'WHITE', 2: 'BLACK', 3: 'GRAY', 4: 'GRAY', 5: 'GRAY' },
          stack: ['A', 'D', 'E', 'F'],
          order: ['C'],
          exp: 'Vertex C has no outgoing edges. Turn BLACK, pop C, prepend to ordering [C].',
          activeEdge: null,
          cycle: false,
        },
        {
          colors: { 0: 'GRAY', 1: 'WHITE', 2: 'BLACK', 3: 'GRAY', 4: 'GRAY', 5: 'BLACK' },
          stack: ['A', 'D', 'E'],
          order: ['F', 'C'],
          exp: 'Finish vertex F. Turn BLACK, pop F, prepend to ordering [F, C].',
          activeEdge: null,
          cycle: false,
        },
        {
          colors: { 0: 'GRAY', 1: 'WHITE', 2: 'BLACK', 3: 'GRAY', 4: 'BLACK', 5: 'BLACK' },
          stack: ['A', 'D'],
          order: ['E', 'F', 'C'],
          exp: 'Finish vertex E. Turn BLACK, pop E, prepend to ordering [E, F, C].',
          activeEdge: null,
          cycle: false,
        },
        {
          colors: { 0: 'GRAY', 1: 'WHITE', 2: 'BLACK', 3: 'BLACK', 4: 'BLACK', 5: 'BLACK' },
          stack: ['A'],
          order: ['D', 'E', 'F', 'C'],
          exp: 'Finish vertex D. Turn BLACK, pop D, prepend to ordering [D, E, F, C].',
          activeEdge: null,
          cycle: false,
        },
        {
          colors: { 0: 'BLACK', 1: 'WHITE', 2: 'BLACK', 3: 'BLACK', 4: 'BLACK', 5: 'BLACK' },
          stack: [],
          order: ['A', 'D', 'E', 'F', 'C'],
          exp: 'Check A → C (C is BLACK, cross edge). Finish A. Turn BLACK, pop A, prepend [A, D, E, F, C].',
          activeEdge: null,
          cycle: false,
        },
        {
          colors: { 0: 'BLACK', 1: 'GRAY', 2: 'BLACK', 3: 'BLACK', 4: 'BLACK', 5: 'BLACK' },
          stack: ['B'],
          order: ['A', 'D', 'E', 'F', 'C'],
          exp: 'Vertex B is still WHITE. Visit B (turn GRAY). Push B.',
          activeEdge: null,
          cycle: false,
        },
        {
          colors: { 0: 'BLACK', 1: 'BLACK', 2: 'BLACK', 3: 'BLACK', 4: 'BLACK', 5: 'BLACK' },
          stack: [],
          order: ['B', 'A', 'D', 'E', 'F', 'C'],
          exp: 'Check B → C (C already BLACK). Finish B. Turn BLACK, prepend B. Complete valid DAG ordering!',
          activeEdge: null,
          cycle: false,
        },
      ];
    } else {
      return [
        {
          colors: { 0: 'WHITE', 1: 'WHITE', 2: 'WHITE', 3: 'WHITE' },
          stack: [],
          order: [],
          exp: 'Start DFS on directed graph with potential cycles.',
          activeEdge: null,
          cycle: false,
        },
        {
          colors: { 0: 'GRAY', 1: 'WHITE', 2: 'WHITE', 3: 'WHITE' },
          stack: ['A'],
          order: [],
          exp: 'Visit vertex A (turn GRAY).',
          activeEdge: null,
          cycle: false,
        },
        {
          colors: { 0: 'GRAY', 1: 'GRAY', 2: 'WHITE', 3: 'WHITE' },
          stack: ['A', 'B'],
          order: [],
          exp: 'Traverse A → B. Visit B (turn GRAY).',
          activeEdge: { from: 0, to: 1 },
          cycle: false,
        },
        {
          colors: { 0: 'GRAY', 1: 'GRAY', 2: 'GRAY', 3: 'WHITE' },
          stack: ['A', 'B', 'C'],
          order: [],
          exp: 'Traverse B → C. Visit C (turn GRAY).',
          activeEdge: { from: 1, to: 2 },
          cycle: false,
        },
        {
          colors: { 0: 'GRAY', 1: 'GRAY', 2: 'GRAY', 3: 'GRAY' },
          stack: ['A', 'B', 'C', 'D'],
          order: [],
          exp: 'Traverse C → D. Visit D (turn GRAY).',
          activeEdge: { from: 2, to: 3 },
          cycle: false,
        },
        {
          colors: { 0: 'GRAY', 1: 'GRAY', 2: 'GRAY', 3: 'GRAY' },
          stack: ['A', 'B', 'C', 'D'],
          order: [],
          exp: 'Traverse D → B: Target B is already GRAY (in-stack ancestor)! BACK EDGE DETECTED → CYCLE! Topological sort impossible.',
          activeEdge: { from: 3, to: 1 },
          cycle: true,
        },
      ];
    }
  }, [graphType]);

  const currentStep = steps[step] || steps[0];
  const nodes = graphType === 'dag' ? dagNodes : cyclicNodes;
  const edges = graphType === 'dag' ? dagEdges : cyclicEdges;

  const handleGraphTypeChange = (type) => {
    setGraphType(type);
    setStep(0);
    setIsPlaying(false);
  };

  return (
    <div className="viz-container">
      {/* Graph Switcher */}
      <div className="comb-mode-bar">
        <span className="mono-label">Graph Instance:</span>
        <div className="comb-mode-buttons">
          <button
            type="button"
            className={`comb-mode-btn ${graphType === 'dag' ? 'mode-active' : ''}`}
            onClick={() => handleGraphTypeChange('dag')}
          >
            Directed Acyclic Graph (DAG)
          </button>
          <button
            type="button"
            className={`comb-mode-btn ${graphType === 'cyclic' ? 'mode-active' : ''}`}
            onClick={() => handleGraphTypeChange('cyclic')}
          >
            Cyclic Graph (Cycle Detection)
          </button>
        </div>
      </div>

      <div className="topo-visualizer-main">
        {/* SVG Graph View */}
        <div className="topo-svg-wrapper">
          <svg viewBox="0 0 450 260" className="topo-svg">
            <defs>
              <marker
                id="arrow"
                viewBox="0 0 10 10"
                refX="22"
                refY="5"
                markerWidth="6"
                markerHeight="6"
                orient="auto-start-reverse"
              >
                <path d="M 0 1 L 10 5 L 0 9 z" fill="rgba(212, 168, 0, 0.5)" />
              </marker>
              <marker
                id="arrow-active"
                viewBox="0 0 10 10"
                refX="22"
                refY="5"
                markerWidth="7"
                markerHeight="7"
                orient="auto-start-reverse"
              >
                <path d="M 0 1 L 10 5 L 0 9 z" fill="var(--accent-orange)" />
              </marker>
              <marker
                id="arrow-cycle"
                viewBox="0 0 10 10"
                refX="22"
                refY="5"
                markerWidth="8"
                markerHeight="8"
                orient="auto-start-reverse"
              >
                <path d="M 0 1 L 10 5 L 0 9 z" fill="#ff4d4f" />
              </marker>
            </defs>

            {/* Edges */}
            {edges.map((e, idx) => {
              const u = nodes.find((n) => n.id === e.from);
              const v = nodes.find((n) => n.id === e.to);
              const isActive =
                currentStep.activeEdge &&
                currentStep.activeEdge.from === e.from &&
                currentStep.activeEdge.to === e.to;
              const isCycle = isActive && currentStep.cycle;

              return (
                <line
                  key={`edge-${idx}`}
                  x1={u.x}
                  y1={u.y}
                  x2={v.x}
                  y2={v.y}
                  className={`topo-edge ${isActive ? (isCycle ? 'edge-cycle' : 'edge-active') : ''}`}
                  markerEnd={isCycle ? 'url(#arrow-cycle)' : isActive ? 'url(#arrow-active)' : 'url(#arrow)'}
                />
              );
            })}

            {/* Nodes */}
            {nodes.map((n) => {
              const color = currentStep.colors[n.id];
              return (
                <g key={`node-${n.id}`} className="topo-node-group">
                  <circle
                    cx={n.x}
                    cy={n.y}
                    r="18"
                    className={`topo-node-circle topo-color-${color.toLowerCase()}`}
                  />
                  <text x={n.x} y={n.y + 5} className="topo-node-text">
                    {n.label}
                  </text>
                </g>
              );
            })}
          </svg>
        </div>

        {/* Call Stack & Topological Order Display */}
        <div className="topo-state-sidebar">
          {/* DFS Stack */}
          <div className="topo-stack-box">
            <span className="mono-label">DFS Call Stack</span>
            <div className="topo-stack-frames">
              {currentStep.stack.length === 0 ? (
                <div className="stack-empty">Stack empty</div>
              ) : (
                [...currentStep.stack].reverse().map((f, idx) => (
                  <div key={`frame-${idx}`} className="stack-frame">
                    dfs({f})
                  </div>
                ))
              )}
            </div>
          </div>

          {/* Topological Ordering Array */}
          <div className="topo-order-box">
            <span className="mono-label">Topological Order</span>
            {currentStep.cycle ? (
              <div className="topo-cycle-banner">NO ORDERING (CYCLE FOUND)</div>
            ) : (
              <div className="topo-order-list">
                {currentStep.order.length === 0 ? (
                  <span className="order-placeholder">Prepend finished nodes here</span>
                ) : (
                  currentStep.order.map((item, idx) => (
                    <span key={`ord-${idx}`} className="topo-order-pill">
                      {item}
                    </span>
                  ))
                )}
              </div>
            )}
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
        stateDetails={
          currentStep.cycle
            ? 'Cycle detected! In-stack back edge.'
            : `Stack: [${currentStep.stack.join(', ')}] | Order: [${currentStep.order.join(' → ')}]`
        }
      />
    </div>
  );
}
