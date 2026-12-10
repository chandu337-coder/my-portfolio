import { useState } from 'react';
import { motion } from 'motion/react';
import { projectCategories, projects } from '../../data/portfolioData';
import { SectionHeader } from '../ui/SectionHeader';
import { ProjectCard } from './ProjectCard';
import { ProjectModal } from './ProjectModal';
import './ProjectsSection.css';

function getSpanClass(project, index, isAllView) {
  if (isAllView) {
    if (project.featured) return 'projects__item projects__item--full';
    const pattern = [
      'projects__item--wide',
      'projects__item--narrow',
      'projects__item--narrow',
      'projects__item--wide',
    ];
    return `projects__item ${pattern[(index - 1) % pattern.length] || 'projects__item--half'}`;
  }
  return 'projects__item projects__item--half';
}

export function ProjectsSection() {
  const [activeCategory, setActiveCategory] = useState('All');
  const [selectedProject, setSelectedProject] = useState(null);

  const isAllView = activeCategory === 'All';
  const filteredProjects = isAllView
    ? projects
    : projects.filter((item) => item.category === activeCategory);

  return (
    <section id="work" className="projects" aria-labelledby="work-heading">
      <div className="container">
        <SectionHeader
          headingId="work-heading"
          index="03"
          eyebrow="Selected Work"
          titleLead="Projects &"
          titleAccent="practical"
          titleTail="experiments."
        >
          <div className="projects__filters" role="group" aria-label="Filter projects by category">
            {projectCategories.map((category) => {
              const isActive = activeCategory === category;
              return (
                <button
                  key={category}
                  type="button"
                  className={`projects__filter-btn ${isActive ? 'projects__filter-btn--active' : ''}`}
                  aria-pressed={isActive}
                  onClick={() => setActiveCategory(category)}
                >
                  {isActive && (
                    <motion.span
                      layoutId="project-filter-pill"
                      className="projects__filter-pill"
                      transition={{ type: 'spring', stiffness: 360, damping: 30 }}
                    />
                  )}
                  <span className="projects__filter-label">{category}</span>
                </button>
              );
            })}
          </div>
        </SectionHeader>

        <div className="projects__grid">
          {filteredProjects.map((project, index) => (
            <ProjectCard
              key={project.id}
              project={project}
              spanClass={getSpanClass(project, index, isAllView)}
              delay={index * 0.05}
              onSelect={setSelectedProject}
            />
          ))}
        </div>
      </div>

      <ProjectModal project={selectedProject} onClose={() => setSelectedProject(null)} />
    </section>
  );
}
