import { useState } from 'react';
import { ArrowUpRight, X } from 'lucide-react';
import { projects } from '../data/siteData.js';

function ProjectCard({ project, idx, onOpen }) {
  return (
    <article
      className="project-card reveal"
      style={{ '--delay': `${idx * 75}ms`, '--project-accent': project.accent }}
    >
      <button
        type="button"
        className="project-card-btn"
        onClick={() => onOpen(project)}
        aria-label={`Open preview for ${project.name}`}
      >
        <div className="project-preview">
          <div className="project-preview-grid" aria-hidden="true" />
          <div className="project-preview-glow" aria-hidden="true" />
          <div className="project-preview-top">
            <span>CASE // {project.id}</span>
            <span>{project.year}</span>
          </div>
          <div className="project-preview-center">
            <span className="project-monogram">{project.mark}</span>
            <span className="project-metric">{project.metric}</span>
          </div>
        </div>

        <div className="project-meta">
          <div>
            <span className="project-category">{project.category}</span>
            <h3>{project.name}</h3>
            <p>{project.tagline}</p>
          </div>
          <span className="project-open-btn" aria-hidden="true">
            <ArrowUpRight size={17} />
          </span>
        </div>
      </button>
    </article>
  );
}

export default function Projects({ onNavigate }) {
  const [activeProject, setActiveProject] = useState(null);

  const featuredProjects = projects.filter((item) => item.featured);

  const openWorkPage = (e) => {
    if (!onNavigate) return;
    e.preventDefault();
    onNavigate('/work');
  };

  return (
    <section className="projects-section section" id="projects">
      <div className="section-container">
        <div className="section-split-header reveal">
          <div>
            <div className="section-kicker">
              <span className="kicker-line" aria-hidden="true" />
              <span>Selected Work</span>
            </div>
            <h2 className="section-title section-title--left">
              Featured <span className="text-electric">Projects</span>
            </h2>
          </div>

          <a
            href="/work"
            className="btn btn--secondary"
            onClick={openWorkPage}
          >
            <span>Explore Our Work</span>
            <ArrowUpRight size={16} />
          </a>
        </div>

        <div className="projects-grid">
          {featuredProjects.map((project, idx) => (
            <ProjectCard
              key={project.id}
              project={project}
              idx={idx}
              onOpen={setActiveProject}
            />
          ))}
        </div>
      </div>

      {activeProject && (
        <div
          className="project-modal-backdrop"
          role="dialog"
          aria-modal="true"
          aria-labelledby="project-modal-title"
          onClick={() => setActiveProject(null)}
        >
          <div
            className="project-modal"
            style={{ '--project-accent': activeProject.accent }}
            onClick={(e) => e.stopPropagation()}
          >
            <button
              type="button"
              className="project-modal-close"
              aria-label="Close project preview"
              onClick={() => setActiveProject(null)}
            >
              <X size={18} />
            </button>

            <div className="project-modal-preview">
              <div className="project-preview-grid" aria-hidden="true" />
              <div className="project-preview-glow" aria-hidden="true" />
              <div className="project-preview-top">
                <span>PREVIEW // CASE {activeProject.id}</span>
                <span>{activeProject.year}</span>
              </div>
              <div className="project-preview-center">
                <span className="project-monogram">{activeProject.mark}</span>
                <span className="project-metric">{activeProject.metric}</span>
              </div>
            </div>

            <div className="project-modal-badge">
              <span>{activeProject.category}</span>
              <span>•</span>
              <span>{activeProject.year}</span>
            </div>

            <h3 id="project-modal-title">{activeProject.name}</h3>
            <p className="project-modal-tagline">{activeProject.tagline}</p>
            <p className="project-modal-desc">{activeProject.description}</p>

            <div className="project-modal-highlight">
              <span>Key Outcome</span>
              <strong>{activeProject.metric}</strong>
            </div>

            <div className="project-deliverables">
              {activeProject.deliverables.map((tag) => (
                <span key={tag}>{tag}</span>
              ))}
            </div>

            <a
              href="#contact"
              className="btn btn--primary btn--inline"
              onClick={() => setActiveProject(null)}
            >
              <span>Build Something Similar</span>
              <ArrowUpRight size={16} />
            </a>
          </div>
        </div>
      )}
    </section>
  );
}
