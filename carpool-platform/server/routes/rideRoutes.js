const express = require('express');
const router = express.Router();
const { createRide, getAllRides, bookRide, getMyRides, cancelRide, cancelBooking, verifyTripCode, processPayment } = require('../controllers/rideController');

const { protect } = require('../middleware/authMiddleware');

// @route   GET /api/rides/my-trips
// @desc    Get user's booked and posted rides
// @access  Private
// NOTE: This must come BEFORE /:id so 'my-trips' isn't treated as an ID
router.get('/my-trips', protect, getMyRides);

// @route   POST /api/rides
// @desc    Create a new ride
// @access  Private
router.post('/', protect, createRide);

// @route   GET /api/rides
// @desc    Get all active rides
// @access  Public
router.get('/', getAllRides);

// @route   DELETE /api/rides/:id
// @desc    Cancel a ride (driver only)
// @access  Private
router.delete('/:id', protect, cancelRide);

// @route   POST /api/rides/:id/book
// @desc    Book a seat on a ride
// @access  Private
router.post('/:id/book', protect, bookRide);

// @route   DELETE /api/rides/:id/book
// @desc    Cancel a booking (passenger only)
// @access  Private
router.delete('/:id/book', protect, cancelBooking);
// @route   POST /api/rides/:id/verify
// @desc    Verify a trip verification code
// @access  Private
router.post('/:id/verify', protect, verifyTripCode);

// @route   POST /api/rides/:id/pay
// @desc    Process dummy payment
// @access  Private
router.post('/:id/pay', protect, processPayment);

module.exports = router;
