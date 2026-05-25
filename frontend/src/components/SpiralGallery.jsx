import React, { useState } from 'react';
import { playHover, playClick } from '../utils/soundEngine';
import { ShoppingCart, Star, Sparkles, Box, ShieldCheck, Heart } from 'lucide-react';

const FEATURED_ITEMS = [
  {
    id: 'f1',
    name: 'Aura Glass Core',
    desc: 'High-index silicate glass with optical coating.',
    price: '$249.00',
    icon: Sparkles,
    badge: 'Flagship',
    color: 'var(--primary-color)',
    tilt: '-8deg',
    scale: 0.95,
    x: '-18%',
    y: '-10px',
    z: '2'
  },
  {
    id: 'f2',
    name: 'Cyber Frame',
    desc: 'Anodized titanium chassis with neon accents.',
    price: '$399.00',
    icon: Box,
    badge: 'Popular',
    color: '#ff007f',
    tilt: '5deg',
    scale: 1.02,
    x: '8%',
    y: '20px',
    z: '4'
  },
  {
    id: 'f3',
    name: 'Obsidian Node',
    desc: 'Vapor-chamber liquid cooling carbon node.',
    price: '$189.00',
    icon: ShieldCheck,
    badge: 'Limited',
    color: '#64748b',
    tilt: '-4deg',
    scale: 0.98,
    x: '35%',
    y: '-15px',
    z: '3'
  },
  {
    id: 'f4',
    name: 'Retro Cell',
    desc: 'Vintage warm CRT emitting transistor pack.',
    price: '$149.00',
    icon: Star,
    badge: 'Retro',
    color: '#d97706',
    tilt: '8deg',
    scale: 0.92,
    x: '62%',
    y: '30px',
    z: '1'
  }
];

function SpiralGallery() {
  const [hoveredId, setHoveredId] = useState(null);

  const handleCardMouseEnter = (id) => {
    setHoveredId(id);
    playHover();
  };

  const handleCardMouseLeave = () => {
    setHoveredId(null);
  };

  return (
    <div className="spiral-section">
      <div className="spiral-header">
        <h2 className="spiral-title">Featured Works Deck</h2>
        <p className="spiral-subtitle">
          Hover over the floating deck to trigger hyper-elastic 3D offsets and programmatically synthesized audio feedback.
        </p>
      </div>

      <div className="spiral-viewport">
        <div className={`spiral-deck ${hoveredId ? 'deck-expanded' : ''}`}>
          {FEATURED_ITEMS.map((item, index) => {
            const IconComponent = item.icon;
            const isHovered = hoveredId === item.id;
            
            // Dynamic 3D transform calculations
            let transformStyle = '';
            if (hoveredId) {
              // Expand the spiral stack outward dramatically
              const shift = index - 1.5;
              transformStyle = `translateX(${parseFloat(item.x) + (shift * 25)}px) translateY(${parseFloat(item.y) + (shift * 10)}px) translateZ(${isHovered ? 80 : 0}px) rotate(${isHovered ? '0deg' : item.tilt}) scale(${isHovered ? 1.08 : item.scale})`;
            } else {
              // Compact floating spiral stack
              transformStyle = `translateX(${item.x}) translateY(${item.y}) rotate(${item.tilt}) scale(${item.scale})`;
            }

            return (
              <div
                key={item.id}
                className={`spiral-card ${isHovered ? 'card-focused' : ''}`}
                style={{
                  transform: transformStyle,
                  zIndex: isHovered ? 10 : item.z,
                  borderColor: isHovered ? item.color : 'var(--glass-border)'
                }}
                onMouseEnter={() => handleCardMouseEnter(item.id)}
                onMouseLeave={handleCardMouseLeave}
                onClick={playClick}
              >
                <div className="spiral-card-glow" style={{ background: `radial-gradient(circle, ${item.color}15 0%, transparent 70%)` }} />
                
                <div className="spiral-card-header">
                  <span className="spiral-card-badge" style={{ backgroundColor: `${item.color}15`, color: item.color }}>
                    {item.badge}
                  </span>
                  <button className="spiral-heart-btn" onClick={(e) => { e.stopPropagation(); playClick(); }}>
                    <Heart size={14} />
                  </button>
                </div>

                <div className="spiral-card-icon-wrapper" style={{ color: item.color, backgroundColor: `${item.color}08` }}>
                  <IconComponent size={24} />
                </div>

                <div className="spiral-card-body">
                  <h4 className="spiral-card-name">{item.name}</h4>
                  <p className="spiral-card-desc">{item.desc}</p>
                </div>

                <div className="spiral-card-footer">
                  <span className="spiral-card-price">{item.price}</span>
                  <button className="spiral-buy-btn" onClick={(e) => { e.stopPropagation(); playClick(); }}>
                    <ShoppingCart size={14} />
                  </button>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </div>
  );
}

export default SpiralGallery;
