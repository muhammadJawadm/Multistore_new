const express = require('express');
const router = express.Router();
const { getAllProducts, createProduct } = require('../controllers/productController');
const auth = require('../middleware/auth');

router.get('/', getAllProducts);
router.post('/', auth, createProduct);

module.exports = router;
