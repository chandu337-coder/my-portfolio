import { Award, GraduationCap } from 'lucide-react';
import { motion } from 'motion/react';
import { certificationsData, educationData } from '../../data/portfolioData';
import { MagneticButton } from '../ui/MagneticButton';
import { SectionHeader } from '../ui/SectionHeader';
import './CredentialsSection.css';

const EXPO_EASE = [0.16, 1, 0.3, 1];

export function CredentialsSection() {
  return (
    <section
      id="certifications"
      className="credentials"
      aria-labelledby="certifications-heading"
    >
      <div className="container">
        <SectionHeader
          headingId="certifications-heading"
          index={certificationsData.index}
          eyebrow={certificationsData.eyebrow}
          titleLead={certificationsData.titleLead}
          titleAccent={certificationsData.titleAccent}
        />

        <div className="credentials__cert-grid">
          {certificationsData.items.map((cert) => (
            <motion.article
              key={cert.id}
              className="cert-card"
              initial={{ opacity: 0, y: 18 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.2 }}
              transition={{ duration: 0.55, ease: EXPO_EASE }}
            >
              <div className="cert-card__content">
                <div className="cert-card__issuer-row">
                  <Award size={15} strokeWidth={1.8} aria-hidden="true" />
                  <span>{cert.issuer}</span>
                </div>

                <h3 className="cert-card__title">{cert.title}</h3>
                <p className="cert-card__summary">{cert.summary}</p>
                <p className="cert-card__id">Credential ID: {cert.credentialId}</p>
              </div>

              <div className="cert-card__action">
                <MagneticButton
                  href={cert.verifyUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  variant="primary"
                >
                  Verify Certificate
                </MagneticButton>
              </div>
            </motion.article>
          ))}
        </div>

        {/* Compact Education Strip */}
        <motion.aside
          id="education"
          className="education-strip"
          aria-label="Education"
          initial={{ opacity: 0, y: 14 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.2 }}
          transition={{ duration: 0.5, ease: EXPO_EASE }}
        >
          <div className="mono-label education-strip__label">
            <GraduationCap size={15} strokeWidth={1.8} aria-hidden="true" />
            <span>
              {educationData.index} // {educationData.eyebrow}
            </span>
          </div>

          <div className="education-strip__card">
            <h3 className="education-strip__school">{educationData.institution}</h3>
            <p className="education-strip__details">
              {educationData.department} · {educationData.semester} · {educationData.division}
            </p>
          </div>
        </motion.aside>
      </div>
    </section>
  );
}
