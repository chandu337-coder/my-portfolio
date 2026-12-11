import { useState, useEffect, useRef } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { AlgorithmVisualizer } from '../visualizations/AlgorithmVisualizer';
import { CodeBlock } from './CodeBlock';
import { PerformanceGraph } from './PerformanceGraph';
import { ResponsiveTable, testCaseColumns } from './ResponsiveTable';
import { VisualizerControls } from '../visualizations/VisualizerControls';
import './LabExperimentPage.css';

const SECTIONS = [
  { id: 'intro', label: '01 Introduction', short: 'Intro' },
  { id: 'problem', label: '02 Problem Definition', short: 'Problem' },
  { id: 'code', label: '03 Source Code', short: 'Code' },
  { id: 'dryrun', label: '04 Dry Run / Trace', short: 'Trace' },
  { id: 'tests', label: '05 Test Cases', short: 'Tests' },
  { id: 'samples', label: '06 Sample I/O & Screenshots', short: 'Samples' },
  { id: 'complexity', label: '07 Time Complexity', short: 'Complexity' },
  { id: 'performance', label: '08 Performance Observation', short: 'Performance' },
  { id: 'comparison', label: '09 Comparison', short: 'Comparison' },
  { id: 'conclusion', label: '10 Conclusion', short: 'Conclusion' },
];

export function LabExperimentPage({ experiment }) {
  const [activeSection, setActiveSection] = useState('intro');
  const [isVisualizerOpen, setIsVisualizerOpen] = useState(true);
  const sectionRefs = useRef({});

  const scrollToSection = (id) => {
    const el = sectionRefs.current[id];
    if (el) {
      el.scrollIntoView({ behavior: 'smooth', block: 'start' });
      setActiveSection(id);
    }
  };

  // Update active section on scroll
  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            setActiveSection(entry.target.id);
          }
        });
      },
      { rootMargin: '-80px 0px -60% 0px', threshold: 0.1 }
    );

    Object.values(sectionRefs.current).forEach((el) => {
      if (el) observer.observe(el);
    });

    return () => observer.disconnect();
  }, []);

  const prevSection = SECTIONS[Math.max(0, SECTIONS.findIndex((s) => s.id === activeSection) - 1)];
  const nextSection = SECTIONS[Math.min(SECTIONS.length - 1, SECTIONS.findIndex((s) => s.id === activeSection) + 1)];

  if (!experiment) {
    return (
      <div className="lab-page-error">
        <h2>Experiment not found</h2>
        <p>The requested lab experiment could not be loaded.</p>
      </div>
    );
  }

  return (
    <motion.div className="lab-page" initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.5 }}>
      {/* Breadcrumb */}
      <nav className="lab-breadcrumb" aria-label="Breadcrumb">
        <a href="#top" className="breadcrumb-item">HOME</a>
        <span className="breadcrumb-sep">/</span>
        <a href="#lab" className="breadcrumb-item">LAB</a>
        <span className="breadcrumb-sep">/</span>
        <span className="breadcrumb-current">{experiment.code} — {experiment.title}</span>
      </nav>

      {/* Page Hero */}
      <header className="lab-page-hero">
        <div className="lab-hero-meta">
          <span className="mono-label lab-code">{experiment.code}</span>
          <span className="lab-category">{experiment.category}</span>
          <span className={`lab-status ${experiment.status === 'Implemented' ? 'status-done' : 'status-wip'}`}>
            {experiment.status}
          </span>
        </div>
        <h1 className="lab-page-title">
          <span className="lab-title-lead">{experiment.title}</span>
          <br />
          <span className="lab-title-accent">{experiment.subtitle}</span>
        </h1>
        <p className="lab-complexity-badge">{experiment.complexityBadge}</p>
      </header>

      {/* Sticky Section Navigation Rail */}
      <aside className="lab-section-rail" aria-label="Section navigation">
        <nav className="lab-rail-nav">
          {SECTIONS.map((s) => (
            <button
              key={s.id}
              type="button"
              className={`lab-rail-btn ${activeSection === s.id ? 'rail-active' : ''}`}
              onClick={() => scrollToSection(s.id)}
              title={s.label}
            >
              <span className="rail-btn-num">{s.short}</span>
              <span className="rail-btn-label">{s.label}</span>
              {activeSection === s.id && <span className="rail-indicator" />}
            </button>
          ))}
        </nav>
      </aside>

      {/* Main Content */}
      <main className="lab-page-main">
        {/* Section 01: Introduction */}
        <section id="intro" ref={(el) => (sectionRefs.current.intro = el)} className="lab-section">
          <h2 className="lab-section-title">01 Introduction</h2>
          <div className="lab-section-body">
            {experiment.intro.map((para, idx) => (
              <p key={idx}>{para}</p>
            ))}
          </div>
        </section>

        {/* Section 02: Problem Definition */}
        <section id="problem" ref={(el) => (sectionRefs.current.problem = el)} className="lab-section">
          <h2 className="lab-section-title">02 Problem Definition</h2>
          <div className="lab-section-body">
            {experiment.problemDef.map((para, idx) => (
              <p key={idx}>{para}</p>
            ))}
          </div>
        </section>

        {/* Section 03: Source Code */}
        <section id="code" ref={(el) => (sectionRefs.current.code = el)} className="lab-section">
          <h2 className="lab-section-title">03 Well-Commented C++ Source Code</h2>
          <div className="lab-section-body">
            <CodeBlock
              code={experiment.sourceCode}
              language="cpp"
              copyLabel="Copy C++ code"
            />
          </div>
        </section>

        {/* Section 04: Dry Run / Execution Trace */}
        <section id="dryrun" ref={(el) => (sectionRefs.current.dryrun = el)} className="lab-section">
          <h2 className="lab-section-title">04 Dry Run / Execution Trace</h2>
          <div className="lab-section-body">
            <div className="dryrun-output">
              <pre className="dryrun-pre"><code>{experiment.dryRun}</code></pre>
            </div>
            <p className="dryrun-note">
              <span className="mono-label">Note:</span> This is the actual output from compiling and running the C++ code on the development machine.
              Outputs are deterministic and can be reproduced by building and running the source code.
            </p>
          </div>
        </section>

        {/* Section 05: Test Cases */}
        <section id="tests" ref={(el) => (sectionRefs.current.tests = el)} className="lab-section">
          <h2 className="lab-section-title">05 Test Cases</h2>
          <div className="lab-section-body">
            <p className="test-intro">
              Test cases cover normal operation, boundary conditions, and special cases.
              Expected vs Actual results are compared; all should PASS for correct implementations.
            </p>
            <ResponsiveTable columns={testCaseColumns()} data={experiment.testCases} />
          </div>
        </section>

        {/* Section 06: Sample I/O & Screenshots */}
        <section id="samples" ref={(el) => (sectionRefs.current.samples = el)} className="lab-section">
          <h2 className="lab-section-title">06 Sample Input & Output with Screenshots</h2>
          <div className="lab-section-body">
            <p className="sample-intro">
              Minimum three test cases shown. Screenshot placeholders indicate where execution screenshots
              (terminal output, IDE run, etc.) should be inserted after running on your lab machine.
            </p>
            <div className="sample-grid">
              {experiment.sampleIO.map((sample, idx) => (
                <article key={idx} className="sample-card">
                  <div className="sample-header">
                    <span className="mono-label">Test Case #{idx + 1}</span>
                  </div>
                  <div className="sample-io-pair">
                    <div className="sample-input">
                      <span className="sample-label">Input</span>
                      <pre className="sample-pre"><code>{sample.input}</code></pre>
                    </div>
                    <div className="sample-output">
                      <span className="sample-label">Output</span>
                      <pre className="sample-pre"><code>{sample.output}</code></pre>
                    </div>
                  </div>
                  <div className="sample-screenshot">
                    <span className="sample-label">Execution Screenshot</span>
                    {sample.screenshot ? (
                      <img src={sample.screenshot} alt={`Execution screenshot ${idx + 1}`} className="sample-img" />
                    ) : (
                      <div className="sample-placeholder">
                        <span className="placeholder-icon">📸</span>
                        <span className="placeholder-text">Screenshot not yet captured</span>
                        <span className="placeholder-hint">Run the program and capture terminal/IDE output</span>
                      </div>
                    )}
                  </div>
                </article>
              ))}
            </div>
          </div>
        </section>

        {/* Section 07: Time Complexity */}
        <section id="complexity" ref={(el) => (sectionRefs.current.complexity = el)} className="lab-section">
          <h2 className="lab-section-title">07 Time Complexity Analysis</h2>
          <div className="lab-section-body">
            <div className="complexity-grid">
              <div className="complexity-card">
                <span className="complexity-tag">Best Case</span>
                <p>{experiment.complexity.best}</p>
              </div>
              <div className="complexity-card">
                <span className="complexity-tag">Average Case</span>
                <p>{experiment.complexity.average}</p>
              </div>
              <div className="complexity-card">
                <span className="complexity-tag">Worst Case</span>
                <p>{experiment.complexity.worst}</p>
              </div>
            </div>
            <p className="complexity-note">
              Complexity analysis assumes standard RAM model. Actual running time depends on constants,
              cache behavior, and implementation details.
            </p>
          </div>
        </section>

        {/* Section 08: Performance Observation */}
        <section id="performance" ref={(el) => (sectionRefs.current.performance = el)} className="lab-section">
          <h2 className="lab-section-title">08 Performance Observation</h2>
          <div className="lab-section-body">
            <p className="perf-intro">
              Running-time table and graph of time versus input size.
              <strong>Note:</strong> {experiment.performance.note}
            </p>

            {/* Performance Table */}
            <div className="perf-table-wrapper">
              <ResponsiveTable
                columns={[
                  { key: 'n', header: 'Input Size (n)', width: '120px' },
                  { key: 'conventional', header: 'Conventional / Brute', width: '180px' },
                  { key: 'strassen', header: 'Optimized / B&B', width: '180px' },
                  { key: 'note', header: 'Notes', width: '200px' },
                ]}
                data={experiment.performance.table}
              />
            </div>

            {/* Performance Graph */}
            <div className="perf-graph-wrapper">
              <PerformanceGraph
                data={experiment.performance.graphData}
                xLabel="Input Size (n)"
                yLabel="Time (ms) / Operations"
                title={`${experiment.title} — Performance`}
              />
            </div>
          </div>
        </section>

        {/* Section 09: Comparison */}
        <section id="comparison" ref={(el) => (sectionRefs.current.comparison = el)} className="lab-section">
          <h2 className="lab-section-title">09 Comparison with Alternative Approach</h2>
          <div className="lab-section-body">
            <ul className="comparison-list">
              {experiment.comparison.map((item, idx) => (
                <li key={idx}>{item}</li>
              ))}
            </ul>
          </div>
        </section>

        {/* Section 10: Conclusion */}
        <section id="conclusion" ref={(el) => (sectionRefs.current.conclusion = el)} className="lab-section">
          <h2 className="lab-section-title">10 Brief Conclusion</h2>
          <div className="lab-section-body">
            <ul className="conclusion-list">
              {experiment.conclusion.map((item, idx) => (
                <li key={idx}>{item}</li>
              ))}
            </ul>
          </div>
        </section>

        {/* Visualizer Panel (sticky at bottom on desktop, or inline) */}
        <AnimatePresence mode="wait">
          {isVisualizerOpen && experiment.visualizerKind && (
            <motion.div
              key="visualizer"
              className="lab-visualizer-panel"
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: 20 }}
              transition={{ duration: 0.3 }}
            >
              <div className="viz-panel-header">
                <h3 className="viz-panel-title">Interactive Algorithm Visualizer</h3>
                <button
                  type="button"
                  className="viz-close-btn"
                  onClick={() => setIsVisualizerOpen(false)}
                  aria-label="Close visualizer"
                >
                  ✕
                </button>
              </div>
              <AlgorithmVisualizer kind={experiment.visualizerKind} />
            </motion.div>
          )}
        </AnimatePresence>

        {/* Section Pager */}
        <nav className="lab-section-pager" aria-label="Section navigation">
          {prevSection && activeSection !== 'intro' && (
            <a href={`#${prevSection.id}`} className="pager-btn pager-prev" onClick={(e) => { e.preventDefault(); scrollToSection(prevSection.id); }}>
              ← {prevSection.label}
            </a>
          )}
          {nextSection && activeSection !== 'conclusion' && (
            <a href={`#${nextSection.id}`} className="pager-btn pager-next" onClick={(e) => { e.preventDefault(); scrollToSection(nextSection.id); }}>
              {nextSection.label} →
            </a>
          )}
        </nav>
      </main>

      {/* Visualizer Toggle Button (mobile) */}
      {experiment.visualizerKind && (
        <button
          type="button"
          className={`lab-viz-toggle ${isVisualizerOpen ? 'viz-open' : ''}`}
          onClick={() => setIsVisualizerOpen(!isVisualizerOpen)}
          aria-label={isVisualizerOpen ? 'Hide visualizer' : 'Show visualizer'}
        >
          <span className="viz-toggle-icon">📊</span>
          <span className="viz-toggle-text">{isVisualizerOpen ? 'Hide Visualizer' : 'Show Visualizer'}</span>
        </button>
      )}
    </motion.div>
  );
}
