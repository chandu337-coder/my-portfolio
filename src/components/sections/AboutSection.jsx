import { motion } from 'motion/react';
import { aboutContent, siteProfile } from '../../data/portfolioData';
import { MagneticButton } from '../ui/MagneticButton';
import { SectionHeader } from '../ui/SectionHeader';
import './AboutSection.css';

const EXPO_EASE = [0.16, 1, 0.3, 1];

export function AboutSection() {
  return (
    <section id="about" className="about" aria-labelledby="about-heading">
      <div className="container">
        <SectionHeader
          headingId="about-heading"
          index={aboutContent.index}
          eyebrow={aboutContent.eyebrow}
          titleLead={aboutContent.titleLead}
          titleAccent={aboutContent.titleAccent}
          titleTail={aboutContent.titleTail}
        />

        <div className="about__layout">
          <motion.aside
            className="about__rail"
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.6, ease: EXPO_EASE }}
          >
            <div className="about__profile-card">
              <div className="about__emblem" aria-hidden="true">
                <svg viewBox="0 0 320 200" fill="none">
                  <circle
                    cx="160"
                    cy="100"
                    r="64"
                    stroke="rgba(244,244,240,0.14)"
                    strokeDasharray="4 4"
                  />
                  <circle cx="160" cy="100" r="38" stroke="#C8FF2E" strokeWidth="1.5" />
                  <line x1="40" y1="100" x2="280" y2="100" stroke="rgba(244,244,240,0.08)" />
                  <line x1="160" y1="20" x2="160" y2="180" stroke="rgba(244,244,240,0.08)" />
                  <circle cx="198" cy="100" r="5" fill="#C8FF2E" />
                </svg>
              </div>

              <div className="about__identity">
                <h3 className="about__name">{siteProfile.fullName}</h3>
                <p className="about__role">{siteProfile.title}</p>
                <p className="about__subrole">{siteProfile.subtitle}</p>
              </div>

              <MagneticButton href="#stack" variant="ghost">
                Inspect Technical Stack
              </MagneticButton>
            </div>
          </motion.aside>

          <div className="about__content">
            <motion.div
              className="about__bio"
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.2 }}
              transition={{ duration: 0.6, ease: EXPO_EASE }}
            >
              {aboutContent.paragraphs.map((text) => (
                <p key={text} className="about__paragraph">
                  {text}
                </p>
              ))}
            </motion.div>

            <div className="about__pillars">
              {aboutContent.pillars.map((pillar, idx) => (
                <motion.div
                  key={pillar.code}
                  className="about__pillar"
                  initial={{ opacity: 0, y: 16 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, amount: 0.2 }}
                  transition={{ duration: 0.5, delay: idx * 0.05, ease: EXPO_EASE }}
                >
                  <span className="about__pillar-code">{pillar.code} // FOCUS</span>
                  <h3 className="about__pillar-title">{pillar.title}</h3>
                  <p className="about__pillar-detail">{pillar.detail}</p>
                </motion.div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
