const express = require('express');
const router = express.Router();
const productController = require('../Controllers/productController');

// GET all products
router.get('/', productController.getAllProducts);

// POST a new product
router.post('/', productController.addProduct);


module.exports = router; 