import { motion } from 'motion/react';
import { theoryTopics, theoryDashboard } from '../../data/theoryTopics';
import { topicHref } from '../../theory/useTheoryRoute';
import { SectionHeader } from '../ui/SectionHeader';
import './TheorySection.css';

const EXPO_EASE = [0.16, 1, 0.3, 1];

export function TheorySection() {
  return (
    <section id="theory" className="theory theory-dash" aria-labelledby="theory-heading">
      <div className="container">
        <SectionHeader
          headingId="theory-heading"
          index="01"
          eyebrow="Theory · Learning Dashboard"
          titleLead="Algorithmic Design"
          titleAccent="Paradigms"
          titleTail="explored."
        />

        <motion.p
          className="theory__intro"
          initial={{ opacity: 0, y: 12 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.3 }}
          transition={{ duration: 0.55, ease: EXPO_EASE }}
        >
          {theoryDashboard.intro}
        </motion.p>

        <motion.ul
          className="theory-dash-stats"
          initial={{ opacity: 0, y: 12 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.3 }}
          transition={{ duration: 0.55, delay: 0.05, ease: EXPO_EASE }}
          aria-label="Theory dashboard overview"
        >
          {theoryDashboard.stats.map((stat) => (
            <li key={stat.label} className="theory-dash-stat">
              <span className="theory-dash-stat-value">{stat.value}</span>
              <span className="theory-dash-stat-label">{stat.label}</span>
            </li>
          ))}
        </motion.ul>

        <div className="theory-dash-grid">
          {theoryTopics.map((topic, idx) => (
            <motion.a
              key={topic.id}
              href={topicHref(topic.id)}
              className="dash-card"
              initial={{ opacity: 0, y: 24 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.15 }}
              transition={{ duration: 0.6, delay: idx * 0.06, ease: EXPO_EASE }}
              aria-label={`Open topic: ${topic.title}`}
            >
              <div className="dash-card-glow" aria-hidden="true" />
              <div className="dash-card-head">
                <span className="dash-card-code">{topic.code}</span>
                <span
                  className={`dash-card-status ${topic.status === 'complete' ? 'dash-card-status-ready' : 'dash-card-status-wip'}`}
                >
                  {topic.status === 'complete' ? 'Ready' : 'In preparation'}
                </span>
              </div>

              <h3 className="dash-card-title">{topic.title}</h3>
              <p className="dash-card-subtitle">{topic.subtitle}</p>
              <p className="dash-card-summary">{topic.summary}</p>

              <div className="dash-card-footer">
                <span className="dash-card-complexity">{topic.complexityBadge}</span>
                <span className="dash-card-cta">
                  Open topic <span aria-hidden="true">→</span>
                </span>
              </div>
            </motion.a>
          ))}
        </div>
      </div>
    </section>
  );
}
