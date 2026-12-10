import { motion } from 'motion/react';
import './SectionHeader.css';

const EXPO_EASE = [0.16, 1, 0.3, 1];

/**
 * Consistent asymmetrical editorial header for major portfolio sections.
 */
export function SectionHeader({
  headingId,
  index,
  eyebrow,
  titleLead,
  titleAccent,
  titleTail,
  children,
}) {
  return (
    <motion.header
      className="section-header"
      initial={{ opacity: 0, y: 18 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.3 }}
      transition={{ duration: 0.6, ease: EXPO_EASE }}
    >
      <div className="section-header__meta">
        <span className="mono-label section-header__index">{index}</span>
        <span className="section-header__rule" aria-hidden="true" />
        <span className="mono-label">{eyebrow}</span>
      </div>

      <div className={`section-header__main ${children ? 'section-header__main--split' : ''}`}>
        <h2 id={headingId} className="section-header__title">
          {titleLead}{' '}
          {titleAccent && <span className="section-header__accent">{titleAccent}</span>}{' '}
          {titleTail}
        </h2>

        {children && <div className="section-header__aside">{children}</div>}
      </div>
    </motion.header>
  );
}
