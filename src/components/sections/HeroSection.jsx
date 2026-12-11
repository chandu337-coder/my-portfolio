import { motion } from 'motion/react';
import { heroContent, siteProfile, educationData } from '../../data/portfolioData';
import { MagneticButton } from '../ui/MagneticButton';
import './HeroSection.css';

const EXPO_EASE = [0.16, 1, 0.3, 1];

export function HeroSection() {
  return (
    <section id="top" className="hero" aria-label="DAA Portfolio Introduction">
      <div className="hero__glow" aria-hidden="true" />
      <div className="hero__grid-line" aria-hidden="true" />

      <div className="container hero__container">
        {/* Meta bar */}
        <motion.div
          className="hero__meta-bar"
          initial={{ opacity: 0, y: -8 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.55, ease: EXPO_EASE }}
        >
          <div className="hero__identity">
            <span className="hero__eyebrow-marker" aria-hidden="true" />
            <span className="hero__name">{siteProfile.fullName}</span>
            <span className="hero__role-tag">{siteProfile.title}</span>
          </div>
          <p className="mono-label hero__subrole">{siteProfile.subtitle}</p>
        </motion.div>

        {/* Cinematic headline */}
        <h1 className="hero__headline">
          {heroContent.headlineLines.map((line, index) => (
            <span key={index} className="hero__line-mask">
              <motion.span
                className={`hero__line ${line.indent ? 'hero__line--indent' : ''}`}
                initial={{ y: '110%' }}
                animate={{ y: '0%' }}
                transition={{
                  delay: 0.15 + index * 0.1,
                  duration: 0.85,
                  ease: EXPO_EASE,
                }}
              >
                {line.parts
                  ? line.parts.map((part, partIndex) =>
                      part.style === 'serif-accent' ? (
                        <span key={partIndex} className="hero__serif-accent">
                          {part.text}
                        </span>
                      ) : (
                        <span key={partIndex}>{part.text}</span>
                      ),
                    )
                  : line.text}
              </motion.span>
            </span>
          ))}
        </h1>

        {/* Academic context strip */}
        <motion.div
          className="hero__academic-strip"
          initial={{ opacity: 0, y: 12 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.32, duration: 0.6, ease: EXPO_EASE }}
        >
          {[
            educationData.institution,
            educationData.department,
            educationData.semester,
            educationData.subject,
          ].map((item) => (
            <span key={item} className="hero__academic-item">
              {item}
            </span>
          ))}
        </motion.div>

        {/* Bottom split: intro + navigation cards */}
        <div className="hero__bottom">
          <motion.div
            className="hero__manifesto-col"
            initial={{ opacity: 0, y: 18 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.4, duration: 0.65, ease: EXPO_EASE }}
          >
            <p className="hero__manifesto">{heroContent.intro}</p>

            <div className="hero__actions">
              <MagneticButton href={heroContent.primaryCta.href} variant="primary">
                {heroContent.primaryCta.label}
              </MagneticButton>
              <MagneticButton
                href={heroContent.secondaryCta.href}
                variant="ghost"
                showArrow={false}
              >
                {heroContent.secondaryCta.label}
              </MagneticButton>
            </div>
          </motion.div>

          {/* Two prominent nav cards: THEORY & LAB */}
          <motion.div
            className="hero__nav-cards"
            initial={{ opacity: 0, y: 22 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.48, duration: 0.65, ease: EXPO_EASE }}
          >
            <a href="#theory" className="hero__nav-card">
              <div className="hero__nav-card-header">
                <span className="mono-label hero__nav-card-index">01</span>
                <span className="hero__nav-card-badge">Theoretical</span>
              </div>
              <h3 className="hero__nav-card-title">Theory</h3>
              <p className="hero__nav-card-desc">
                Five algorithmic design paradigms, their representative algorithms, and
                asymptotic complexity reasoning.
              </p>
              <div className="hero__nav-card-metrics">
                <div className="hero__metric">
                  <dt className="hero__metric-label">Modules</dt>
                  <dd className="hero__metric-value">5</dd>
                </div>
                <div className="hero__metric">
                  <dt className="hero__metric-label">Algorithms</dt>
                  <dd className="hero__metric-value">30+</dd>
                </div>
              </div>
            </a>

            <a href="#lab" className="hero__nav-card hero__nav-card--lab">
              <div className="hero__nav-card-header">
                <span className="mono-label hero__nav-card-index">02</span>
                <span className="hero__nav-card-badge hero__nav-card-badge--lab">Lab</span>
              </div>
              <h3 className="hero__nav-card-title">Lab Experiments</h3>
              <p className="hero__nav-card-desc">
                Ten hands-on implementations in C and Python, with complexity measurements
                and correctness verification.
              </p>
              <div className="hero__nav-card-metrics">
                <div className="hero__metric">
                  <dt className="hero__metric-label">Experiments</dt>
                  <dd className="hero__metric-value">10</dd>
                </div>
                <div className="hero__metric">
                  <dt className="hero__metric-label">Languages</dt>
                  <dd className="hero__metric-value">C · Python</dd>
                </div>
              </div>
            </a>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
