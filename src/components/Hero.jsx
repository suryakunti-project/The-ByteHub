import { ArrowUpRight, Play } from 'lucide-react';
import { trustedCompanies } from '../data/siteData.js';
import ByteHub3DScene from './ByteHub3DScene.jsx';

export default function Hero({ onNavigate }) {
  const openWorkPage = (e) => {
    if (!onNavigate) return;
    e.preventDefault();
    onNavigate('/work');
  };

  return (
    <section className="hero" id="home">
      {/* Cinematic futuristic dark background layers */}
      <div className="hero-bg-atmosphere" aria-hidden="true" />
      <div className="hero-bg-arcs" aria-hidden="true">
        <span className="hero-arc hero-arc--one" />
        <span className="hero-arc hero-arc--two" />
      </div>
      <div className="hero-bg-grid" aria-hidden="true" />
      <div className="hero-floor-perspective" aria-hidden="true" />
      <div className="hero-ambient-glow hero-ambient-glow--right" aria-hidden="true" />
      <div className="hero-ambient-glow hero-ambient-glow--left" aria-hidden="true" />

      {/* Subtle floating blue particles */}
      <div className="hero-particles" aria-hidden="true">
        {Array.from({ length: 28 }, (_, i) => (
          <span
            key={i}
            className="hero-particle"
            style={{
              left: `${(i * 3.7 + 4) % 96}%`,
              top: `${(i * 11.3 + 8) % 86}%`,
              width: `${(i % 3) + 1.5}px`,
              height: `${(i % 3) + 1.5}px`,
              animationDelay: `${-(i * 0.45)}s`,
              animationDuration: `${4.5 + (i % 5) * 1.1}s`,
            }}
          />
        ))}
      </div>

      {/* Main two-column hero grid */}
      <div className="hero-container">
        <div className="hero-content reveal is-visible">
          <div className="hero-badge">
            <span className="hero-badge-dot" aria-hidden="true" />
            <span>A Group of Creative Minds</span>
          </div>

          <h1 className="hero-title">
            The <span className="text-electric">Byte</span>Hub
          </h1>

          <h2 className="hero-subtitle">
            Ideas Into <span className="text-electric">Innovation.</span>
          </h2>

          <p className="hero-description">
            We are a next-generation tech company, building creative solutions
            for a smarter, digital tomorrow.
          </p>

          <div className="hero-actions">
            <a href="/work" className="btn btn--primary" onClick={openWorkPage}>
              <span>Explore Our Work</span>
              <ArrowUpRight size={17} strokeWidth={2.1} />
            </a>
            <a href="#about" className="btn btn--secondary">
              <span>Learn More</span>
              <span className="btn-play-icon" aria-hidden="true">
                <Play size={10} fill="currentColor" strokeWidth={0} />
              </span>
            </a>
          </div>

          <div className="hero-trusted" aria-label="Trusted By Innovators">
            <span className="hero-trusted-label">Trusted By Innovators</span>
            <span className="hero-trusted-rule" aria-hidden="true" />
            <ul className="hero-trusted-list">
              {trustedCompanies.map((company) => (
                <li key={company} className={`trusted-logo trusted-logo--${company.toLowerCase()}`}>
                  {company === 'Meta' && (
                    <svg viewBox="0 0 24 14" width="18" height="11" fill="none" aria-hidden="true">
                      <path
                        d="M2.5 10.5C2.5 6.4 4.9 3 7.7 3C9.6 3 11 4.6 12 7C13 4.6 14.4 3 16.3 3C19.1 3 21.5 6.4 21.5 10.5C21.5 12.1 20.5 13 19 13C17 13 15.1 10.6 12 7C8.9 10.6 7 13 5 13C3.5 13 2.5 12.1 2.5 10.5Z"
                        stroke="currentColor"
                        strokeWidth="1.9"
                        strokeLinecap="round"
                        strokeLinejoin="round"
                      />
                    </svg>
                  )}
                  {company === 'Microsoft' && (
                    <svg viewBox="0 0 14 14" width="12" height="12" fill="currentColor" aria-hidden="true">
                      <rect x="0" y="0" width="6.2" height="6.2" rx="0.5" />
                      <rect x="7.8" y="0" width="6.2" height="6.2" rx="0.5" />
                      <rect x="0" y="7.8" width="6.2" height="6.2" rx="0.5" />
                      <rect x="7.8" y="7.8" width="6.2" height="6.2" rx="0.5" />
                    </svg>
                  )}
                  {company === 'NVIDIA' && (
                    <svg viewBox="0 0 16 12" width="14" height="10" fill="none" aria-hidden="true">
                      <path
                        d="M1.5 6C3.3 2.9 6.5 1.5 10 2.1C12.1 2.5 13.7 3.8 14.5 6C12.7 9.1 9.5 10.5 6 9.9C3.9 9.5 2.3 8.2 1.5 6Z"
                        stroke="currentColor"
                        strokeWidth="1.4"
                      />
                      <circle cx="8" cy="6" r="1.8" fill="currentColor" />
                    </svg>
                  )}
                  <span>{company}</span>
                </li>
              ))}
            </ul>
          </div>
        </div>

        {/* Right Side: Signature 3D ByteHub Logo Installation */}
        <div className="hero-visual">
          <ByteHub3DScene />
        </div>
      </div>

      {/* Decorative side rail */}
      <div className="hero-side-rail" aria-hidden="true">
        <span className="rail-dot rail-dot--active" />
        <span className="rail-dot" />
        <span className="rail-dot" />
        <span className="rail-dot" />
      </div>
    </section>
  );
}
