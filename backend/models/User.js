const mongoose = require('mongoose');
const userSchema = new mongoose.Schema({
    name: String,
    email: { type: String, required: true, unique: true },
    password: { type: String, required: true },
    profilePicture: { type: String, default: "" }, // URL or base64 string
    role: { type: String, enum: ["customer", "seller"], default: "customer" },
}, { discriminatorKey: 'role', collection: 'users' });

const User = mongoose.model('User', userSchema);

const sellerSchema = new mongoose.Schema({
    storeName: { type: String, default: "" },
    storeDescription: { type: String, default: "" },
});

const Seller = User.discriminator('seller', sellerSchema);

module.exports = { User, Seller };