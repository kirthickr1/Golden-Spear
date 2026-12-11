import React from 'react';
import { Award, CheckCircle2, Clock, Layers } from 'lucide-react';
import { ABOUT_HIGHLIGHTS, COMPANY_INFO } from '../data/siteData';
import './About.css';

const ICONS = [Layers, CheckCircle2, Clock, Award];

export function About() {
  return (
    <section id="about" className="section section--surface">
      <div className="container about__grid">
        <div className="about__visual reveal">
          <div className="about__image-frame">
            <img
              src="/images/cnc-shopfloor.jpg"
              alt="GOLDEN SPEAR precision CNC machining facility interior"
              className="about__img"
              loading="lazy"
            />
            <div className="about__frame-corner about__frame-corner--tl" />
            <div className="about__frame-corner about__frame-corner--br" />
          </div>

          <div className="about__floating-card">
            <span className="about__floating-eyebrow">ESTABLISHED {COMPANY_INFO.established}</span>
            <p className="about__floating-title">{COMPANY_INFO.certification}</p>
            <p className="about__floating-sub">
              End-to-end CNC turning, VMC milling &amp; traceable metrology.
            </p>
          </div>
        </div>

        <div className="about__content reveal">
          <div className="section-header" style={{ marginBottom: '2rem' }}>
            <span className="eyebrow">About Golden Spear</span>
            <h2 className="section-title">
              Built on Micron Accuracy.{' '}
              <span className="text-gold">Trusted by Industry.</span>
            </h2>
            <p className="section-subtitle">
              GOLDEN SPEAR provides reliable and accurate CNC machining and industrial job work
              with an unwavering focus on quality, precision, customer satisfaction, and timely
              delivery. From rapid engineering prototypes to high-volume OEM component batches,
              our facility pairs modern multi-axis machinery with seasoned metallurgical expertise.
            </p>
          </div>

          <div className="about__pillars">
            {ABOUT_HIGHLIGHTS.map((item, idx) => {
              const Icon = ICONS[idx % ICONS.length];
              return (
                <article key={item.code} className="about__pillar-card">
                  <div className="about__pillar-head">
                    <span className="about__pillar-icon">
                      <Icon size={18} />
                    </span>
                    <span className="about__pillar-code">{item.code}</span>
                  </div>
                  <h3 className="about__pillar-title">{item.title}</h3>
                  <p className="about__pillar-text">{item.text}</p>
                </article>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}
