import { ArrowUpRight, Sparkles } from 'lucide-react';
import { aboutStats } from '../data/siteData.js';
import ByteHubLogo from './ByteHubLogo.jsx';

export default function About() {
  return (
    <section className="about-section section" id="about">
      <div className="section-container about-grid">
        <div className="about-visual reveal">
          <div className="about-panel">
            <div className="about-panel-grid" aria-hidden="true" />
            <div className="about-panel-orb" aria-hidden="true" />
            <div className="about-panel-ring about-panel-ring--outer" aria-hidden="true" />
            <div className="about-panel-ring about-panel-ring--inner" aria-hidden="true" />

            <div className="about-panel-core">
              <ByteHubLogo size="lg" showText={false} href="#home" />
              <span className="about-core-label">THE BYTEHUB</span>
              <span className="about-core-tag">Ideas Into Innovation</span>
            </div>

            <div className="about-float-card">
              <Sparkles size={15} />
              <div>
                <strong>Creative Minds</strong>
                <span>Design · Code · AI</span>
              </div>
            </div>

            <span className="about-corner-meta">BH // STUDIO 2026</span>
          </div>
        </div>

        <div className="about-content reveal" style={{ '--delay': '120ms' }}>
          <div className="section-kicker">
            <span className="kicker-line" aria-hidden="true" />
            <span>About Us</span>
          </div>

          <h2 className="section-title section-title--left">
            Engineering Ideas Into <span className="text-electric">Digital Impact.</span>
          </h2>

          <p className="body-lead">
            The ByteHub is a next-generation technology collective built by designers,
            engineers, and strategists who believe remarkable products live at the
            intersection of craft and intelligence.
          </p>

          <p className="body-muted">
            We partner with startups, forward-thinking enterprises, and bold creators
            to turn ambitious concepts into scalable web platforms, unmistakable brand
            experiences, and practical AI solutions designed for a smarter tomorrow.
          </p>

          <div className="about-stats">
            {aboutStats.map((stat) => (
              <div key={stat.label} className="stat-glass">
                <strong>{stat.value}</strong>
                <span>{stat.label}</span>
              </div>
            ))}
          </div>

          <a href="#team" className="btn btn--secondary btn--inline">
            <span>Meet Our Team</span>
            <ArrowUpRight size={15} />
          </a>
        </div>
      </div>
    </section>
  );
}
