import React, { useContext, useState } from 'react';
import { NavLink, Link } from 'react-router-dom';
import { ThemeContext } from '../App';
import { Sun, Moon, Hexagon, Palette, Layers, Volume2, VolumeX } from 'lucide-react';
import { playHover, playClick, playThemeChange, getMuteState, toggleMute } from '../utils/soundEngine';

const PALETTES = [
  { id: 'glass', name: 'Liquid Glass' },
  { id: 'nordic', name: 'Nordic Frost' },
  { id: 'sunset', name: 'Sunset Glow' },
  { id: 'emerald', name: 'Forest Emerald' },
  { id: 'cyberpunk', name: 'Cyberpunk' },
  { id: 'obsidian', name: 'Midnight Obsidian' },
  { id: 'retro', name: 'Retro Arcade' },
  { id: 'dracula', name: 'Dracula Gothic' },
  { id: 'rose', name: 'Rose Quartz' },
  { id: 'mono', name: 'Monochrome' }
];

const CARD_STYLES = [
  { id: 'modern', name: 'Modern Glass' },
  { id: 'antique', name: 'Antique Parchment' },
  { id: 'retro', name: 'Retro 80s' },
  { id: 'dotmatrix', name: 'Dot Matrix' },
  { id: 'nothing', name: 'Nothing Style' },
  { id: 'neumorphic', name: 'Neumorphic' },
  { id: 'cybernetic', name: 'Cybernetic' },
  { id: 'claymorphism', name: 'Claymorphic' },
  { id: 'brutalist', name: 'Brutalist' },
  { id: 'holographic', name: 'Holographic' }
];

function Navbar() {
  const { theme, toggleTheme, palette, changePalette, cardStyle, changeCardStyle } = useContext(ThemeContext);
  const [isAudioMuted, setIsAudioMuted] = useState(getMuteState());

  const handleMuteToggle = () => {
    const muted = toggleMute();
    setIsAudioMuted(muted);
    if (!muted) {
      setTimeout(() => playThemeChange(), 50);
    }
  };

  const handlePaletteChange = (e) => {
    changePalette(e.target.value);
    playThemeChange();
  };

  const handleCardStyleChange = (e) => {
    changeCardStyle(e.target.value);
    playThemeChange();
  };

  const handleThemeToggle = () => {
    toggleTheme();
    playThemeChange();
  };

  return (
    <nav className="glass-nav">
      <Link 
        to="/" 
        className="nav-brand"
        onMouseEnter={playHover}
        onClick={playClick}
      >
        <Hexagon size={24} color="var(--primary-color)" />
        AuraTech
      </Link>
      
      <div className="nav-right">
        <div className="nav-links">
          <NavLink 
            to="/" 
            className={({ isActive }) => isActive ? "nav-link active" : "nav-link"}
            onMouseEnter={playHover}
            onClick={playClick}
          >
            Home
          </NavLink>
          <NavLink 
            to="/products" 
            className={({ isActive }) => isActive ? "nav-link active" : "nav-link"}
            onMouseEnter={playHover}
            onClick={playClick}
          >
            Dashboard
          </NavLink>
          <NavLink 
            to="/about" 
            className={({ isActive }) => isActive ? "nav-link active" : "nav-link"}
            onMouseEnter={playHover}
            onClick={playClick}
          >
            About
          </NavLink>
        </div>

        <div className="customizer-group">
          {/* Palette Selector */}
          <div className="customizer-item" title="Choose Color Palette" onMouseEnter={playHover}>
            <Palette size={16} className="customizer-icon" />
            <select 
              value={palette} 
              onChange={handlePaletteChange}
              className="customizer-select"
            >
              {PALETTES.map(p => (
                <option key={p.id} value={p.id}>{p.name}</option>
              ))}
            </select>
          </div>

          {/* Card Style Selector */}
          <div className="customizer-item" title="Choose Card Style" onMouseEnter={playHover}>
            <Layers size={16} className="customizer-icon" />
            <select 
              value={cardStyle} 
              onChange={handleCardStyleChange}
              className="customizer-select"
            >
              {CARD_STYLES.map(s => (
                <option key={s.id} value={s.id}>{s.name}</option>
              ))}
            </select>
          </div>
        </div>

        {/* Audio Engine Toggle */}
        <button 
          onClick={handleMuteToggle} 
          className={`audio-toggle ${isAudioMuted ? 'audio-muted' : 'audio-active'}`} 
          title={isAudioMuted ? "Unmute UI Sounds" : "Mute UI Sounds"}
          onMouseEnter={playHover}
        >
          {isAudioMuted ? <VolumeX size={20} /> : <Volume2 size={20} />}
          <div className="audio-equalizer">
            <span className="eq-bar bar-1"></span>
            <span className="eq-bar bar-2"></span>
            <span className="eq-bar bar-3"></span>
          </div>
        </button>
        
        <button 
          onClick={handleThemeToggle} 
          className="theme-toggle" 
          title="Toggle Theme"
          onMouseEnter={playHover}
        >
          {theme === 'light' ? <Moon size={20} /> : <Sun size={20} />}
        </button>
      </div>
    </nav>
  );
}

export default Navbar;
