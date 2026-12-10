import { Code2, Cpu, Database, Server, Terminal } from 'lucide-react';
import { motion } from 'motion/react';
import { stackData } from '../../data/portfolioData';
import { SectionHeader } from '../ui/SectionHeader';
import './StackSection.css';

const EXPO_EASE = [0.16, 1, 0.3, 1];

const CATEGORY_ICONS = {
  frontend: Code2,
  backend: Server,
  databases: Database,
  linux: Terminal,
  ai: Cpu,
};

export function StackSection() {
  return (
    <section id="stack" className="stack" aria-labelledby="stack-heading">
      <div className="container">
        <SectionHeader
          headingId="stack-heading"
          index={stackData.index}
          eyebrow={stackData.eyebrow}
          titleLead={stackData.titleLead}
          titleAccent={stackData.titleAccent}
          titleTail={stackData.titleTail}
        />

        {/* Core Categories */}
        <div className="stack__categories">
          {stackData.categories.map((category, idx) => {
            const Icon = CATEGORY_ICONS[category.id] || Code2;
            const spanClass =
              category.id === 'frontend' || category.id === 'linux'
                ? 'stack__card--wide'
                : 'stack__card--compact';

            return (
              <motion.article
                key={category.id}
                className={`stack__card ${spanClass}`}
                initial={{ opacity: 0, y: 18 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.15 }}
                transition={{ duration: 0.5, delay: idx * 0.05, ease: EXPO_EASE }}
              >
                <div className="stack__card-head">
                  <div className="stack__card-title-group">
                    <span className="stack__icon" aria-hidden="true">
                      <Icon size={16} strokeWidth={1.8} />
                    </span>
                    <h3 className="stack__card-title">{category.title}</h3>
                  </div>
                  <span className="stack__level-note">{category.levelNote}</span>
                </div>

                <ul className="stack__pills" aria-label={`${category.title} technologies`}>
                  {category.items.map((item) => (
                    <li key={item} className="stack__pill">
                      {item}
                    </li>
                  ))}
                </ul>
              </motion.article>
            );
          })}
        </div>

        {/* Programming Concepts & CS Foundations */}
        <div className="stack__foundations">
          <motion.article
            className="stack__panel"
            initial={{ opacity: 0, y: 18 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.15 }}
            transition={{ duration: 0.55, ease: EXPO_EASE }}
          >
            <div className="stack__panel-head">
              <h3 className="stack__panel-title">{stackData.concepts.javascript.title}</h3>
              <span className="mono-label">{stackData.concepts.javascript.subtitle}</span>
            </div>

            <ul className="stack__pills" aria-label="JavaScript concepts studied">
              {stackData.concepts.javascript.items.map((concept) => (
                <li key={concept} className="stack__pill">
                  {concept}
                </li>
              ))}
            </ul>
          </motion.article>

          <motion.article
            className="stack__panel"
            initial={{ opacity: 0, y: 18 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.15 }}
            transition={{ duration: 0.55, delay: 0.06, ease: EXPO_EASE }}
          >
            <div className="stack__panel-head">
              <h3 className="stack__panel-title">Data Structures &amp; Algorithms</h3>
              <span className="mono-label">CS Foundations</span>
            </div>

            <div className="stack__dsa-groups">
              {stackData.concepts.dsaGroups.map((entry) => (
                <div key={entry.group} className="stack__dsa-group">
                  <span className="stack__dsa-label">{entry.group}</span>
                  <p className="stack__dsa-topics">{entry.topics.join(' · ')}</p>
                </div>
              ))}
            </div>
          </motion.article>
        </div>

        {/* Distinct Interests & Active Exploration */}
        <motion.aside
          className="stack__interests"
          aria-label={stackData.interests.title}
          initial={{ opacity: 0, y: 16 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.2 }}
          transition={{ duration: 0.5, ease: EXPO_EASE }}
        >
          <div className="stack__interests-head">
            <h3 className="stack__interests-title">{stackData.interests.title}</h3>
            <span className="stack__interests-note">{stackData.interests.note}</span>
          </div>

          <ul className="stack__pills">
            {stackData.interests.items.map((interest) => (
              <li key={interest} className="stack__pill">
                {interest}
              </li>
            ))}
          </ul>
        </motion.aside>
      </div>
    </section>
  );
}
