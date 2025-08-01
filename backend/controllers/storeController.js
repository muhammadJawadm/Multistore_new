const Store = require('../models/Store');
const User = require('../models/User').User;

exports.createStore = async (req, res) => {
  try {
    const { name, description, categories, logo, address, phone, email, social, tags, color } = req.body;
    const ownerId = req.user.id; // Use authenticated user's ID

    // Enhanced validation
    if (!name || name.trim().length < 3) {
      return res.status(400).json({ 
        message: 'Store name is required and must be at least 3 characters long' 
      });
    }

    if (!email || !email.match(/^[^\s@]+@[^\s@]+\.[^\s@]+$/)) {
      return res.status(400).json({ 
        message: 'Valid email address is required' 
      });
    }

    if (phone && !phone.match(/^\+?[\d\s-]{10,}$/)) {
      return res.status(400).json({ 
        message: 'Phone number must be valid' 
      });
    }

    // Check if user is a seller
    const user = await User.findById(ownerId);
    if (!user || user.role !== 'seller') {
      return res.status(403).json({ 
        message: 'Only sellers can create stores' 
      });
    }

    // Check if user already has a store
    const existingStore = await Store.findOne({ owner: ownerId });
    if (existingStore) {
      return res.status(400).json({ 
        message: 'You already have a store' 
      });
    }

    // Create store with validated data
    const store = new Store({
      name: name.trim(),
      description: description ? description.trim() : '',
      categories: Array.isArray(categories) ? categories.map(c => c.trim()).filter(c => c) : [],
      logo: logo || '',
      owner: ownerId,
      address: address ? address.trim() : '',
      phone: phone ? phone.trim() : '',
      email: email.trim(),
      social: {
        facebook: social?.facebook?.trim() || '',
        twitter: social?.twitter?.trim() || '',
        instagram: social?.instagram?.trim() || ''
      },
      tags: Array.isArray(tags) ? tags.map(t => t.trim()).filter(t => t) : [],
      color: color || '#1e293b',
      products: [],
      status: 'active'
    });

    await store.save();
    
    // Update user with store reference
    user.store = store._id;
    await user.save();

    res.status(201).json({ 
      message: 'Store created successfully',
      store,
      user: {
        ...user.toObject(),
        store: store
      }
    });
  } catch (err) {
    console.error('Store creation error:', err);
    res.status(500).json({ 
      message: 'Failed to create store', 
      error: err.message 
    });
  }
};

exports.getStore = async (req, res) => {
  try {
    const store = await Store.findById(req.params.id)
      .populate('products')
      .populate('owner', 'name email');
      
    if (!store) return res.status(404).json({ message: 'Store not found' });
    
    // Calculate store stats
    const stats = {
      totalProducts: store.products.length,
      totalSales: 0, // You can implement this with actual order data
      averageRating: 0,
      productsInStock: store.products.filter(p => p.in_stock).length
    };
    
    res.json({ store, stats });
  } catch (err) {
    res.status(500).json({ message: 'Failed to get store', error: err.message });
  }
};

exports.updateStore = async (req, res) => {
  try {
    const { name, description, categories, logo, address, phone, email, social, tags, color } = req.body;
    const storeId = req.params.id;
    const ownerId = req.body.ownerId || req.user?.id;

    const store = await Store.findById(storeId);
    if (!store) return res.status(404).json({ message: 'Store not found' });

    // Check ownership
    if (store.owner.toString() !== ownerId) {
      return res.status(403).json({ message: 'Not authorized to update this store' });
    }

    const updatedStore = await Store.findByIdAndUpdate(
      storeId,
      {
        name,
        description,
        categories: Array.isArray(categories) ? categories : store.categories,
        logo: logo || store.logo,
        address: address || store.address,
        phone: phone || store.phone,
        email: email || store.email,
        social: social || store.social,
        tags: Array.isArray(tags) ? tags : store.tags,
        color: color || store.color
      },
      { new: true }
    ).populate('products');

    res.json(updatedStore);
  } catch (err) {
    res.status(500).json({ message: 'Failed to update store', error: err.message });
  }
};
