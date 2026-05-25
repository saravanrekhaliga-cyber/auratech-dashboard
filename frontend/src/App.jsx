import React, { useState, useEffect, createContext } from 'react';
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import { Toaster } from 'react-hot-toast';

// Components
import Navbar from './components/Navbar';
import Footer from './components/Footer';

// Pages
import Home from './pages/Home';
import Products from './pages/Products';
import About from './pages/About';

import './index.css';

// Create Theme Context
export const ThemeContext = createContext();

function App() {
  const [theme, setTheme] = useState(localStorage.getItem('theme') || 'light');
  const [palette, setPalette] = useState(localStorage.getItem('palette') || 'glass');
  const [cardStyle, setCardStyle] = useState(localStorage.getItem('card-style') || 'modern');

  const toggleTheme = () => {
    const newTheme = theme === 'light' ? 'dark' : 'light';
    setTheme(newTheme);
    localStorage.setItem('theme', newTheme);
  };

  const changePalette = (newPalette) => {
    setPalette(newPalette);
    localStorage.setItem('palette', newPalette);
  };

  const changeCardStyle = (newStyle) => {
    setCardStyle(newStyle);
    localStorage.setItem('card-style', newStyle);
  };

  useEffect(() => {
    document.body.setAttribute('data-theme', theme);
  }, [theme]);

  useEffect(() => {
    document.body.setAttribute('data-palette', palette);
  }, [palette]);

  useEffect(() => {
    document.body.setAttribute('data-card-style', cardStyle);
  }, [cardStyle]);

  return (
    <ThemeContext.Provider value={{ theme, toggleTheme, palette, changePalette, cardStyle, changeCardStyle }}>
      <Router>
        <div className="app-layout">
          <Toaster 
            position="bottom-right"
            toastOptions={{
              style: {
                background: 'var(--glass-bg)',
                color: 'var(--text-main)',
                backdropFilter: 'blur(10px)',
                border: '1px solid var(--glass-border)',
              }
            }}
          />
          <Navbar />
          <main className="main-content">
            <Routes>
              <Route path="/" element={<Home />} />
              <Route path="/products" element={<Products />} />
              <Route path="/about" element={<About />} />
            </Routes>
          </main>
          <Footer />
        </div>
      </Router>
    </ThemeContext.Provider>
  );
}

export default App;
