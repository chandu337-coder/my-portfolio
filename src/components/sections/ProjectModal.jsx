import { useEffect, useRef } from 'react';
import { AnimatePresence, motion } from 'motion/react';
import { MagneticButton } from '../ui/MagneticButton';
import { ProjectVisual } from './ProjectVisual';
import './ProjectModal.css';

const EXPO_EASE = [0.16, 1, 0.3, 1];

export function ProjectModal({ project, onClose }) {
  const closeButtonRef = useRef(null);

  useEffect(() => {
    if (!project) return undefined;

    const previousOverflow = document.body.style.overflow;
    const previousFocus = document.activeElement;
    document.body.style.overflow = 'hidden';

    const focusTimer = window.setTimeout(() => {
      closeButtonRef.current?.focus();
    }, 30);

    const handleKeyDown = (event) => {
      if (event.key === 'Escape') {
        onClose();
      }
    };

    window.addEventListener('keydown', handleKeyDown);
    return () => {
      window.clearTimeout(focusTimer);
      document.body.style.overflow = previousOverflow;
      window.removeEventListener('keydown', handleKeyDown);
      if (previousFocus && typeof previousFocus.focus === 'function') {
        previousFocus.focus();
      }
    };
  }, [project, onClose]);

  const hasLinks = Boolean(project?.repoUrl || project?.liveUrl);

  return (
    <AnimatePresence>
      {project && (
        <motion.div
          className="project-modal__backdrop"
          role="dialog"
          aria-modal="true"
          aria-labelledby="project-modal-title"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.22 }}
          onClick={(event) => {
            if (event.target === event.currentTarget) onClose();
          }}
        >
          <motion.div
            className="project-modal__panel"
            initial={{ opacity: 0, y: 24, scale: 0.98 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 16, scale: 0.98 }}
            transition={{ duration: 0.32, ease: EXPO_EASE }}
          >
            <div className="project-modal__top">
              <span className="mono-label project-modal__index">
                {project.index} // PROJECT DETAILS
              </span>
              <button
                ref={closeButtonRef}
                type="button"
                className="project-modal__close"
                onClick={onClose}
              >
                Close [ESC]
              </button>
            </div>

            <div className="project-modal__header">
              <h3 id="project-modal-title" className="project-modal__title">
                {project.title}
              </h3>
              <div className="project-modal__submeta">
                <span>{project.category}</span>
                <span>·</span>
                <span>{project.status}</span>
              </div>
            </div>

            <ProjectVisual type={project.visualType} title={project.title} />

            <div className="project-modal__grid">
              <div>
                <span className="mono-label project-modal__label">Overview</span>
                <p className="project-modal__overview">{project.overview}</p>
              </div>

              <div>
                <span className="mono-label project-modal__label">Technical Notes</span>
                <ul className="project-modal__highlights">
                  {project.highlights.map((point) => (
                    <li key={point}>{point}</li>
                  ))}
                </ul>
              </div>
            </div>

            <div className="project-modal__actions">
              <ul className="project-card__stack" aria-label="Tech stack">
                {project.stack.map((tech) => (
                  <li key={tech} className="project-card__tag">
                    {tech}
                  </li>
                ))}
              </ul>

              {hasLinks ? (
                <div className="project-modal__links">
                  {project.repoUrl && (
                    <MagneticButton
                      href={project.repoUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      variant="ghost"
                    >
                      Source Code
                    </MagneticButton>
                  )}
                  {project.liveUrl && (
                    <MagneticButton
                      href={project.liveUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      variant="primary"
                    >
                      Live Demo
                    </MagneticButton>
                  )}
                </div>
              ) : (
                <span className="mono-label">Local / Study Build · No public repo linked</span>
              )}
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
