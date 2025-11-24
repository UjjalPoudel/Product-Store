const Product = require('../models/Product');

const parsePrice = (val) => {
  if (val === undefined || val === null) return undefined;
  const n = parseFloat(val);
  return isNaN(n) ? undefined : n;
};

const getProducts = async (req, res) => {
  try {
    const { category, minPrice, maxPrice, inStockOnly } = req.query;
    const hasAnyFilter = category || minPrice || maxPrice || (inStockOnly !== undefined);
    const defaults = {
      inStockOnly: !hasAnyFilter ? true : false
    };

    const query = {};

    if (category) {
      query.category = { $regex: `^${category}$`, $options: 'i' };
    }

    const min = parsePrice(minPrice);
    const max = parsePrice(maxPrice);

    if (min !== undefined || max !== undefined) {
      query.price = {};
      if (min !== undefined) query.price.$gte = min;
      if (max !== undefined) query.price.$lte = max;
    }

    const inStockFlag = (inStockOnly === 'true' || inStockOnly === true) || defaults.inStockOnly;
    if (inStockFlag) query.inStock = true;

    const products = await Product.find(query).lean().exec();

    res.json({
      success: true,
      count: products.length,
      filters: {
        category: category || 'all',
        minPrice: min !== undefined ? min : 'none',
        maxPrice: max !== undefined ? max : 'none',
        inStockOnly: inStockFlag
      },
      data: products
    });
  } catch (err) {
    console.error(err);
    res.status(500).json({ success: false, message: 'Server error' });
  }
};

const getProductById = async (req, res) => {
  try {
    const { id } = req.params;
    const product = await Product.findById(id).lean().exec();
    if (!product) return res.status(404).json({ success: false, message: 'Product not found' });
    res.json({ success: true, data: product });
  } catch (err) {
    console.error(err);
    res.status(500).json({ success: false, message: 'Server error' });
  }
};

const getCategories = async (req, res) => {
  try {
    const categories = await Product.distinct('category');
    res.json({ success: true, count: categories.length, data: categories });
  } catch (err) {
    console.error(err);
    res.status(500).json({ success: false, message: 'Server error' });
  }
};

module.exports = {
  getProducts,
  getProductById,
  getCategories
};
