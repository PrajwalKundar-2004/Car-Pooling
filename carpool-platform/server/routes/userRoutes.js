const express = require('express');
const router = express.Router();
const User = require('../models/User');
const { protect } = require('../middleware/authMiddleware');

// @route   POST /api/users/verify-driver
// @desc    Verify user as a driver and add car details
// @access  Private
router.post('/verify-driver', protect, async (req, res) => {
  try {
    let { drivingLicense, carModel, carRegistrationNumber } = req.body;

    if (!drivingLicense || !carModel || !carRegistrationNumber) {
      return res.status(400).json({ message: 'Please provide all driver details' });
    }

    // Normalize strings: convert to uppercase and remove all non-alphanumeric characters (spaces, hyphens, invisible chars)
    drivingLicense = drivingLicense.toUpperCase().replace(/[^A-Z0-9]/g, '');
    carRegistrationNumber = carRegistrationNumber.toUpperCase().replace(/[^A-Z0-9]/g, '');

    const dlRegex = /^[A-Z]{2}[0-9]{2}[0-9]{4}[0-9]{7}$/;
    if (!dlRegex.test(drivingLicense)) {
      return res.status(400).json({ message: '❌ Invalid Driving Licence Number Format.' });
    }

    const vehicleRegex = /^[A-Z]{2}[0-9]{2}[A-Z]{1,2}[0-9]{4}$/;
    if (!vehicleRegex.test(carRegistrationNumber)) {
      return res.status(400).json({ message: '❌ Invalid Vehicle Registration Number.' });
    }

    const VerifiedDriver = require('../models/VerifiedDriver');
    const verifiedRecord = await VerifiedDriver.findOne({
      licenceNumber: drivingLicense,
      vehicleNumber: carRegistrationNumber
    });

    if (!verifiedRecord) {
      return res.status(400).json({ message: '❌ Invalid Licence or Vehicle Number. Driver verification failed.' });
    }

    // Update user profile using findByIdAndUpdate to avoid pre-save hooks (like password hashing)
    const user = await User.findByIdAndUpdate(
      req.user._id,
      {
        drivingLicense,
        carModel,
        carRegistrationNumber,
        isVerified: true,
        verificationStatus: 'Verified'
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

const { protectAdmin } = require('../middleware/adminAuthMiddleware');

// @route   GET /api/users/all
// @desc    Get all users for Admin
// @access  Admin Private
router.get('/all', protectAdmin, async (req, res) => {
  try {
    const users = await User.find({}).select('-password').sort({ createdAt: -1 });
    res.status(200).json(users);
  } catch (error) {
    res.status(500).json({ message: 'Server Error fetching users' });
  }
});

module.exports = router;
