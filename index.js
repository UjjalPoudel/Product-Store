require('dotenv').config();
const express = require('express');
const cors = require('cors');
const mongoose = require('mongoose');
const productRoutes = require('./routes/productRoutes');
const path = require('path');

const app = express();
const PORT = process.env.PORT || 5000;

app.use(cors());
app.use(express.json());
app.use(express.static(path.join(__dirname, 'public')));

const MONGODB_URI = process.env.MONGODB_URI;

const startServer = () => {
  app.listen(PORT, () => {
    console.log(`Server running on http://localhost:${PORT}`);
  });
};

if (MONGODB_URI) {
  mongoose.connect(MONGODB_URI, { useNewUrlParser: true, useUnifiedTopology: true })
    .then(() => {
      console.log('Connected to MongoDB');
      app.use('/api/products', productRoutes);
      app.get('/', (req, res) => {
        res.json({ message: 'Product Filtering API (DB mode)', mode: 'db', endpoints: { products: 'GET /api/products' } });
      });
      startServer();
    })
    .catch(err => {
      console.error('MongoDB connection failed:', err.message);
      console.log('Falling back to DEMO mode (mock data)');
      const demoApp = require('./indexed');
      app.use('/', demoApp);
      startServer();
    });
} else {
  console.log('No MONGODB_URI configured — starting in DEMO mode using mock data');
  const demoApp = require('./indexed');
  app.use('/', demoApp);
  startServer();
}

module.exports = app;
