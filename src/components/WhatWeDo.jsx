import { ArrowRight } from 'lucide-react';
import { whatWeDoCards } from '../data/siteData.js';

export default function WhatWeDo() {
  return (
    <section className="what-we-do section" id="what-we-do">
      <div className="section-container">
        <div className="section-header section-header--center reveal">
          <div className="section-kicker section-kicker--center">
            <span className="kicker-line" aria-hidden="true" />
            <span>Our Services</span>
            <span className="kicker-line" aria-hidden="true" />
          </div>
          <h2 className="section-title">
            What We <span className="text-electric">Do</span>
          </h2>
          <p className="section-subtitle">
            Comprehensive digital solutions to help you grow and succeed.
          </p>
        </div>

        <div className="services-strip">
          {whatWeDoCards.map((card, index) => {
            const Icon = card.icon;
            return (
              <a
                key={card.number}
                href={card.href}
                className="service-glass-card reveal"
                style={{ '--delay': `${index * 70}ms` }}
              >
                <div className="service-card-glow" aria-hidden="true" />
                <div className="service-card-head">
                  <span className="service-card-icon">
                    <Icon size={28} strokeWidth={1.9} />
                  </span>
                  <span className="service-card-number">{card.number}</span>
                </div>

                <div className="service-card-body">
                  <h3>{card.title}</h3>
                  <p>{card.description}</p>
                </div>

                <span className="service-card-arrow" aria-label={`Explore ${card.title}`}>
                  <ArrowRight size={16} strokeWidth={2.2} />
                </span>
              </a>
            );
          })}
        </div>
      </div>
    </section>
  );
}
