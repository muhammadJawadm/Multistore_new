const { User, Seller } = require('../models/User');
const bcrypt = require('bcryptjs');
const jwt = require('jsonwebtoken');

exports.registerUser = async (req, res) => {
    const { name, email, password, role, storeName, storeDescription } = req.body;

    try {
        const existingUser = await User.findOne({ email });
        if (existingUser) return res.status(400).json({ message: 'Email already exists' });

        const hashedPassword = await bcrypt.hash(password, 10);
        let newUser;
        if (role === "seller") {
            newUser = new Seller({
                name,
                email,
                password: hashedPassword,
                role,
                storeName,
                storeDescription
            });
        } else {
            newUser = new User({
                name,
                email,
                password: hashedPassword,
                role: "customer"
            });
        }
        await newUser.save();
        res.status(201).json({ message: 'User registered successfully' });
    } catch (err) {
        res.status(500).json({ message: 'Server error' });
    }
};

exports.loginUser = async (req, res) => {
    const { email, password } = req.body;

    try {
        console.log('Login attempt:', { email });
        const user = await User.findOne({ email });
        if (!user) {
            console.error('User not found for email:', email);
            return res.status(404).json({ message: 'User not found' });
        }

        console.log('User found:', user.email);
        const isMatch = await bcrypt.compare(password, user.password);
        if (!isMatch) {
            console.error('Password mismatch for user:', email);
            return res.status(400).json({ message: 'Invalid credentials' });
        }

        console.log('Password matched for user:', email);
        if (!process.env.JWT_SECRET) {
            console.error('JWT_SECRET not set in environment variables');
            return res.status(500).json({ message: 'JWT secret not configured' });
        }
        const token = jwt.sign({ id: user._id, role: user.role }, process.env.JWT_SECRET, {
            expiresIn: '1h'
        });

        // Exclude password from user info
        const { password: pwd, ...userInfo } = user.toObject();
        console.log('Login successful for user:', email);
        res.json({ token, user: userInfo });
    } catch (err) {
        console.error('Login error:', err);
        res.status(500).json({ message: 'Server error', error: err.message });
    }
};
