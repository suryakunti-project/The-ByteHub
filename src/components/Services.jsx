import { useState } from 'react';
import { ArrowUpRight, CheckCircle2 } from 'lucide-react';
import { detailedServices } from '../data/siteData.js';

export default function Services() {
  const [activeIndex, setActiveIndex] = useState(0);
  const active = detailedServices[activeIndex];
  const ActiveIcon = active.icon;

  return (
    <section className="services-section section" id="services">
      <div className="section-container">
        <div className="section-split-header reveal">
          <div>
            <div className="section-kicker">
              <span className="kicker-line" aria-hidden="true" />
              <span>Capabilities</span>
            </div>
            <h2 className="section-title section-title--left">
              Full-Spectrum <span className="text-electric">Services</span>
            </h2>
          </div>
          <p className="body-muted section-split-desc">
            From interactive 3D frontends and brand systems to AI workflows, every
            discipline works in sync under one roof.
          </p>
        </div>

        <div className="services-showcase reveal">
          <div className="services-tabs" role="tablist" aria-label="Service categories">
            {detailedServices.map((service, index) => {
              const Icon = service.icon;
              const isSelected = index === activeIndex;
              return (
                <button
                  key={service.number}
                  type="button"
                  role="tab"
                  aria-selected={isSelected}
                  className={`service-tab ${isSelected ? 'service-tab--active' : ''}`}
                  onClick={() => setActiveIndex(index)}
                >
                  <span className="service-tab-num">{service.number}</span>
                  <span className="service-tab-icon">
                    <Icon size={20} strokeWidth={1.8} />
                  </span>
                  <span className="service-tab-info">
                    <strong>{service.title}</strong>
                    <small>{service.subtitle}</small>
                  </span>
                  <ArrowUpRight size={16} className="service-tab-arrow" />
                </button>
              );
            })}
          </div>

          <div className="service-detail-panel" role="tabpanel">
            <div className="service-detail-glow" aria-hidden="true" />
            <div className="service-detail-top">
              <span className="service-detail-badge">
                <ActiveIcon size={26} strokeWidth={1.8} />
              </span>
              <span className="service-detail-index">SERVICE // {active.number}</span>
            </div>

            <h3>{active.title}</h3>
            <p className="service-detail-subtitle">{active.subtitle}</p>
            <p className="service-detail-desc">{active.description}</p>

            <ul className="service-capabilities">
              {active.capabilities.map((item) => (
                <li key={item}>
                  <CheckCircle2 size={16} className="text-electric" />
                  <span>{item}</span>
                </li>
              ))}
            </ul>

            <a href="#contact" className="btn btn--primary btn--inline">
              <span>Start This Project</span>
              <ArrowUpRight size={16} />
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}
