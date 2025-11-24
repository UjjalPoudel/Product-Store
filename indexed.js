const express = require('express');
const cors = require('cors');

const app = express();
const PORT = process.env.PORT || 5000;

app.use(cors());
app.use(express.json());

const mockProducts = [
  {
    _id: "1",
    name: 'Wireless Bluetooth Headphones',
    category: 'electronics',
    price: 79.99,
    description: 'High-quality wireless headphones with noise cancellation',
    inStock: true,
    stockQuantity: 50,
    brand: 'AudioTech',
    imageUrl: 'https://example.com/headphones.jpg',
    createdAt: new Date(),
    updatedAt: new Date()
  },
  {
    _id: "2",
    name: 'Smart Watch Pro',
    category: 'electronics',
    price: 299.99,
    description: 'Advanced smartwatch with fitness tracking and GPS',
    inStock: true,
    stockQuantity: 30,
    brand: 'TechWear',
    imageUrl: 'https://example.com/smartwatch.jpg',
    createdAt: new Date(),
    updatedAt: new Date()
  },
  {
    _id: "3",
    name: 'Laptop Stand',
    category: 'accessories',
    price: 45.50,
    description: 'Ergonomic aluminum laptop stand',
    inStock: true,
    stockQuantity: 100,
    brand: 'DeskPro',
    imageUrl: 'https://example.com/laptop-stand.jpg',
    createdAt: new Date(),
    updatedAt: new Date()
  },
  {
    _id: "4",
    name: 'USB-C Hub',
    category: 'accessories',
    price: 35.99,
    description: '7-in-1 USB-C hub with HDMI and card reader',
    inStock: false,
    stockQuantity: 0,
    brand: 'ConnectPlus',
    imageUrl: 'https://example.com/usb-hub.jpg',
    createdAt: new Date(),
    updatedAt: new Date()
  },
  {
    _id: "5",
    name: 'Mechanical Keyboard',
    category: 'electronics',
    price: 129.99,
    description: 'RGB mechanical gaming keyboard with blue switches',
    inStock: true,
    stockQuantity: 25,
    brand: 'GameGear',
    imageUrl: 'https://example.com/keyboard.jpg',
    createdAt: new Date(),
    updatedAt: new Date()
  },
  {
    _id: "6",
    name: 'Wireless Mouse',
    category: 'electronics',
    price: 49.99,
    description: 'Ergonomic wireless mouse with precision tracking',
    inStock: true,
    stockQuantity: 75,
    brand: 'ClickMaster',
    imageUrl: 'https://example.com/mouse.jpg',
    createdAt: new Date(),
    updatedAt: new Date()
  },
  {
    _id: "7",
    name: 'Phone Case',
    category: 'accessories',
    price: 19.99,
    description: 'Protective silicone phone case',
    inStock: true,
    stockQuantity: 200,
    brand: 'ShieldCase',
    imageUrl: 'https://example.com/phone-case.jpg',
    createdAt: new Date(),
    updatedAt: new Date()
  },
  {
    _id: "8",
    name: '4K Monitor',
    category: 'electronics',
    price: 449.99,
    description: '27-inch 4K UHD monitor with HDR support',
    inStock: false,
    stockQuantity: 0,
    brand: 'ViewPro',
    imageUrl: 'https://example.com/monitor.jpg',
    createdAt: new Date(),
    updatedAt: new Date()
  },
  {
    _id: "9",
    name: 'Desk Lamp',
    category: 'home',
    price: 34.99,
    description: 'LED desk lamp with adjustable brightness',
    inStock: true,
    stockQuantity: 60,
    brand: 'LightWorks',
    imageUrl: 'https://example.com/desk-lamp.jpg',
    createdAt: new Date(),
    updatedAt: new Date()
  },
  {
    _id: "10",
    name: 'Office Chair',
    category: 'furniture',
    price: 249.99,
    description: 'Ergonomic office chair with lumbar support',
    inStock: true,
    stockQuantity: 15,
    brand: 'ComfortSeating',
    imageUrl: 'https://example.com/office-chair.jpg',
    createdAt: new Date(),
    updatedAt: new Date()
  }
];

// Filter products function
const filterProducts = (products, filters) => {
  let filtered = [...products];

  // Category filter
  if (filters.category) {
    filtered = filtered.filter(p => p.category.toLowerCase() === filters.category.toLowerCase());
  }

  // Price range filter
  if (filters.minPrice) {
    const min = parseFloat(filters.minPrice);
    if (!isNaN(min)) {
      filtered = filtered.filter(p => p.price >= min);
    }
  }

  if (filters.maxPrice) {
    const max = parseFloat(filters.maxPrice);
    if (!isNaN(max)) {
      filtered = filtered.filter(p => p.price <= max);
    }
  }

  // In stock filter
  if (filters.inStockOnly === 'true' || filters.inStockOnly === true) {
    filtered = filtered.filter(p => p.inStock === true);
  }

  return filtered;
};

app.get('/', (req, res) => {
  res.json({
    message: 'Product Filtering API - DEMO MODE (No Database Required)',
    version: '1.0.0',
    mode: 'DEMO - Using Mock Data',
    endpoints: {
      products: {
        getAll: 'GET /api/products',
        getById: 'GET /api/products/:id',
        getCategories: 'GET /api/products/categories/all'
      },
      filters: {
        category: '?category=electronics',
        priceRange: '?minPrice=100&maxPrice=500',
        inStock: '?inStockOnly=true',
        combined: '?category=electronics&minPrice=100&maxPrice=500&inStockOnly=true'
      }
    }
  });
});

app.get('/api/products', (req, res) => {
  const { category, minPrice, maxPrice, inStockOnly } = req.query;
  
  const filtered = filterProducts(mockProducts, { category, minPrice, maxPrice, inStockOnly });

  res.json({
    success: true,
    count: filtered.length,
    filters: {
      category: category || 'all',
      minPrice: minPrice || 'none',
      maxPrice: maxPrice || 'none',
      inStockOnly: inStockOnly === 'true' || inStockOnly === true
    },
    data: filtered
  });
});

app.get('/api/products/categories/all', (req, res) => {
  const categories = [...new Set(mockProducts.map(p => p.category))];
  
  res.json({
    success: true,
    count: categories.length,
    data: categories
  });
});

app.get('/api/products/:id', (req, res) => {
  const product = mockProducts.find(p => p._id === req.params.id);
  
  if (!product) {
    return res.status(404).json({
      success: false,
      message: 'Product not found'
    });
  }

  res.json({
    success: true,
    data: product
  });
});

if (require.main === module) {
  app.listen(PORT, () => {
    console.log('='.repeat(50));
    console.log('🚀 DEMO MODE - Product Filtering API');
    console.log('='.repeat(50));
    console.log(`✅ Server running on: http://localhost:${PORT}`);
    console.log(`✅ Mode: DEMO (No Database Required)`);
    console.log(`✅ Mock Products: ${mockProducts.length}`);
    console.log('='.repeat(50));
    console.log('\n📝 Try these URLs in your browser:');
    console.log(`   http://localhost:${PORT}/api/products`);
    console.log(`   http://localhost:${PORT}/api/products?category=electronics`);
    console.log(`   http://localhost:${PORT}/api/products?minPrice=50&maxPrice=200`);
    console.log(`   http://localhost:${PORT}/api/products?inStockOnly=true`);
    console.log('='.repeat(50));
  });
}

module.exports = app;