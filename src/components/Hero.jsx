import React from 'react';
import { ArrowRight, Compass, ShieldCheck, Crosshair } from 'lucide-react';
import { COMPANY_INFO, HERO_METRICS } from '../data/siteData';
import './Hero.css';

export function Hero() {
  return (
    <section id="home" className="hero">
      <div className="hero__media" aria-hidden="true">
        <img
          src="/images/hero-cnc-lathe.jpg"
          alt="CNC lathe turning machine machining a precision steel shaft at GOLDEN SPEAR"
          className="hero__bg-img"
        />
        <div className="hero__overlay" />
        <div className="hero__grid-overlay machined-grid-bg" />
      </div>

      <div className="container hero__container">
        <div className="hero__content">
          <div className="hero__badge-row">
            <span className="hero__brand-pill">
              <Crosshair size={14} />
              <span>{COMPANY_INFO.name}</span>
            </span>
            <span className="hero__spec-pill">
              <ShieldCheck size={14} />
              <span>{COMPANY_INFO.toleranceStandard}</span>
            </span>
          </div>

          <h1 className="hero__title">
            Precision Engineering.{' '}
            <span className="hero__title-accent">Powerful Performance.</span>
          </h1>

          <p className="hero__subtitle">{COMPANY_INFO.heroSubtitle}</p>

          <div className="hero__actions">
            <a href="#contact" className="btn btn-gold hero__btn">
              Get a Quote
              <ArrowRight size={18} />
            </a>
            <a href="#services" className="btn btn-silver hero__btn">
              <Compass size={18} />
              Explore Our Services
            </a>
          </div>
        </div>

        <div className="hero__telemetry">
          {HERO_METRICS.map((metric) => (
            <div key={metric.label} className="hero__metric-card">
              <span className="hero__metric-value">{metric.value}</span>
              <span className="hero__metric-label">{metric.label}</span>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
