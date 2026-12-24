import { visionPillars, visionRoadmap } from '../data/siteData.js';

export default function Vision() {
  return (
    <section className="vision-section section" id="vision">
      <div className="vision-bg-glow" aria-hidden="true" />
      <div className="vision-bg-grid" aria-hidden="true" />

      <div className="section-container">
        <div className="section-header section-header--center reveal">
          <div className="section-kicker section-kicker--center">
            <span className="kicker-line" aria-hidden="true" />
            <span>Our Vision</span>
            <span className="kicker-line" aria-hidden="true" />
          </div>
          <h2 className="section-title vision-title">
            Shaping a Smarter, <span className="text-electric">Digital Tomorrow.</span>
          </h2>
          <p className="section-subtitle">
            Our mission is to transform bold ideas into intelligent, human-centered
            technology that inspires progress and elevates every digital touchpoint.
          </p>
        </div>

        <div className="vision-pillars">
          {visionPillars.map((pillar, index) => {
            const Icon = pillar.icon;
            return (
              <div
                key={pillar.number}
                className="vision-pillar-card reveal"
                style={{ '--delay': `${index * 80}ms` }}
              >
                <div className="vision-pillar-top">
                  <span className="vision-pillar-icon">
                    <Icon size={22} strokeWidth={1.8} />
                  </span>
                  <span className="vision-pillar-num">{pillar.number}</span>
                </div>
                <h3>{pillar.title}</h3>
                <p>{pillar.text}</p>
              </div>
            );
          })}
        </div>

        <div className="vision-roadmap reveal">
          {visionRoadmap.map((step) => {
            const Icon = step.icon;
            return (
              <div key={step.phase} className="roadmap-item">
                <div className="roadmap-head">
                  <span className="roadmap-phase">{step.phase}</span>
                  <Icon size={15} className="text-electric" />
                </div>
                <h4>{step.title}</h4>
                <p>{step.detail}</p>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
