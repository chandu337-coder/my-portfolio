import { motion } from 'motion/react';
import { referencesContent } from '../../data/portfolioData';
import { SectionHeader } from '../ui/SectionHeader';
import './ReferencesSection.css';

const EXPO_EASE = [0.16, 1, 0.3, 1];

export function ReferencesSection() {
  const { primary, supporting } = referencesContent;

  return (
    <section id="references" className="references" aria-labelledby="references-heading">
      <div className="container">
        <SectionHeader
          headingId="references-heading"
          index={referencesContent.index}
          eyebrow={referencesContent.eyebrow}
          titleLead={referencesContent.titleLead}
          titleAccent={referencesContent.titleAccent}
          titleTail={referencesContent.titleTail}
        />

        <motion.p
          className="references__intro"
          initial={{ opacity: 0, y: 12 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.3 }}
          transition={{ duration: 0.55, ease: EXPO_EASE }}
        >
          {referencesContent.intro}
        </motion.p>

        <div className="references__layout">
          {/* Primary sources */}
          <div className="references__primary">
            <h3 className="mono-label references__sub-label">Primary Texts</h3>
            <div className="references__primary-list">
              {primary.map((ref, idx) => (
                <motion.article
                  key={ref.title}
                  className={`references__card ${ref.star ? 'references__card--star' : ''}`}
                  initial={{ opacity: 0, y: 16 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, amount: 0.2 }}
                  transition={{ duration: 0.5, delay: idx * 0.08, ease: EXPO_EASE }}
                >
                  {ref.star && <span className="references__star" aria-label="Primary source">★</span>}
                  <div className="references__card-body">
                    <h4 className="references__card-title">{ref.title}</h4>
                    <p className="references__card-authors">{ref.authors}</p>
                    <p className="references__card-edition">{ref.edition}</p>
                    <p className="references__card-note">{ref.note}</p>
                  </div>
                </motion.article>
              ))}
            </div>
          </div>

          {/* Supporting resources */}
          <motion.div
            className="references__supporting"
            initial={{ opacity: 0, y: 16 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.55, ease: EXPO_EASE }}
          >
            <h3 className="mono-label references__sub-label">Supporting Resources</h3>
            <ul className="references__supporting-list">
              {supporting.map((item) => (
                <li key={item} className="references__supporting-item">
                  {item}
                </li>
              ))}
            </ul>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
