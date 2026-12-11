import React from 'react';

export function Logo({ size = 'md' }) {
  const imgSize = size === 'lg' ? 60 : 46;

  return (
    <a href="#home" className="gs-logo" aria-label="GOLDEN SPEAR Home" style={{ display: 'inline-flex', alignItems: 'center', gap: '0.8rem' }}>
      <span
        style={{
          display: 'inline-flex',
          alignItems: 'center',
          justifyContent: 'center',
          width: `${imgSize}px`,
          height: `${imgSize}px`,
          borderRadius: '10px',
          overflow: 'hidden',
          background: '#000000',
          border: '1px solid rgba(212, 175, 55, 0.42)',
          boxShadow: '0 4px 16px rgba(212, 175, 55, 0.16)',
          flexShrink: 0,
        }}
      >
        <img
          src="/images/golden-spear-logo.jpg"
          alt="GOLDEN SPEAR Logo"
          width={imgSize}
          height={imgSize}
          style={{
            width: '100%',
            height: '100%',
            objectFit: 'contain',
            display: 'block',
          }}
        />
      </span>
      <span style={{ display: 'flex', flexDirection: 'column', lineHeight: 1.05 }}>
        <span
          style={{
            fontFamily: 'var(--font-display)',
            fontWeight: 700,
            fontSize: size === 'lg' ? '1.35rem' : '1.12rem',
            letterSpacing: '0.12em',
            background: 'linear-gradient(135deg, #FFFFFF 0%, #D4AF37 72%, #F5D87A 100%)',
            WebkitBackgroundClip: 'text',
            backgroundClip: 'text',
            color: 'transparent',
          }}
        >
          GOLDEN SPEAR
        </span>
        <span
          style={{
            fontFamily: 'var(--font-mono)',
            fontSize: '0.62rem',
            letterSpacing: '0.2em',
            color: 'var(--text-secondary)',
            textTransform: 'uppercase',
            marginTop: '3px',
          }}
        >
          Precision CNC Engineering
        </span>
      </span>
    </a>
  );
}
