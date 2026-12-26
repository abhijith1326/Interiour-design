import React, { useState, useEffect, useRef } from 'react';
import { 
  Sparkles, 
  Flame,
  Layers,
  ArrowUpRight
} from 'lucide-react';
import { GALLERY_CATEGORIES, GALLERY_ITEMS } from '../data/galleryData';
import './ProjectGallery.css';

export default function ProjectGallery({ onOpenLightbox }) {
  const [selectedCategory, setSelectedCategory] = useState('All');

  const reel1Ref = useRef(null);
  const reel2Ref = useRef(null);
  const animFrameId = useRef(null);
  const isPausedRef = useRef(false);

  // Filter items based on active category
  const filteredItems = selectedCategory === 'All'
    ? GALLERY_ITEMS
    : GALLERY_ITEMS.filter((item) => item.category === selectedCategory);

  // Split filtered items into 2 rows for dual auto-moving marquee rows
  const halfLength = Math.ceil(filteredItems.length / 2);
  const row1Items = filteredItems.slice(0, halfLength);
  const row2Items = filteredItems.slice(halfLength);

  // Auto-scroll loop effect for continuous smooth movement (runs only when 'All' category is active)
  useEffect(() => {
    const step = () => {
      if (selectedCategory === 'All' && !isPausedRef.current) {
        // Row 1 moves right-to-left
        if (reel1Ref.current) {
          reel1Ref.current.scrollLeft += 1.2;
          if (reel1Ref.current.scrollLeft >= (reel1Ref.current.scrollWidth - reel1Ref.current.clientWidth - 5)) {
            reel1Ref.current.scrollLeft = 0;
          }
        }

        // Row 2 moves left-to-right (opposite direction)
        if (reel2Ref.current) {
          if (reel2Ref.current.scrollLeft <= 0) {
            reel2Ref.current.scrollLeft = reel2Ref.current.scrollWidth - reel2Ref.current.clientWidth;
          } else {
            reel2Ref.current.scrollLeft -= 1.2;
          }
        }
      }
      animFrameId.current = requestAnimationFrame(step);
    };

    animFrameId.current = requestAnimationFrame(step);

    return () => {
      if (animFrameId.current) cancelAnimationFrame(animFrameId.current);
    };
  }, [filteredItems, selectedCategory]);

  const getCategoryCount = (cat) => {
    if (cat === 'All') return GALLERY_ITEMS.length;
    return GALLERY_ITEMS.filter(item => item.category === cat).length;
  };

  return (
    <section id="gallery" className="project-gallery-section">
      {/* Decorative Ambient Background Elements */}
      <div className="gallery-bg-glow glow-top-left"></div>
      <div className="gallery-bg-glow glow-bottom-right"></div>
      
      <div className="gallery-container">
        {/* Section Header */}
        <div className="gallery-header">
          <div className="gallery-badge-wrapper">
            <Sparkles size={16} className="sparkle-icon" />
            <span className="gallery-badge-text">AUTOMATED SHOWCASE</span>
          </div>

          <h2 className="gallery-title">
            Project <span className="title-highlight">Gallery</span>
          </h2>
          
          <p className="gallery-subtitle">
            Explore our curated catalog of {GALLERY_ITEMS.length} interior designs, including 
            unreleased site captures, 3D renders, and turnkey living spaces.
          </p>
        </div>

        {/* Category Filter Pills Bar */}
        <div className="gallery-filter-bar">
          <div className="category-pills-scroll">
            {GALLERY_CATEGORIES.map((category) => {
              const count = getCategoryCount(category);
              if (count === 0 && category !== 'All') return null;

              return (
                <button
                  key={category}
                  className={`category-pill ${selectedCategory === category ? 'active' : ''}`}
                  onClick={() => setSelectedCategory(category)}
                >
                  <span className="pill-name">{category}</span>
                  <span className="pill-count">{count}</span>
                </button>
              );
            })}
          </div>
        </div>

        {/* Display Content: Moving Marquee Reels for 'All', or Static Grid View for specific categories */}
        {selectedCategory === 'All' ? (
          <div
            className="gallery-marquee-container"
            onMouseEnter={() => { isPausedRef.current = true; }}
            onMouseLeave={() => { isPausedRef.current = false; }}
            onTouchStart={() => { isPausedRef.current = true; }}
            onTouchEnd={() => { isPausedRef.current = false; }}
          >
            {/* Row 1 - Moving Right to Left */}
            <div className="marquee-row-wrapper">
              <div className="marquee-row" ref={reel1Ref}>
                {row1Items.concat(row1Items).map((item, index) => (
                  <GalleryCard 
                    key={`r1-${item.id}-${index}`} 
                    item={item} 
                    onOpenLightbox={() => onOpenLightbox(item, filteredItems)} 
                  />
                ))}
              </div>
            </div>

            {/* Row 2 - Moving Left to Right */}
            {row2Items.length > 0 && (
              <div className="marquee-row-wrapper row-reverse">
                <div className="marquee-row" ref={reel2Ref}>
                  {row2Items.concat(row2Items).map((item, index) => (
                    <GalleryCard 
                      key={`r2-${item.id}-${index}`} 
                      item={item} 
                      onOpenLightbox={() => onOpenLightbox(item, filteredItems)} 
                    />
                  ))}
                </div>
              </div>
            )}
          </div>
        ) : (
          <div className="gallery-grid-view">
            {filteredItems.map((item) => (
              <GalleryCard 
                key={`grid-${item.id}`} 
                item={item} 
                onOpenLightbox={() => onOpenLightbox(item, filteredItems)} 
                isGrid={true}
              />
            ))}
          </div>
        )}

        {/* Gallery Footer Banner */}
        <div className="gallery-footer-info">
          <div className="info-stat-card">
            <Flame size={20} className="stat-icon-gold" />
            <div>
              <h4>{GALLERY_ITEMS.length}+ Curated Pictures</h4>
              <p>Including site captures, unreleased photos & 3D concepts</p>
            </div>
          </div>

          <div className="info-stat-card">
            <Layers size={20} className="stat-icon-gold" />
            <div>
              <h4>Interactive High-Res Lightbox</h4>
              <p>Click any photo to inspect high-definition details & specs</p>
            </div>
          </div>

          <div className="info-stat-card">
            <Sparkles size={20} className="stat-icon-gold" />
            <div>
              <h4>Automated Dynamic Motion</h4>
              <p>Hover to pause, customize speed, or switch layout view</p>
            </div>
          </div>
        </div>

      </div>
    </section>
  );
}

// Single Gallery Card Component
function GalleryCard({ item, onOpenLightbox, isGrid = false }) {
  const handleKeyDown = (e) => {
    if (e.key === 'Enter' || e.key === ' ') {
      e.preventDefault();
      onOpenLightbox();
    }
  };

  return (
    <div 
      className={`gallery-card ${isGrid ? 'grid-card' : 'marquee-card'}`}
      onClick={onOpenLightbox}
      onKeyDown={handleKeyDown}
      role="button"
      tabIndex={0}
      aria-label={`View ${item.title}`}
    >
      <div className="gallery-card-image-wrap">
        <img 
          src={item.src} 
          alt={item.title} 
          className="gallery-card-img" 
          loading="lazy"
        />

        {/* Top Badges & Hover Overlay (shown only in static grid view, not on moving pictures) */}
        {isGrid && (
          <>
            <div className="gallery-card-badges">
              {item.badge && (
                <span className={`card-badge ${item.isNew ? 'badge-new' : 'badge-standard'}`}>
                  {item.badge}
                </span>
              )}
              {item.category && (
                <span className="card-category-tag">
                  {item.category}
                </span>
              )}
            </div>

            <div className="gallery-card-overlay">
              <div className="overlay-top-meta">
                <span className="card-type-tag">{item.typeTag}</span>
              </div>

              <div className="overlay-bottom-meta">
                <h3 className="card-title">{item.title}</h3>
                {item.description && <p className="card-desc">{item.description}</p>}
                
                <button className="btn-expand-lightbox" aria-label="Open Fullscreen Lightbox">
                  <span>EXPLORE PHOTO</span>
                  <ArrowUpRight size={16} />
                </button>
              </div>
            </div>
          </>
        )}
      </div>
    </div>
  );
}
