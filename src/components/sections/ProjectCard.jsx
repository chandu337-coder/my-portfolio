import { useRef } from 'react';
import { motion } from 'motion/react';
import { ProjectVisual } from './ProjectVisual';
import './ProjectCard.css';

const EXPO_EASE = [0.16, 1, 0.3, 1];

export function ProjectCard({ project, spanClass, onSelect, delay = 0 }) {
  const cardRef = useRef(null);
  const frameRef = useRef(null);

  const handleMouseMove = (event) => {
    const node = cardRef.current;
    if (!node) return;
    if (window.matchMedia && !window.matchMedia('(hover: hover) and (pointer: fine)').matches) {
      return;
    }

    const clientX = event.clientX;
    const clientY = event.clientY;

    if (frameRef.current) cancelAnimationFrame(frameRef.current);
    frameRef.current = requestAnimationFrame(() => {
      const rect = node.getBoundingClientRect();
      node.style.setProperty('--mouse-x', `${clientX - rect.left}px`);
      node.style.setProperty('--mouse-y', `${clientY - rect.top}px`);
    });
  };

  return (
    <motion.article
      className={spanClass}
      initial={{ opacity: 0, y: 22 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.15 }}
      transition={{ duration: 0.55, delay, ease: EXPO_EASE }}
      layout
    >
      <button
        ref={cardRef}
        type="button"
        className={`project-card ${project.featured ? 'project-card--featured' : ''}`}
        onMouseMove={handleMouseMove}
        onClick={() => onSelect(project)}
        aria-label={`Inspect project ${project.title}`}
      >
        <div className="project-card__media">
          <ProjectVisual type={project.visualType} title={project.title} />
        </div>

        <div className="project-card__body">
          <div className="project-card__meta">
            <span className="project-card__index">{project.index} // PROJECT</span>
            <span className="project-card__category">{project.category}</span>
          </div>

          <div className="project-card__title-row">
            <h3 className="project-card__title">{project.title}</h3>
            <span className="project-card__arrow" aria-hidden="true">
              ↗
            </span>
          </div>

          <p className="project-card__summary">{project.summary}</p>

          <div className="project-card__footer">
            <ul className="project-card__stack" aria-label="Technologies used">
              {project.stack.map((tech) => (
                <li key={tech} className="project-card__tag">
                  {tech}
                </li>
              ))}
            </ul>
            <span className="project-card__year">{project.status}</span>
          </div>
        </div>
      </button>
    </motion.article>
  );
}
