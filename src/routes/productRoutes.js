const express = require('express');
const router = express.Router();
const productController = require('../controllers/productController');

router.get('/companies/:companyName/categories/:categoryName/products', productController.getProducts);

router.get('/companies/:companyName/categories/:categoryName/products/:productId', productController.getProductDetails);

module.exports = router;