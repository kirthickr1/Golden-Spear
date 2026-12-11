import React from 'react';
import { MessageCircle } from 'lucide-react';
import { CONTACT_INFO } from '../data/siteData';
import './WhatsAppFloat.css';

export function WhatsAppFloat() {
  const href = `https://wa.me/${CONTACT_INFO.whatsappNumber}?text=${encodeURIComponent(
    CONTACT_INFO.whatsappPrefill
  )}`;

  return (
    <a
      href={href}
      target="_blank"
      rel="noopener noreferrer"
      className="wa-float"
      aria-label="Chat with GOLDEN SPEAR on WhatsApp"
    >
      <span className="wa-float__pulse" aria-hidden="true" />
      <MessageCircle size={22} />
      <span className="wa-float__label">WhatsApp Quote</span>
    </a>
  );
}
