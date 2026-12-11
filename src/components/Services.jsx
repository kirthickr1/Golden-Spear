import React from 'react';
import { ArrowUpRight } from 'lucide-react';
import { SERVICES } from '../data/siteData';
import './Services.css';

export function Services({ onSelectService }) {
  const handleQuoteClick = (serviceTitle) => {
    if (onSelectService) {
      onSelectService(serviceTitle);
    }
    const contactEl = document.getElementById('contact');
    if (contactEl) {
      contactEl.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <section id="services" className="section machined-grid-bg">
      <div className="container">
        <div className="section-header section-header--center reveal">
          <span className="eyebrow">Core Capabilities</span>
          <h2 className="section-title">
            Our <span className="text-gold">Precision Services</span>
          </h2>
          <p className="section-subtitle">
            Comprehensive CNC turning, VMC milling, fabrication, and turnkey industrial job work
            engineered to strict international dimensional standards.
          </p>
        </div>

        <div className="services__grid">
          {SERVICES.map((service) => (
            <article key={service.id} className="service-card reveal">
              <div className="service-card__media">
                <img
                  src={service.image}
                  alt={service.title}
                  className="service-card__img"
                  loading="lazy"
                />
                <div className="service-card__media-overlay" />
                <span className="service-card__code">{service.code}</span>
              </div>

              <div className="service-card__body">
                <div className="service-card__specs">
                  <span className="service-card__spec-pill">{service.tolerance}</span>
                  <span className="service-card__spec-pill service-card__spec-pill--silver">
                    {service.capacity}
                  </span>
                </div>

                <h3 className="service-card__title">{service.title}</h3>
                <p className="service-card__desc">{service.description}</p>

                <button
                  type="button"
                  className="service-card__cta"
                  onClick={() => handleQuoteClick(service.title)}
                >
                  <span>Request Quote</span>
                  <ArrowUpRight size={16} />
                </button>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
