const express = require('express');
const router = express.Router();
const {
  getMe,
  updateProfile,
  deleteAccount
} = require('../controllers/userController');
const { protect } = require('../middleware/auth');
const { validateProfileUpdate } = require('../middleware/validation');

// Note: Register and login are now handled by auth routes at /api/v1/auth/
router.get('/me', protect, getMe);
router.put('/profile', protect, validateProfileUpdate, updateProfile);
router.delete('/account', protect, deleteAccount);

module.exports = router;
