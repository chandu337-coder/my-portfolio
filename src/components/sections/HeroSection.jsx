import { motion } from 'motion/react';
import { heroContent, siteProfile } from '../../data/portfolioData';
import { MagneticButton } from '../ui/MagneticButton';
import './HeroSection.css';

const EXPO_EASE = [0.16, 1, 0.3, 1];

export function HeroSection() {
  return (
    <section id="top" className="hero" aria-label="Introduction">
      <div className="hero__glow" aria-hidden="true" />
      <div className="hero__grid-line" aria-hidden="true" />

      <div className="container hero__container">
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

        <h1 className="hero__headline">
          {heroContent.headlineLines.map((line, index) => (
            <span key={index} className="hero__line-mask">
              <motion.span
                className={`hero__line ${line.indent ? 'hero__line--indent' : ''}`}
                initial={{ y: '110%' }}
                animate={{ y: '0%' }}
                transition={{
                  delay: 0.1 + index * 0.09,
                  duration: 0.78,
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

        <div className="hero__bottom">
          <motion.div
            className="hero__manifesto-col"
            initial={{ opacity: 0, y: 18 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.38, duration: 0.65, ease: EXPO_EASE }}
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

          <motion.aside
            className="hero__focus-card"
            aria-label={heroContent.focusPanel.title}
            initial={{ opacity: 0, y: 22 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.48, duration: 0.65, ease: EXPO_EASE }}
          >
            <div className="hero__focus-header">
              <span className="mono-label hero__focus-index">
                {heroContent.focusPanel.index}
              </span>
              <span className="hero__focus-badge">{heroContent.focusPanel.title}</span>
            </div>

            <p className="hero__focus-desc">{heroContent.focusPanel.summary}</p>

            <dl className="hero__focus-metrics">
              {heroContent.focusPanel.highlights.map((item) => (
                <div key={item.label}>
                  <dt className="hero__metric-label">{item.label}</dt>
                  <dd className="hero__metric-value">{item.value}</dd>
                </div>
              ))}
            </dl>
          </motion.aside>
        </div>
      </div>
    </section>
  );
}
