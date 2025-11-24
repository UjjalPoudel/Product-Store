const mongoose = require('mongoose');

const ProductSchema = new mongoose.Schema({
  name: { type: String, required: true },
  category: { type: String, index: true },
  price: { type: Number, required: true, index: true },
  description: { type: String },
  inStock: { type: Boolean, default: true, index: true },
  stockQuantity: { type: Number, default: 0 },
  brand: { type: String },
  imageUrl: { type: String },
}, { timestamps: true });

module.exports = mongoose.models.Product || mongoose.model('Product', ProductSchema);
