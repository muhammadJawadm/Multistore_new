const express = require('express');
const connectDb = require('./config/db');  
const dotenv = require('dotenv');
const cors = require('cors');
const authRoutes = require('./routes/authRoutes.js');

dotenv.config();
connectDb();

const app = express();
app.use(cors());
app.use(express.json());

app.use('/api/auth', require('./routes/authRoutes.js'));
app.use('/api/products', require('./routes/productRoutes'));
app.use('/api/profile', require('./routes/profileRoutes'));
app.use('/api/orders', require('./routes/orderRoutes'));
app.use('/api/stores', require('./routes/storeRoutes'));

const PORT = process.env.PORT||5000;
app.listen(PORT,()=>console.log(`Server running on this ${PORT}`))