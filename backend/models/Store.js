const mongoose = require('mongoose');

const storeSchema = new mongoose.Schema({
  name: { type: String, required: true },
  description: { type: String, default: '' },
  categories: [{ type: String }],
  logo: { type: String, default: '' },
  owner: { type: mongoose.Schema.Types.ObjectId, ref: 'User', required: true },
  products: [{ type: mongoose.Schema.Types.ObjectId, ref: 'Product' }],
  address: { type: String, default: '' },
  phone: { type: String, default: '' },
  email: { type: String, default: '' },
  social: { type: String, default: '' },
  tags: [{ type: String }],
  color: { type: String, default: '#1e293b' },
  rating: { type: Number, default: 0 },
  totalSales: { type: Number, default: 0 },
  createdAt: { type: Date, default: Date.now },
  updatedAt: { type: Date, default: Date.now }
}, {
  timestamps: true // This will automatically update the updatedAt field
});

// Pre-save middleware to ensure store name uniqueness per user
storeSchema.pre('save', async function(next) {
  if (this.isNew) {
    const Store = this.constructor;
    const existingStore = await Store.findOne({ owner: this.owner });
    if (existingStore) {
      next(new Error('User already has a store'));
    }
  }
  next();
});

// Method to update store stats
storeSchema.methods.updateStats = async function() {
  const products = await this.populate('products').execPopulate();
  this.rating = products.products.reduce((acc, product) => acc + (product.rating || 0), 0) / (products.products.length || 1);
  await this.save();
};

const Store = mongoose.model('Store', storeSchema);

module.exports = Store;
