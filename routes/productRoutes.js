const express = require('express');
const router = express.Router();
const controller = require('../controllers/productController');

router.get('/', controller.getProducts);
router.get('/categories/all', controller.getCategories);
router.get('/:id', controller.getProductById);

module.exports = router;
