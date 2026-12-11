import React from 'react';
import { Gauge } from 'lucide-react';
import { MACHINERY_FLEET } from '../data/siteData';
import './Machinery.css';

export function Machinery() {
  return (
    <section id="machinery" className="section section--surface">
      <div className="container">
        <div className="section-header section-header--center reveal">
          <span className="eyebrow">Shopfloor Infrastructure</span>
          <h2 className="section-title">
            Our <span className="text-gold">Machinery &amp; Equipment</span>
          </h2>
          <p className="section-subtitle">
            High-rigidity CNC turning centers, 3 &amp; 4-axis Vertical Machining Centers, and
            precision metrology instrumentation maintained for round-the-clock performance.
          </p>
        </div>

        <div className="machinery__list">
          {MACHINERY_FLEET.map((machine, index) => (
            <article
              key={machine.id}
              className={`machinery-row reveal ${index % 2 === 1 ? 'machinery-row--reverse' : ''}`}
            >
              <div className="machinery-row__media">
                <img
                  src={machine.image}
                  alt={machine.name}
                  className="machinery-row__img"
                  loading="lazy"
                />
                <span className="machinery-row__tag">{machine.tag}</span>
              </div>

              <div className="machinery-row__content">
                <div className="machinery-row__label">
                  <Gauge size={16} />
                  <span>FLEET SPECIFICATION // 0{index + 1}</span>
                </div>
                <h3 className="machinery-row__title">{machine.name}</h3>
                <p className="machinery-row__desc">{machine.description}</p>

                <div className="machinery-row__specs">
                  {machine.specs.map((spec) => (
                    <div key={spec.label} className="machinery-spec">
                      <span className="machinery-spec__label">{spec.label}</span>
                      <span className="machinery-spec__value">{spec.value}</span>
                    </div>
                  ))}
                </div>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
