import { Github, Linkedin, Twitter } from 'lucide-react';
import { teamMembers } from '../data/siteData.js';

export default function Team() {
  return (
    <section className="team-section section" id="team">
      <div className="section-container">
        <div className="section-header section-header--center reveal">
          <div className="section-kicker section-kicker--center">
            <span className="kicker-line" aria-hidden="true" />
            <span>Our Team</span>
            <span className="kicker-line" aria-hidden="true" />
          </div>
          <h2 className="section-title">
            The Creative <span className="text-electric">Minds</span>
          </h2>
          <p className="section-subtitle">
            A tight-knit collective of engineers, designers, and innovators building
            digital products with precision.
          </p>
        </div>

        <div className="team-grid">
          {teamMembers.map((member, index) => (
            <article
              key={member.id}
              className="team-card reveal"
              style={{ '--delay': `${index * 75}ms` }}
            >
              <div className="team-avatar-wrap">
                <div className="team-avatar-ring" aria-hidden="true" />
                <div className="team-avatar">{member.initials}</div>
                <span className="team-index">{member.id}</span>
              </div>

              <h3>{member.name}</h3>
              <p className="team-role">{member.role}</p>
              <span className="team-specialty">{member.specialty}</span>
              <p className="team-bio">{member.bio}</p>

              <div className="team-socials">
                <a href="#contact" aria-label={`${member.name} on LinkedIn`}>
                  <Linkedin size={14} />
                </a>
                <a href="#contact" aria-label={`${member.name} on GitHub`}>
                  <Github size={14} />
                </a>
                <a href="#contact" aria-label={`${member.name} on X`}>
                  <Twitter size={14} />
                </a>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
