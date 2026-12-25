import { Github, Linkedin, Twitter } from 'lucide-react';
import { teamMembers } from '../data/siteData.js';

function TeamMemberCard({ member, index }) {
  const socialLinks = [
    { key: 'linkedin', url: member.socials?.linkedin, label: 'LinkedIn', Icon: Linkedin },
    { key: 'github', url: member.socials?.github, label: 'GitHub', Icon: Github },
    { key: 'twitter', url: member.socials?.twitter, label: 'X', Icon: Twitter },
  ].filter((item) => Boolean(item.url && item.url.trim()));

  const hasRole = Boolean(member.role && member.role.trim());
  const responsibilities = Array.isArray(member.responsibilities)
    ? member.responsibilities.filter((item) => item && item.trim())
    : [];

  return (
    <article
      className="team-card reveal"
      style={{ '--delay': `${index * 75}ms` }}
    >
      <div className="team-photo-frame">
        <img
          src={member.photo}
          alt={member.name}
          className="team-photo"
          style={{ objectPosition: member.objectPosition || 'center top' }}
          loading="lazy"
          decoding="async"
          draggable="false"
        />
        <span className="team-index">{member.id}</span>
      </div>

      <div className="team-card-body">
        <h3 className="team-name">{member.name}</h3>
        {hasRole && <p className="team-role">{member.role}</p>}
        {responsibilities.length > 0 && (
          <ul className="team-responsibilities">
            {responsibilities.map((item) => (
              <li key={item}>
                <span className="team-resp-dot" aria-hidden="true" />
                <span>{item}</span>
              </li>
            ))}
          </ul>
        )}

        {socialLinks.length > 0 && (
          <div className="team-socials">
            {socialLinks.map(({ key, url, label, Icon }) => (
              <a
                key={key}
                href={url}
                target="_blank"
                rel="noreferrer"
                aria-label={`${member.name} on ${label}`}
              >
                <Icon size={14} />
              </a>
            ))}
          </div>
        )}
      </div>
    </article>
  );
}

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
            <TeamMemberCard key={member.id} member={member} index={index} />
          ))}
        </div>
      </div>
    </section>
  );
}
