const mongoose = require('mongoose');

const productSchema = new  mongoose.Schema({
    name: String,
    description: String,
    price: Number,
    quantity: Number,
    rating: Number,
    category:String,
    picture_url:String,
    inStock: Boolean,
    storeId:String
});
module.exports = mongoose.model('Product',productSchema);