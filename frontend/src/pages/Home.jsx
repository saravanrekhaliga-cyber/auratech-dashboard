import React from 'react';
import { Link } from 'react-router-dom';
import { Zap, Shield, Layout, ArrowRight, Sparkles } from 'lucide-react';
import Interactive3DOrb from '../components/Interactive3DOrb';
import SpiralGallery from '../components/SpiralGallery';
import { playHover, playClick } from '../utils/soundEngine';

function Home() {
  return (
    <div className="home-container">
      {/* 2-Column Hero Section */}
      <section className="hero-grid-section">
        <div className="hero-left">
          <div className="badge-pill" onMouseEnter={playHover}>
            <Sparkles size={14} className="badge-icon" />
            <span>Design-Driven WebGL Platform</span>
          </div>
          <h1 className="hero-title">
            Reimagining <span className="text-gradient">Interfaces</span>.
          </h1>
          <p className="hero-subtitle">
            Experience AuraTech: a state-of-the-art MERN ecosystem layered with fluid WebGL motion graphics, premium interactive theme controls, and real-time state synchronization.
          </p>
          <div className="hero-actions">
            <Link 
              to="/products" 
              className="hero-btn"
              onMouseEnter={playHover}
              onClick={playClick}
            >
              Enter Dashboard <ArrowRight size={18} />
            </Link>
            <Link 
              to="/about" 
              className="hero-btn-secondary"
              onMouseEnter={playHover}
              onClick={playClick}
            >
              Learn More
            </Link>
          </div>
        </div>

        <div className="hero-right">
          <div className="orb-canvas-container" onMouseEnter={playHover}>
            <Interactive3DOrb />
            <div className="orb-label">
              <span>Interactive 3D WebGL Orb</span>
              <div className="pulse-dot"></div>
            </div>
          </div>
        </div>
      </section>

      {/* Featured Spiral Floating Deck Gallery */}
      <SpiralGallery />

      {/* Features Grid */}
      <section className="features-section">
        <div className="features-grid">
          <div className="feature-card" onMouseEnter={playHover}>
            <Zap className="feature-icon" size={32} />
            <h3 className="feature-title">Lightning Fast</h3>
            <p className="feature-desc">Built with optimized Vite configurations and clean Express pipelines for sub-millisecond page loading speeds.</p>
          </div>
          <div className="feature-card" onMouseEnter={playHover}>
            <Shield className="feature-icon" size={32} />
            <h3 className="feature-title">Robust Backend</h3>
            <p className="feature-desc">Engineered local JSON-based failover database for secure, reliable operations with Zero downtime.</p>
          </div>
          <div className="feature-card" onMouseEnter={playHover}>
            <Layout className="feature-icon" size={32} />
            <h3 className="feature-title">Fluid Theme Engine</h3>
            <p className="feature-desc">Cycle instantly between 10 design-curated palettes and 10 dynamic card style matrices from the control deck.</p>
          </div>
        </div>
      </section>
    </div>
  );
}

export default Home;
