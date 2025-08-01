const express = require('express');
const router = express.Router();
const { createStore, getStore, updateStore } = require('../controllers/storeController');
const auth = require('../middleware/auth');

// Create store - only for sellers
router.post('/', auth('seller'), createStore);

// Get store - public access
router.get('/:id', getStore);

// Update store - only for store owner
router.put('/:id', auth('seller'), updateStore);

module.exports = router;
