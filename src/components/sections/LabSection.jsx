import { motion } from 'motion/react';
import { labDashboard, labExperiments, getExperimentById } from '../../data/labExperiments';
import { labHref } from '../../lab/useLabRoute';
import { SectionHeader } from '../ui/SectionHeader';
import { AlgorithmVisualizer } from '../../visualizations/AlgorithmVisualizer';
import './LabSection.css';

const EXPO_EASE = [0.16, 1, 0.3, 1];

export function LabSection() {
  return (
    <section id="lab" className="lab" aria-labelledby="lab-heading">
      <div className="container">
        <SectionHeader
          headingId="lab-heading"
          index={labDashboard.index}
          eyebrow={labDashboard.eyebrow}
          titleLead={labDashboard.titleLead}
          titleAccent={labDashboard.titleAccent}
          titleTail={labDashboard.titleTail}
        />

        <motion.p
          className="lab__intro"
          initial={{ opacity: 0, y: 12 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.3 }}
          transition={{ duration: 0.55, ease: EXPO_EASE }}
        >
          {labDashboard.intro}
        </motion.p>

        {/* Stats Strip */}
        <div className="lab-dash-stats">
          {labDashboard.stats.map((stat, idx) => (
            <motion.div
              key={stat.label}
              className="lab-stat"
              initial={{ opacity: 0, y: 16 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: idx * 0.08, ease: EXPO_EASE }}
            >
              <span className="lab-stat-value">{stat.value}</span>
              <span className="lab-stat-label">{stat.label}</span>
            </motion.div>
          ))}
        </div>

        {/* Experiment Cards Grid */}
        <div className="lab-experiments-grid">
          {labExperiments.map((exp, idx) => (
            <motion.a
              key={exp.id}
              href={labHref(exp.id)}
              className="lab-dash-card"
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.15 }}
              transition={{ duration: 0.55, delay: idx * 0.06, ease: EXPO_EASE }}
            >
              {/* Top accent strip */}
              <div className="lab-dash-card-glow" />

              {/* Header with code & status */}
              <div className="lab-dash-card-header">
                <span className="lab-dash-card-code">{exp.code}</span>
                <span className={`lab-dash-status ${exp.status === 'Implemented' ? 'status-done' : 'status-wip'}`}>
                  {exp.status}
                </span>
              </div>

              {/* Category */}
              <span className="lab-dash-category">{exp.category}</span>

              {/* Title */}
              <h3 className="lab-dash-title">
                <span className="lab-dash-title-lead">{exp.title}</span>
                <br />
                <span className="lab-dash-title-accent">{exp.subtitle}</span>
              </h3>

              {/* Complexity Badge */}
              <span className="lab-dash-complexity">{exp.complexityBadge}</span>

              {/* Intro Summary */}
              <p className="lab-dash-summary">{exp.intro[0]}</p>

              {/* CTA */}
              <div className="lab-dash-cta">
                <span>Open experiment →</span>
              </div>
            </motion.a>
          ))}
        </div>

        {/* Visualizer Preview Section */}
        <div className="lab-visualizer-preview">
          <h3 className="lab-viz-preview-title">Interactive Algorithm Visualizers</h3>
          <p className="lab-viz-preview-desc">
            Each experiment includes an interactive visualizer with step-by-step animation,
            play/pause controls, speed adjustment, and real-time state display.
          </p>
          <div className="lab-viz-preview-grid">
            {labExperiments.map((exp) => (
              <div key={exp.id} className="lab-viz-preview-card">
                <div className="lab-viz-preview-header">
                  <span className="lab-viz-preview-code">{exp.code}</span>
                  <span className="lab-viz-preview-name">{exp.title}</span>
                </div>
                <div className="lab-viz-preview-visualizer">
                  <AlgorithmVisualizer kind={exp.visualizerKind} />
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
