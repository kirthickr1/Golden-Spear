import React, { useEffect, useState } from 'react';
import { Maximize2, X, ArrowUpRight } from 'lucide-react';
import { GALLERY_CATEGORIES, GALLERY_ITEMS } from '../data/siteData';
import './Gallery.css';

export function Gallery({ onEnquireItem }) {
  const [activeCategory, setActiveCategory] = useState('All');
  const [selectedItem, setSelectedItem] = useState(null);

  const filteredItems =
    activeCategory === 'All'
      ? GALLERY_ITEMS
      : GALLERY_ITEMS.filter((item) => item.category === activeCategory);

  useEffect(() => {
    const onKeyDown = (e) => {
      if (e.key === 'Escape') setSelectedItem(null);
    };
    if (selectedItem) {
      window.addEventListener('keydown', onKeyDown);
      document.body.style.overflow = 'hidden';
    }
    return () => {
      window.removeEventListener('keydown', onKeyDown);
      document.body.style.overflow = '';
    };
  }, [selectedItem]);

  const handleModalEnquire = (item) => {
    setSelectedItem(null);
    if (onEnquireItem) {
      onEnquireItem(item.title);
    }
    const contactEl = document.getElementById('contact');
    if (contactEl) {
      contactEl.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <section id="gallery" className="section section--surface">
      <div className="container">
        <div className="section-header section-header--center reveal">
          <span className="eyebrow">Products &amp; Precision Gallery</span>
          <h2 className="section-title">
            Engineered <span className="text-gold">Components &amp; Craftsmanship</span>
          </h2>
          <p className="section-subtitle">
            Explore our CNC-turned shafts, VMC-milled housings, industrial machine parts, and
            live precision machining operations.
          </p>
        </div>

        <div className="gallery__filters reveal" role="tablist" aria-label="Gallery categories">
          {GALLERY_CATEGORIES.map((category) => (
            <button
              key={category}
              type="button"
              role="tab"
              aria-selected={activeCategory === category}
              className={`gallery__filter-btn ${activeCategory === category ? 'is-active' : ''}`}
              onClick={() => setActiveCategory(category)}
            >
              {category}
            </button>
          ))}
        </div>

        <div className="gallery__grid">
          {filteredItems.map((item) => (
            <article
              key={item.id}
              className="gallery-card"
              onClick={() => setSelectedItem(item)}
              tabIndex={0}
              role="button"
              aria-label={`View details for ${item.title}`}
              onKeyDown={(e) => {
                if (e.key === 'Enter' || e.key === ' ') {
                  e.preventDefault();
                  setSelectedItem(item);
                }
              }}
            >
              <div className="gallery-card__media">
                <img
                  src={item.image}
                  alt={item.title}
                  className="gallery-card__img"
                  loading="lazy"
                />
                <div className="gallery-card__overlay">
                  <span className="gallery-card__zoom">
                    <Maximize2 size={16} />
                    Inspect Part
                  </span>
                </div>
                <span className="gallery-card__badge">{item.tolerance}</span>
              </div>

              <div className="gallery-card__content">
                <span className="gallery-card__category">{item.category}</span>
                <h3 className="gallery-card__title">{item.title}</h3>
                <p className="gallery-card__material">{item.material}</p>
              </div>
            </article>
          ))}
        </div>
      </div>

      {selectedItem && (
        <div
          className="gallery-modal"
          role="dialog"
          aria-modal="true"
          aria-labelledby="gallery-modal-title"
          onClick={() => setSelectedItem(null)}
        >
          <div className="gallery-modal__panel" onClick={(e) => e.stopPropagation()}>
            <button
              type="button"
              className="gallery-modal__close"
              aria-label="Close modal"
              onClick={() => setSelectedItem(null)}
            >
              <X size={20} />
            </button>

            <div className="gallery-modal__media">
              <img src={selectedItem.image} alt={selectedItem.title} />
            </div>

            <div className="gallery-modal__info">
              <span className="gallery-card__category">{selectedItem.category}</span>
              <h3 id="gallery-modal-title" className="gallery-modal__title">
                {selectedItem.title}
              </h3>
              <p className="gallery-modal__desc">{selectedItem.description}</p>

              <div className="gallery-modal__meta">
                <div>
                  <span className="gallery-modal__meta-label">Material / Setup</span>
                  <span className="gallery-modal__meta-value">{selectedItem.material}</span>
                </div>
                <div>
                  <span className="gallery-modal__meta-label">Achieved Tolerance</span>
                  <span className="gallery-modal__meta-value">{selectedItem.tolerance}</span>
                </div>
              </div>

              <button
                type="button"
                className="btn btn-gold"
                onClick={() => handleModalEnquire(selectedItem)}
              >
                Request Quote for Similar Part
                <ArrowUpRight size={17} />
              </button>
            </div>
          </div>
        </div>
      )}
    </section>
  );
}
