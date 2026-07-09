const express = require('express');
const router = express.Router();
const User = require('../models/User');
const { protect } = require('../middleware/authMiddleware');

// @route   POST /api/users/verify-driver
// @desc    Verify user as a driver and add car details
// @access  Private
router.post('/verify-driver', protect, async (req, res) => {
  try {
    const { drivingLicense, carModel, carRegistrationNumber } = req.body;

    if (!drivingLicense || !carModel || !carRegistrationNumber) {
      return res.status(400).json({ message: 'Please provide all driver details' });
    }

    // Update user profile using findByIdAndUpdate to avoid pre-save hooks (like password hashing)
    const user = await User.findByIdAndUpdate(
      req.user._id,
      {
        drivingLicense,
        carModel,
        carRegistrationNumber,
        isVerified: true
      },
      { new: true } // returns the updated document
    );

    if (!user) {
      return res.status(404).json({ message: 'User not found' });
    }

    res.status(200).json({
      success: true,
      message: 'Successfully verified as a driver!',
      user: {
        _id: user._id,
        name: user.name,
        email: user.email,
        isVerified: user.isVerified
      }
    });
  } catch (error) {
    console.error(error);
    res.status(500).json({ message: error.message || 'Server error during verification', stack: error.stack });
  }
});

// @route   GET /api/users/me
// @desc    Get current user profile
// @access  Private
router.get('/me', protect, async (req, res) => {
  try {
    const user = await User.findById(req.user._id).select('-password');
    res.status(200).json(user);
  } catch (error) {
    res.status(500).json({ message: 'Server Error' });
  }
});

module.exports = router;
