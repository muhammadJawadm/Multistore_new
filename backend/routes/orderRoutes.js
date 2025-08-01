const express = require('express');
const router = express.Router();
const { placeOrder, getCustomerOrders, getSellerOrders } = require('../controllers/orderController');
const auth = require('../middleware/auth');

router.post('/', auth, placeOrder);
router.get('/customer', auth, getCustomerOrders);
router.get('/seller', auth, getSellerOrders);

module.exports = router;
