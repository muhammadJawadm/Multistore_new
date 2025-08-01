const express = require('express');
const router = express.Router();
const { updateProfilePicture } = require('../controllers/profileController');
const auth = require('../middleware/auth');

// Update profile picture
router.put('/picture', auth, updateProfilePicture);

module.exports = router;
