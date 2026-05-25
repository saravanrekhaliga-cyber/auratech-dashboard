import React, { useContext, useRef } from 'react';
import { Edit2, Trash2, ShoppingCart } from 'lucide-react';
import { ThemeContext } from '../App';
import { playHover, playClick } from '../utils/soundEngine';

function ProductCard({ product, onEdit, onDelete }) {
  const { _id, name, price, description, imageUrl } = product;
  const { cardStyle } = useContext(ThemeContext);
  const cardRef = useRef(null);

  const handleMouseEnter = () => {
    playHover();
  };

  const handleMouseMove = (e) => {
    const card = cardRef.current;
    if (!card) return;
    const rect = card.getBoundingClientRect();
    const x = e.clientX - rect.left;
    const y = e.clientY - rect.top;

    const normalizedX = (x / rect.width) - 0.5;
    const normalizedY = (y / rect.height) - 0.5;

    // Smooth responsive tilt
    const maxRotateX = 12; // vertical tilt range
    const maxRotateY = 12; // horizontal tilt range
    const rX = -(normalizedY * maxRotateX).toFixed(2);
    const rY = (normalizedX * maxRotateY).toFixed(2);

    // Apply 3D matrix transform
    card.style.transform = `perspective(1000px) rotateX(${rX}deg) rotateY(${rY}deg) translateY(-8px) scale(1.02)`;
  };

  const handleMouseLeave = () => {
    const card = cardRef.current;
    if (!card) return;
    card.style.transform = ''; // Easing handles the spring back bounce
  };

  const handleActionClick = (e, callback) => {
    e.stopPropagation();
    playClick();
    callback();
  };

  return (
    <div 
      ref={cardRef}
      className={`card style-${cardStyle}`}
      onMouseEnter={handleMouseEnter}
      onMouseMove={handleMouseMove}
      onMouseLeave={handleMouseLeave}
      onClick={playClick}
    >
      <div className="card-image-wrapper">
        <img 
          src={imageUrl || "https://images.unsplash.com/photo-1505740420928-5e560c06d30e?w=800&q=80"} 
          alt={name} 
          className="card-image" 
        />
        <div className="card-actions-overlay">
          <button 
            className="btn-icon edit" 
            onClick={(e) => handleActionClick(e, () => onEdit(product))} 
            title="Edit"
          >
            <Edit2 size={16} />
          </button>
          <button 
            className="btn-icon delete" 
            onClick={(e) => handleActionClick(e, () => onDelete(_id))} 
            title="Delete"
          >
            <Trash2 size={16} />
          </button>
        </div>
      </div>
      <div className="card-content">
        <h3 className="card-title">{name}</h3>
        <p className="card-description">{description || "A premium quality product from AuraTech."}</p>
        <div className="card-footer">
          <span className="card-price">${typeof price === 'number' ? price.toFixed(2) : price}</span>
          <button 
            className="card-buy-btn" 
            title="Add to Cart" 
            onClick={(e) => { e.stopPropagation(); playClick(); }}
          >
            <ShoppingCart size={18} />
          </button>
        </div>
      </div>
    </div>
  );
}

export default ProductCard;
