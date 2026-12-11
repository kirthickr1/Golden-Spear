import React from 'react';
import { Phone, Mail, MapPin, Linkedin, Instagram, Youtube, Globe } from 'lucide-react';
import { COMPANY_INFO, CONTACT_INFO, NAV_LINKS, SERVICES, SOCIAL_LINKS } from '../data/siteData';
import { Logo } from './Logo';
import './Footer.css';

const SOCIAL_ICONS = {
  linkedin: Linkedin,
  instagram: Instagram,
  youtube: Youtube,
  twitter: Globe,
};

export function Footer({ onSelectService }) {
  const year = new Date().getFullYear();

  const handleServiceLink = (title) => {
    if (onSelectService) {
      onSelectService(title);
    }
  };

  return (
    <footer className="footer">
      <div className="container footer__grid">
        <div className="footer__brand">
          <Logo size="lg" />
          <p className="footer__desc">{COMPANY_INFO.shortDescription}</p>
          <div className="footer__socials" aria-label="Social Media">
            {SOCIAL_LINKS.map((item) => {
              const Icon = SOCIAL_ICONS[item.id] || Globe;
              return (
                <a
                  key={item.name}
                  href={item.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label={item.name}
                  className="footer__social-btn"
                >
                  <Icon size={17} />
                </a>
              );
            })}
          </div>
        </div>

        <div className="footer__col">
          <h4 className="footer__heading">Quick Navigation</h4>
          <ul className="footer__list">
            {NAV_LINKS.map((link) => (
              <li key={link.href}>
                <a href={link.href} className="footer__link">
                  {link.label}
                </a>
              </li>
            ))}
          </ul>
        </div>

        <div className="footer__col">
          <h4 className="footer__heading">Our Services</h4>
          <ul className="footer__list">
            {SERVICES.map((srv) => (
              <li key={srv.id}>
                <a
                  href="#contact"
                  className="footer__link"
                  onClick={() => handleServiceLink(srv.title)}
                >
                  {srv.title}
                </a>
              </li>
            ))}
          </ul>
        </div>

        <div className="footer__col">
          <h4 className="footer__heading">Contact Information</h4>
          <ul className="footer__contact-list">
            <li>
              <Phone size={15} className="footer__contact-icon" />
              <a href={CONTACT_INFO.phoneHref} className="footer__link">
                {CONTACT_INFO.phoneDisplay}
              </a>
            </li>
            <li>
              <Mail size={15} className="footer__contact-icon" />
              <a href={CONTACT_INFO.emailHref} className="footer__link">
                {CONTACT_INFO.email}
              </a>
            </li>
            <li>
              <MapPin size={15} className="footer__contact-icon" />
              <span className="footer__address">
                {CONTACT_INFO.addressLine1}, {CONTACT_INFO.addressLine2}
              </span>
            </li>
          </ul>
        </div>
      </div>

      <div className="footer__bottom">
        <div className="container footer__bottom-inner">
          <p className="footer__copy">
            &copy; {year} {COMPANY_INFO.name}. All rights reserved. Precision CNC &amp; VMC
            Manufacturing.
          </p>
          <p className="footer__spec">{COMPANY_INFO.certification}</p>
        </div>
      </div>
    </footer>
  );
}
