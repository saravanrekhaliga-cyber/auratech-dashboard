const express = require('express');
const cors = require('cors');
const fs = require('fs');
const path = require('path');
const crypto = require('crypto');
require('dotenv').config();

const app = express();
const PORT = process.env.PORT || 5000;
const DB_FILE = path.join(__dirname, 'db.json');

// Middleware
app.use(cors());
app.use(express.json());

// Initial seed products in case db.json does not exist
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

// Helper functions to read/write JSON DB
const readDB = () => {
  try {
    if (!fs.existsSync(DB_FILE)) {
      fs.writeFileSync(DB_FILE, JSON.stringify(seedProducts, null, 2));
      return seedProducts;
    }
    const data = fs.readFileSync(DB_FILE, 'utf8');
    return JSON.parse(data);
  } catch (error) {
    console.error('Error reading database file:', error);
    return [];
  }
};

const writeDB = (data) => {
  try {
    fs.writeFileSync(DB_FILE, JSON.stringify(data, null, 2));
  } catch (error) {
    console.error('Error writing database file:', error);
  }
};

// Initialize DB file
readDB();

// API Routes
// Get all products
app.get('/api/products', (req, res) => {
  try {
    const products = readDB();
    res.json(products);
  } catch (error) {
    res.status(500).json({ message: 'Error fetching products', error: error.message });
  }
});

// Add a new product
app.post('/api/products', (req, res) => {
  try {
    const { name, price, description, imageUrl } = req.body;
    if (!name || price === undefined) {
      return res.status(400).json({ message: 'Name and price are required' });
    }

    const products = readDB();
    const newProduct = {
      _id: crypto.randomBytes(12).toString('hex'),
      name,
      price: parseFloat(price),
      description: description || '',
      imageUrl: imageUrl || '',
      createdAt: new Date().toISOString(),
      updatedAt: new Date().toISOString()
    };

    products.push(newProduct);
    writeDB(products);

    res.status(201).json(newProduct);
  } catch (error) {
    res.status(400).json({ message: 'Error creating product', error: error.message });
  }
});

// Update a product
app.put('/api/products/:id', (req, res) => {
  try {
    const { name, price, description, imageUrl } = req.body;
    const products = readDB();
    const index = products.findIndex(p => p._id === req.params.id);

    if (index === -1) {
      return res.status(404).json({ message: 'Product not found' });
    }

    const updatedProduct = {
      ...products[index],
      name: name !== undefined ? name : products[index].name,
      price: price !== undefined ? parseFloat(price) : products[index].price,
      description: description !== undefined ? description : products[index].description,
      imageUrl: imageUrl !== undefined ? imageUrl : products[index].imageUrl,
      updatedAt: new Date().toISOString()
    };

    products[index] = updatedProduct;
    writeDB(products);

    res.json(updatedProduct);
  } catch (error) {
    res.status(400).json({ message: 'Error updating product', error: error.message });
  }
});

// Delete a product
app.delete('/api/products/:id', (req, res) => {
  try {
    const products = readDB();
    const filteredProducts = products.filter(p => p._id !== req.params.id);

    if (products.length === filteredProducts.length) {
      return res.status(404).json({ message: 'Product not found' });
    }

    writeDB(filteredProducts);
    res.json({ message: 'Product deleted successfully' });
  } catch (error) {
    res.status(500).json({ message: 'Error deleting product', error: error.message });
  }
});

// Start Server
app.listen(PORT, () => {
  console.log(`Server running on port ${PORT}`);
  console.log(`Using local file database at: ${DB_FILE}`);
});
