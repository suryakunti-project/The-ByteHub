import { useState } from 'react';
import {
  ArrowLeft,
  ArrowUpRight,
  Box,
  Code2,
  FileCode2,
  Layers,
  Palette,
  PenTool,
  Rocket,
  Sparkles,
  Target,
  X,
  Zap,
} from 'lucide-react';
import { projects } from '../data/siteData.js';

const frontendCategories = [
  {
    id: 'web-platform',
    name: 'Web Platform',
    description:
      'High-performance dashboards, developer observability tools, and scalable dark glassmorphic web interfaces.',
    accent: '#078BFF',
    code: 'CAT // 01',
    items: projects.filter((p) => p.category === 'Web Platform'),
    previewBars: [68, 86, 54, 92, 74, 88],
  },
  {
    id: 'ai-product',
    name: 'AI Product',
    description:
      'Intelligent workflow workspaces, copilot interfaces, and human-centered automation experiences.',
    accent: '#00A6FF',
    code: 'CAT // 02',
    items: projects.filter((p) => p.category === 'AI Product'),
    previewBars: [45, 72, 95, 64, 82, 90],
  },
  {
    id: 'brand-uiux',
    name: 'Brand & UI/UX',
    description:
      'Distinctive visual identities, editorial art direction, and interactive digital product flagships.',
    accent: '#38BDF8',
    code: 'CAT // 03',
    items: projects.filter((p) => p.category === 'Brand & UI/UX'),
    previewBars: [80, 62, 78, 56, 94, 70],
  },
];

// Strictly the actual technologies installed and used in this repository
const actualTechnologies = [
  {
    name: 'React',
    role: 'Component-driven UI library',
    icon: Sparkles,
  },
  {
    name: 'JavaScript',
    role: 'ES module logic & interactivity',
    icon: FileCode2,
  },
  {
    name: 'HTML5',
    role: 'Semantic structure & accessibility',
    icon: Code2,
  },
  {
    name: 'CSS3',
    role: 'Glassmorphism, grids & responsive design',
    icon: Palette,
  },
  {
    name: 'Vite',
    role: 'Dev server & optimized production builds',
    icon: Zap,
  },
  {
    name: 'Three.js',
    role: 'Interactive 3D ByteHub logo scene',
    icon: Box,
  },
];

const processSteps = [
  {
    number: '01',
    icon: Target,
    title: 'Planning',
    description: 'Understanding the project requirements.',
  },
  {
    number: '02',
    icon: PenTool,
    title: 'Design',
    description: 'Creating the visual experience and UI.',
  },
  {
    number: '03',
    icon: Rocket,
    title: 'Development',
    description: 'Building and testing the website.',
  },
];

export default function ExploreOurWork({ onNavigate }) {
  const [activeProject, setActiveProject] = useState(null);
  const [activeCategoryItems, setActiveCategoryItems] = useState([]);

  const featuredProjects = projects.filter((p) => p.featured);

  const openProjectPreview = (project, siblingItems = []) => {
    setActiveProject(project);
    setActiveCategoryItems(siblingItems.length > 1 ? siblingItems : []);
  };

  const closeModal = () => {
    setActiveProject(null);
    setActiveCategoryItems([]);
  };

  const goHome = (e) => {
    e.preventDefault();
    onNavigate('/');
  };

  const goContact = (e) => {
    e.preventDefault();
    onNavigate('/#contact');
  };

  return (
    <div className="work-page">
      {/* Section 01 – Explore Our Work Hero */}
      <section className="work-hero">
        <div className="work-hero-bg" aria-hidden="true" />
        <div className="work-hero-grid" aria-hidden="true" />
        <div className="work-hero-glow" aria-hidden="true" />

        <div className="section-container work-hero-inner">
          <a href="/" className="work-back-link" onClick={goHome}>
            <ArrowLeft size={16} />
            <span>Back to Home</span>
          </a>

          <div className="section-kicker section-kicker--center">
            <span className="kicker-line" aria-hidden="true" />
            <span>The ByteHub Portfolio</span>
            <span className="kicker-line" aria-hidden="true" />
          </div>

          <h1 className="work-hero-title">
            Explore Our <span className="text-electric">Work</span>
          </h1>

          <p className="work-hero-subtitle">
            Discover our creativity, ideas and digital experiences.
          </p>
        </div>
      </section>

      {/* Section 02 – Featured Projects */}
      <section className="section work-featured-section" id="featured-work">
        <div className="section-container">
          <div className="section-header section-header--center">
            <div className="section-kicker section-kicker--center">
              <span className="kicker-line" aria-hidden="true" />
              <span>Selected Highlights</span>
              <span className="kicker-line" aria-hidden="true" />
            </div>
            <h2 className="section-title">
              Featured <span className="text-electric">Projects</span>
            </h2>
            <p className="section-subtitle">
              A focused look at our flagship digital builds and interface systems.
            </p>
          </div>

          <div className="work-featured-grid">
            {featuredProjects.map((project) => (
              <article
                key={project.id}
                className="work-featured-card"
                style={{ '--project-accent': project.accent }}
              >
                <div className="work-featured-preview">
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

                <div className="work-featured-body">
                  <span className="project-category">{project.category}</span>
                  <h3>{project.name}</h3>
                  <p>{project.description}</p>

                  <div className="work-featured-footer">
                    <div className="work-tag-row">
                      {project.deliverables.slice(0, 3).map((tag) => (
                        <span key={tag} className="work-mini-tag">
                          {tag}
                        </span>
                      ))}
                    </div>

                    <button
                      type="button"
                      className="btn btn--secondary work-view-btn"
                      onClick={() => openProjectPreview(project)}
                    >
                      <span>View Project</span>
                      <ArrowUpRight size={15} />
                    </button>
                  </div>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* Section 03 – Frontend Collection */}
      <section className="section work-collection-section" id="frontend-collection">
        <div className="section-container">
          <div className="section-header section-header--center">
            <div className="section-kicker section-kicker--center">
              <span className="kicker-line" aria-hidden="true" />
              <span>Demo Categories</span>
              <span className="kicker-line" aria-hidden="true" />
            </div>
            <h2 className="section-title">
              Frontend <span className="text-electric">Collection</span>
            </h2>
            <p className="section-subtitle">
              Browse every frontend demo category currently built in The ByteHub showcase.
            </p>
          </div>

          <div className="work-collection-grid">
            {frontendCategories.map((category) => (
              <button
                key={category.id}
                type="button"
                className="work-category-card"
                style={{ '--project-accent': category.accent }}
                onClick={() =>
                  category.items[0] &&
                  openProjectPreview(category.items[0], category.items)
                }
              >
                <div className="work-category-visual">
                  <div className="project-preview-grid" aria-hidden="true" />
                  <div className="work-visual-window" aria-hidden="true">
                    <div className="work-window-bar">
                      <i />
                      <i />
                      <i />
                    </div>
                    <div className="work-window-content">
                      <span className="work-window-mark">
                        {category.items[0]?.mark || 'B'}
                      </span>
                      <div className="work-window-bars">
                        {category.previewBars.map((h, i) => (
                          <span key={i} style={{ height: `${h}%` }} />
                        ))}
                      </div>
                    </div>
                  </div>
                  <span className="work-cat-badge">{category.code}</span>
                </div>

                <div className="work-category-body">
                  <div className="work-category-meta">
                    <Layers size={14} className="text-electric" />
                    <span>
                      {category.items.length}{' '}
                      {category.items.length === 1 ? 'Demo' : 'Demos'}
                    </span>
                  </div>
                  <h3>{category.name}</h3>
                  <p>{category.description}</p>
                  <span className="work-category-action">
                    Open Preview <ArrowUpRight size={15} />
                  </span>
                </div>
              </button>
            ))}
          </div>
        </div>
      </section>

      {/* Section 04 – Technologies */}
      <section className="section work-tech-section" id="technologies">
        <div className="section-container">
          <div className="section-header section-header--center">
            <div className="section-kicker section-kicker--center">
              <span className="kicker-line" aria-hidden="true" />
              <span>Actual Stack</span>
              <span className="kicker-line" aria-hidden="true" />
            </div>
            <h2 className="section-title">
              Core <span className="text-electric">Technologies</span>
            </h2>
            <p className="section-subtitle">
              The real frontend stack powering this ByteHub experience.
            </p>
          </div>

          <div className="work-tech-grid">
            {actualTechnologies.map((tech) => {
              const Icon = tech.icon;
              return (
                <div key={tech.name} className="work-tech-card">
                  <span className="work-tech-icon">
                    <Icon size={22} strokeWidth={1.8} />
                  </span>
                  <div>
                    <h3>{tech.name}</h3>
                    <p>{tech.role}</p>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* Section 05 – Our Process */}
      <section className="section work-process-section" id="our-process">
        <div className="section-container">
          <div className="section-header section-header--center">
            <div className="section-kicker section-kicker--center">
              <span className="kicker-line" aria-hidden="true" />
              <span>Workflow</span>
              <span className="kicker-line" aria-hidden="true" />
            </div>
            <h2 className="section-title">
              Our <span className="text-electric">Process</span>
            </h2>
            <p className="section-subtitle">
              A focused three-step approach from initial idea to launch.
            </p>
          </div>

          <div className="work-process-grid">
            {processSteps.map((step) => {
              const Icon = step.icon;
              return (
                <article key={step.number} className="work-process-card">
                  <div className="work-process-top">
                    <span className="work-process-icon">
                      <Icon size={22} strokeWidth={1.8} />
                    </span>
                    <span className="work-process-num">{step.number}</span>
                  </div>
                  <h3>{step.title}</h3>
                  <p>{step.description}</p>
                </article>
              );
            })}
          </div>
        </div>
      </section>

      {/* Section 06 – Start a Project */}
      <section className="section work-cta-section" id="start-a-project">
        <div className="section-container">
          <div className="work-cta-card">
            <div className="work-cta-glow" aria-hidden="true" />
            <div className="section-kicker section-kicker--center">
              <span className="kicker-line" aria-hidden="true" />
              <span>Let’s Collaborate</span>
              <span className="kicker-line" aria-hidden="true" />
            </div>
            <h2 className="work-cta-title">
              Have an Idea? <span className="text-electric">Let’s Build It.</span>
            </h2>
            <p className="work-cta-desc">
              Share your vision with The ByteHub and let’s craft a fast, modern,
              and memorable digital experience tailored to your goals.
            </p>
            <div className="work-cta-actions">
              <a href="/#contact" className="btn btn--primary" onClick={goContact}>
                <span>Get Started</span>
                <ArrowUpRight size={16} />
              </a>
              <a href="/" className="btn btn--secondary" onClick={goHome}>
                <ArrowLeft size={15} />
                <span>Back to Home</span>
              </a>
            </div>
          </div>
        </div>
      </section>

      {/* Interactive Project Preview Modal */}
      {activeProject && (
        <div
          className="project-modal-backdrop"
          role="dialog"
          aria-modal="true"
          aria-labelledby="work-modal-title"
          onClick={closeModal}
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
              onClick={closeModal}
            >
              <X size={18} />
            </button>

            {activeCategoryItems.length > 1 && (
              <div className="work-modal-switcher" role="tablist" aria-label="Category demos">
                {activeCategoryItems.map((item) => (
                  <button
                    key={item.id}
                    type="button"
                    role="tab"
                    aria-selected={item.id === activeProject.id}
                    className={`filter-pill ${item.id === activeProject.id ? 'filter-pill--active' : ''}`}
                    onClick={() => setActiveProject(item)}
                  >
                    {item.name}
                  </button>
                ))}
              </div>
            )}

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

            <h3 id="work-modal-title">{activeProject.name}</h3>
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
              href="/#contact"
              className="btn btn--primary btn--inline"
              onClick={(e) => {
                closeModal();
                goContact(e);
              }}
            >
              <span>Start a Similar Project</span>
              <ArrowUpRight size={16} />
            </a>
          </div>
        </div>
      )}
    </div>
  );
}
