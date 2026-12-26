import React, { useEffect, useRef, useCallback } from 'react';
import { X, ChevronLeft, ChevronRight, MapPin, Layers, Sparkles, CheckCircle2, ArrowRight } from 'lucide-react';
import './LightboxModal.css';

export default function LightboxModal({ activeItem, items = [], onClose, onNavigate, onOpenQuote }) {
  const thumbRowRef = useRef(null);
  const currentIndex = activeItem ? items.findIndex((i) => i.id === activeItem.id) : -1;

  const handlePrev = useCallback(() => {
    if (!items.length) return;
    if (currentIndex > 0) {
      onNavigate(items[currentIndex - 1]);
    } else {
      onNavigate(items[items.length - 1]);
    }
  }, [currentIndex, items, onNavigate]);

  const handleNext = useCallback(() => {
    if (!items.length) return;
    if (currentIndex < items.length - 1) {
      onNavigate(items[currentIndex + 1]);
    } else {
      onNavigate(items[0]);
    }
  }, [currentIndex, items, onNavigate]);

  useEffect(() => {
    if (!activeItem) return undefined;

    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';

    const handleKeyDown = (e) => {
      if (e.key === 'Escape') onClose();
      if (e.key === 'ArrowLeft') handlePrev();
      if (e.key === 'ArrowRight') handleNext();
    };

    window.addEventListener('keydown', handleKeyDown);
    return () => {
      document.body.style.overflow = prevOverflow;
      window.removeEventListener('keydown', handleKeyDown);
    };
  }, [activeItem, onClose, handlePrev, handleNext]);

  useEffect(() => {
    if (!activeItem || !thumbRowRef.current) return;
    const activeThumb = thumbRowRef.current.querySelector('.thumb-item.active');
    if (activeThumb) {
      activeThumb.scrollIntoView({ behavior: 'smooth', inline: 'center', block: 'nearest' });
    }
  }, [activeItem]);

  if (!activeItem) return null;

  const isGalleryPhoto = Boolean(activeItem.src && !activeItem.img);

  const highlights = [
    'Custom modular kitchen',
    'Full-height wardrobes',
    'Contemporary TV unit',
    'Warm ambient lighting',
    'Custom storage',
    'Feature walls',
    'Space-efficient furniture'
  ];

  return (
    <div className="lightbox-backdrop" onClick={onClose}>
      <div
        className={`lightbox-modal-card ${isGalleryPhoto ? 'gallery-lightbox-card' : ''}`}
        onClick={(e) => e.stopPropagation()}
        role="dialog"
        aria-modal="true"
        aria-label={activeItem.name || activeItem.title || 'Project preview'}
      >
        <button className="lightbox-close" onClick={onClose} aria-label="Close project details">
          <X size={22} />
        </button>

        {isGalleryPhoto ? (
          <div className="gallery-lightbox-layout">
            <div className="lightbox-main-img-wrap gallery-main-img-wrap">
              <img
                src={activeItem.src}
                alt={activeItem.title}
                className="lightbox-main-img"
              />

              <button className="lightbox-nav nav-prev" onClick={handlePrev} aria-label="Previous photo">
                <ChevronLeft size={24} />
              </button>

              <button className="lightbox-nav nav-next" onClick={handleNext} aria-label="Next photo">
                <ChevronRight size={24} />
              </button>

              <span className="lightbox-counter-pill">
                {currentIndex + 1} / {items.length}
              </span>
            </div>

            <div className="gallery-lightbox-footer">
              <div className="gallery-lightbox-meta">
                <div className="gallery-lightbox-tags">
                  {activeItem.category && (
                    <span className="gallery-meta-badge">{activeItem.category}</span>
                  )}
                  {activeItem.typeTag && (
                    <span className="gallery-meta-type">{activeItem.typeTag}</span>
                  )}
                </div>
                <h2 className="gallery-lightbox-title">{activeItem.title}</h2>
                {activeItem.description && (
                  <p className="gallery-lightbox-desc">{activeItem.description}</p>
                )}
              </div>

              <button
                className="btn-gold-filled"
                onClick={() => {
                  onClose();
                  if (onOpenQuote) onOpenQuote(`Inquire About ${activeItem.title}`);
                }}
              >
                <span>START YOUR PROJECT</span>
                <ArrowRight size={15} />
              </button>
            </div>

            <div className="lightbox-thumbnails-row" ref={thumbRowRef}>
              {items.map((item) => (
                <div
                  key={item.id}
                  className={`thumb-item ${activeItem.id === item.id ? 'active' : ''}`}
                  onClick={() => onNavigate(item)}
                >
                  <img src={item.img || item.src} alt={item.name || item.title} loading="lazy" />
                </div>
              ))}
            </div>
          </div>
        ) : (
        /* Modal Main Body Grid */
        <div className="lightbox-body-grid">
          {/* Left Large Project Image & Gallery Controls */}
          <div className="lightbox-gallery-side">
            <div className="lightbox-main-img-wrap">
              <img 
                src={activeItem.img || activeItem.src} 
                alt={activeItem.name || activeItem.title} 
                className="lightbox-main-img" 
              />

              <button className="lightbox-nav nav-prev" onClick={handlePrev} aria-label="Previous project">
                <ChevronLeft size={22} />
              </button>

              <button className="lightbox-nav nav-next" onClick={handleNext} aria-label="Next project">
                <ChevronRight size={22} />
              </button>

              <span className="lightbox-counter-pill">
                {currentIndex + 1} / {items.length}
              </span>
            </div>

            {/* Gallery Thumbnails */}
            <div className="lightbox-thumbnails-row" ref={thumbRowRef}>
              {items.map((item) => (
                <div 
                  key={item.id}
                  className={`thumb-item ${activeItem.id === item.id ? 'active' : ''}`}
                  onClick={() => onNavigate(item)}
                >
                  <img src={item.img || item.src} alt={item.name || item.title} loading="lazy" />
                </div>
              ))}
            </div>
          </div>

          {/* Right Details Panel */}
          <div className="lightbox-details-side">
            <div className="project-badge-tag">
              <Sparkles size={14} className="gold-sparkle-icon" />
              <span>PROJECT SPECIFICATIONS</span>
            </div>

            <h2 className="project-detail-title">
              {activeItem.name || activeItem.title || 'Contemporary Residence'}
            </h2>

            {/* Meta Attributes Table Grid */}
            <div className="project-meta-grid">
              <div className="meta-item">
                <span className="meta-label">Location</span>
                <span className="meta-val">
                  <MapPin size={13} className="inline-gold-icon" />
                  {activeItem.location || 'Kerala'}
                </span>
              </div>

              <div className="meta-item">
                <span className="meta-label">Project Type</span>
                <span className="meta-val">
                  <Layers size={13} className="inline-gold-icon" />
                  {activeItem.type || activeItem.typeTag || activeItem.category || 'Residential Interior'}
                </span>
              </div>

              <div className="meta-item">
                <span className="meta-label">Design Style</span>
                <span className="meta-val">
                  <Sparkles size={13} className="inline-gold-icon" />
                  {activeItem.style || activeItem.badge || 'Contemporary Minimal'}
                </span>
              </div>
            </div>

            {/* Project Overview */}
            <div className="project-overview-block">
              <h4 className="overview-heading">Project Overview</h4>
              <p className="overview-text">
                {activeItem.overview || activeItem.description || 'This residence was designed around clean lines, warm finishes and efficient storage. The objective was to create a sophisticated yet comfortable home that works effortlessly for everyday living.'}
              </p>
            </div>

            {/* Design Highlights List */}
            <div className="project-highlights-block">
              <h4 className="overview-heading">Design Highlights</h4>
              <div className="highlights-pills-wrap">
                {highlights.map((h, i) => (
                  <div key={i} className="highlight-pill-item">
                    <CheckCircle2 size={13} className="pill-check-icon" />
                    <span>{h}</span>
                  </div>
                ))}
              </div>
            </div>

            {/* Bottom CTA Card */}
            <div className="project-cta-banner">
              <div className="cta-banner-text">
                <span className="cta-question">Want a similar space?</span>
                <p className="cta-sub">Let's discuss bringing your vision to life.</p>
              </div>

              <button 
                className="btn-gold-filled"
                onClick={() => {
                  onClose();
                  if (onOpenQuote) onOpenQuote("Start Your Project");
                }}
              >
                <span>START YOUR PROJECT</span>
                <ArrowRight size={15} />
              </button>
            </div>
          </div>
        </div>
        )}
      </div>
    </div>
  );
}
