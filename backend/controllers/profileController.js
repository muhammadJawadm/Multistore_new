const User = require('../models/User');

// Update profile picture
exports.updateProfilePicture = async (req, res) => {
    const userId = req.user.id;
    const { profilePicture } = req.body;
    try {
        const user = await User.findByIdAndUpdate(
            userId,
            { profilePicture },
            { new: true }
        );
        if (!user) return res.status(404).json({ message: 'User not found' });
        res.json({ message: 'Profile picture updated', user });
    } catch (err) {
        console.error('Profile update error:', err);
        res.status(500).json({ message: 'Server error', error: err.message });
    }
};
