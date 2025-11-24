require('dotenv').config();
const mongoose = require('mongoose');
const Product = require('../models/Product');

const MONGODB_URI = process.env.MONGODB_URI;

if (!MONGODB_URI) {
  console.error('Please set MONGODB_URI in .env before running this script');
  process.exit(1);
}

const mockProducts = [
  {
    name: 'Wireless Bluetooth Headphones',
    category: 'electronics',
    price: 79.99,
    description: 'High-quality wireless headphones with noise cancellation',
    inStock: true,
    stockQuantity: 50,
    brand: 'AudioTech',
    imageUrl: 'https://example.com/headphones.jpg'
  },
  {
    name: 'Smart Watch Pro',
    category: 'electronics',
    price: 299.99,
    description: 'Advanced smartwatch with fitness tracking and GPS',
    inStock: true,
    stockQuantity: 30,
    brand: 'TechWear',
    imageUrl: 'https://example.com/smartwatch.jpg'
  },
  {
    name: 'Laptop Stand',
    category: 'accessories',
    price: 45.50,
    description: 'Ergonomic aluminum laptop stand',
    inStock: true,
    stockQuantity: 100,
    brand: 'DeskPro',
    imageUrl: 'https://example.com/laptop-stand.jpg'
  },
  {
    name: 'USB-C Hub',
    category: 'accessories',
    price: 35.99,
    description: '7-in-1 USB-C hub with HDMI and card reader',
    inStock: false,
    stockQuantity: 0,
    brand: 'ConnectPlus',
    imageUrl: 'https://example.com/usb-hub.jpg'
  }
];

mongoose.connect(MONGODB_URI, { useNewUrlParser: true, useUnifiedTopology: true })
  .then(async () => {
    console.log('Connected to MongoDB, seeding products...');
    await Product.deleteMany({});
    await Product.insertMany(mockProducts);
    console.log('Seeding complete.');
    process.exit(0);
  })
  .catch(err => {
    console.error('Error connecting to MongoDB:', err.message);
    process.exit(1);
  });
