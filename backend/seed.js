const fs = require('fs');
const path = require('path');
require('dotenv').config();

const DB_FILE = path.join(__dirname, 'db.json');

const seedProducts = [
  {
    _id: '64b0f1a9b1c2d3e4f5a6b7c8',
    name: 'Wireless Noise-Cancelling Headphones',
    price: 299.99,
    description: 'Premium over-ear headphones with active noise cancellation and 30-hour battery life.',
    imageUrl: 'https://images.unsplash.com/photo-1505740420928-5e560c06d30e?w=800&q=80',
    createdAt: new Date().toISOString(),
    updatedAt: new Date().toISOString()
  },
  {
    _id: '64b0f1a9b1c2d3e4f5a6b7c9',
    name: 'Mechanical Gaming Keyboard',
    price: 149.50,
    description: 'RGB backlit mechanical keyboard with tactile switches for the ultimate gaming experience.',
    imageUrl: 'https://images.unsplash.com/photo-1595225476474-87563907a212?w=800&q=80',
    createdAt: new Date().toISOString(),
    updatedAt: new Date().toISOString()
  },
  {
    _id: '64b0f1a9b1c2d3e4f5a6b7d0',
    name: 'Smart Fitness Watch',
    price: 199.00,
    description: 'Track your health, workouts, and notifications with this sleek, water-resistant smartwatch.',
    imageUrl: 'https://images.unsplash.com/photo-1523275335684-37898b6baf30?w=800&q=80',
    createdAt: new Date().toISOString(),
    updatedAt: new Date().toISOString()
  },
  {
    _id: '64b0f1a9b1c2d3e4f5a6b7d1',
    name: '4K Ultra HD Monitor',
    price: 349.99,
    description: '27-inch 4K monitor with stunning color accuracy and ultra-thin bezels.',
    imageUrl: 'https://images.unsplash.com/photo-1527443224154-c4a3942d3acf?w=800&q=80',
    createdAt: new Date().toISOString(),
    updatedAt: new Date().toISOString()
  }
];

try {
  fs.writeFileSync(DB_FILE, JSON.stringify(seedProducts, null, 2));
  console.log('Successfully seeded database with products at:', DB_FILE);
} catch (error) {
  console.error('Error seeding database:', error);
}
