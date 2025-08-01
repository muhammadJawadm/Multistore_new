const Order = require('../models/Order');
const Product = require('../models/Product');
const { User } = require('../models/User');

exports.placeOrder = async (req, res) => {
  try {
    const { products, shippingAddress } = req.body;
    const customerId = req.user.id;

    // Validate input
    if (!products || !Array.isArray(products) || products.length === 0) {
      return res.status(400).json({ message: 'No products in order' });
    }

    if (!shippingAddress || !shippingAddress.address || !shippingAddress.city || !shippingAddress.zipCode) {
      return res.status(400).json({ message: 'Shipping address is required' });
    }

    // Validate and process products
    let total = 0;
    const processedProducts = [];
    const productUpdates = [];

    for (const item of products) {
      const product = await Product.findById(item.product);
      if (!product) {
        return res.status(404).json({ message: `Product ${item.product} not found` });
      }

      if (!product.inStock || product.quantity < item.quantity) {
        return res.status(400).json({ 
          message: `Product ${product.name} is out of stock or has insufficient quantity` 
        });
      }

      const itemTotal = product.price * item.quantity;
      total += itemTotal;

      processedProducts.push({
        product: product._id,
        quantity: item.quantity,
        price: product.price,
        name: product.name
      });

      // Prepare stock update
      productUpdates.push({
        updateOne: {
          filter: { _id: product._id },
          update: { 
            $inc: { quantity: -item.quantity },
            $set: { 
              inStock: (product.quantity - item.quantity) > 0
            }
          }
        }
      });
    }

    // Get store/seller info from first product
    const firstProduct = await Product.findById(products[0].product).populate('storeId');
    const sellerId = firstProduct.storeId.owner;

    // Create order
    const order = new Order({
      customer: customerId,
      seller: sellerId,
      products: processedProducts,
      total,
      status: 'pending',
      shippingAddress,
      orderDate: new Date(),
      trackingNumber: Math.random().toString(36).substring(7).toUpperCase()
    });

    // Use transaction to ensure data consistency
    const session = await Order.startSession();
    await session.withTransaction(async () => {
      await order.save({ session });
      await Product.bulkWrite(productUpdates, { session });
    });
    await session.endSession();

    // Populate response data
    await order.populate('customer seller products.product');

    res.status(201).json({
      message: 'Order placed successfully',
      order
    });
  } catch (err) {
    console.error('Order placement error:', err);
    res.status(500).json({ 
      message: 'Failed to place order', 
      error: err.message 
    });
  }
};

exports.getCustomerOrders = async (req, res) => {
  try {
    const page = parseInt(req.query.page) || 1;
    const limit = parseInt(req.query.limit) || 10;
    const status = req.query.status;

    let query = { customer: req.user.id };
    if (status) {
      query.status = status;
    }

    const orders = await Order.find(query)
      .populate('products.product')
      .populate('seller', 'name email')
      .sort({ orderDate: -1 })
      .skip((page - 1) * limit)
      .limit(limit);

    const total = await Order.countDocuments(query);

    res.json({
      orders,
      pagination: {
        currentPage: page,
        totalPages: Math.ceil(total / limit),
        totalOrders: total
      }
    });
  } catch (err) {
    console.error('Get customer orders error:', err);
    res.status(500).json({ 
      message: 'Failed to retrieve orders', 
      error: err.message 
    });
  }
};

exports.getSellerOrders = async (req, res) => {
  try {
    const page = parseInt(req.query.page) || 1;
    const limit = parseInt(req.query.limit) || 10;
    const status = req.query.status;
    const startDate = req.query.startDate ? new Date(req.query.startDate) : null;
    const endDate = req.query.endDate ? new Date(req.query.endDate) : null;

    let query = { seller: req.user.id };
    
    if (status) {
      query.status = status;
    }

    if (startDate && endDate) {
      query.orderDate = {
        $gte: startDate,
        $lte: endDate
      };
    }

    const orders = await Order.find(query)
      .populate('products.product')
      .populate('customer', 'name email')
      .sort({ orderDate: -1 })
      .skip((page - 1) * limit)
      .limit(limit);

    const total = await Order.countDocuments(query);

    // Calculate some basic analytics
    const totalRevenue = orders.reduce((sum, order) => sum + order.total, 0);
    const totalItems = orders.reduce((sum, order) => 
      sum + order.products.reduce((pSum, p) => pSum + p.quantity, 0), 0);

    res.json({
      orders,
      analytics: {
        totalRevenue,
        totalItems,
        averageOrderValue: orders.length ? (totalRevenue / orders.length).toFixed(2) : 0
      },
      pagination: {
        currentPage: page,
        totalPages: Math.ceil(total / limit),
        totalOrders: total
      }
    });
  } catch (err) {
    console.error('Get seller orders error:', err);
    res.status(500).json({ 
      message: 'Failed to retrieve orders', 
      error: err.message 
    });
  }
};
