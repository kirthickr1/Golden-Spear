import React from 'react';
import {
  Crosshair,
  ShieldCheck,
  Cpu,
  Users,
  Timer,
  BadgeDollarSign,
  Handshake,
} from 'lucide-react';
import { WHY_CHOOSE_US } from '../data/siteData';
import './WhyChooseUs.css';

const WHY_ICONS = [
  Crosshair,
  ShieldCheck,
  Cpu,
  Users,
  Timer,
  BadgeDollarSign,
  Handshake,
];

export function WhyChooseUs() {
  return (
    <section id="why-us" className="section machined-grid-bg">
      <div className="container">
        <div className="section-header section-header--center reveal">
          <span className="eyebrow">The Golden Spear Standard</span>
          <h2 className="section-title">
            Why Industry Leaders <span className="text-gold">Choose Us</span>
          </h2>
          <p className="section-subtitle">
            Seven engineering commitments that protect your component tolerances, unit economics,
            and production schedules.
          </p>
        </div>

        <div className="why__grid">
          {WHY_CHOOSE_US.map((item, index) => {
            const Icon = WHY_ICONS[index % WHY_ICONS.length];
            return (
              <article key={item.id} className="why-card reveal">
                <div className="why-card__top">
                  <span className="why-card__icon">
                    <Icon size={20} />
                  </span>
                  <span className="why-card__metric">{item.metric}</span>
                </div>

                <div className="why-card__body">
                  <span className="why-card__num">{item.number}</span>
                  <h3 className="why-card__title">{item.title}</h3>
                  <p className="why-card__desc">{item.description}</p>
                </div>
              </article>
            );
          })}
        </div>
      </div>
    </section>
  );
}
