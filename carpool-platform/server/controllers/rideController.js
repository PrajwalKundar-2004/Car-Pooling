const Ride = require('../models/Ride');
const User = require('../models/User');

// @desc    Create a new ride
// @route   POST /api/rides
// @access  Private (Verified Drivers Only)
const createRide = async (req, res) => {
  try {
    // 1. Verify the user is a verified driver
    const user = await User.findById(req.user._id);
    if (!user || !user.isVerified) {
      return res.status(403).json({ message: 'You must be a verified driver to post a ride.' });
    }

    const { origin, destination, date, time, availableSeats, pricePerSeat } = req.body;

    if (!origin || !destination || !date || !time || !availableSeats || !pricePerSeat) {
      return res.status(400).json({ message: 'Please provide all ride details' });
    }

    // Reject past dates
    const rideDate = new Date(date);
    const today = new Date();
    today.setHours(0, 0, 0, 0);
    if (rideDate < today) {
      return res.status(400).json({ message: 'You cannot post a ride for a past date' });
    }

    // 2. Create the ride
    const ride = await Ride.create({
      driver: req.user._id,
      origin,
      destination,
      date,
      time,
      availableSeats,
      pricePerSeat
    });

    res.status(201).json({
      success: true,
      message: 'Ride created successfully',
      ride
    });
  } catch (error) {
    console.error(error);
    res.status(500).json({ message: 'Server error while creating ride' });
  }
};

// @desc    Get all active rides (with optional search)
// @route   GET /api/rides
// @access  Public or Private
const getAllRides = async (req, res) => {
  try {
    const { origin, destination, date } = req.query;
    
    // Build query object
    let query = { status: 'active', availableSeats: { $gt: 0 } };

    if (origin) {
      query.origin = { $regex: origin, $options: 'i' }; // Case-insensitive partial match
    }
    if (destination) {
      query.destination = { $regex: destination, $options: 'i' };
    }
    if (date) {
      // Basic exact date match for MVP (ideally range matching)
      const queryDate = new Date(date);
      const nextDay = new Date(queryDate);
      nextDay.setDate(nextDay.getDate() + 1);

      query.date = {
        $gte: queryDate,
        $lt: nextDay
      };
    }

    // Find rides and populate driver details
    const rides = await Ride.find(query)
      .populate('driver', 'name email phoneNumber carModel carRegistrationNumber')
      .sort({ date: 1, time: 1 });

    res.status(200).json(rides);
  } catch (error) {
    console.error(error);
    res.status(500).json({ message: 'Server error while fetching rides' });
  }
};

// @desc    Book a seat on a ride
// @route   POST /api/rides/:id/book
// @access  Private
const bookRide = async (req, res) => {
  try {
    const userId = req.user._id;

    // Use findOneAndUpdate for atomic concurrency safe booking
    const ride = await Ride.findOneAndUpdate(
      {
        _id: req.params.id,
        availableSeats: { $gte: 1 }, // Ensure there's a seat
        driver: { $ne: userId }, // Driver cannot book
        'passengers.user': { $ne: userId }, // User hasn't booked already
        status: 'active'
      },
      {
        $inc: { availableSeats: -1 },
        $push: { passengers: { user: userId, seatsBooked: 1 } }
      },
      { new: true }
    );

    if (!ride) {
      // If no ride returned, figure out why for a good error message
      const existingRide = await Ride.findById(req.params.id);
      if (!existingRide) return res.status(404).json({ message: 'Ride not found' });
      if (existingRide.status !== 'active') return res.status(400).json({ message: 'This ride is no longer active' });
      if (existingRide.driver.toString() === userId.toString()) return res.status(400).json({ message: 'Drivers cannot book their own rides' });
      if (existingRide.availableSeats < 1) return res.status(400).json({ message: 'Sorry, this ride is fully booked' });
      const alreadyBooked = existingRide.passengers.find((p) => p.user.toString() === userId.toString());
      if (alreadyBooked) return res.status(400).json({ message: 'You have already booked a seat on this ride' });
      
      return res.status(400).json({ message: 'Unable to book ride' });
    }

    res.status(200).json({
      success: true,
      message: 'Successfully booked a seat!',
      ride
    });
  } catch (error) {
    console.error(error);
    res.status(500).json({ message: 'Server error while booking ride' });
  }
};

// @desc    Get rides associated with the current user (booked or posted)
// @route   GET /api/rides/my-trips
// @access  Private
const getMyRides = async (req, res) => {
  try {
    const userId = req.user._id;

    // Find rides where the user is EITHER the driver OR in the passengers array
    const rides = await Ride.find({
      $or: [
        { driver: userId },
        { 'passengers.user': userId }
      ]
    })
      .populate('driver', 'name email phoneNumber carModel carRegistrationNumber')
      .sort({ date: 1, time: 1 });

    res.status(200).json(rides);
  } catch (error) {
    console.error(error);
    res.status(500).json({ message: 'Server error while fetching your trips' });
  }
};

// @desc    Cancel a ride (Drivers only)
// @route   DELETE /api/rides/:id
// @access  Private
const cancelRide = async (req, res) => {
  try {
    const ride = await Ride.findOneAndUpdate(
      { _id: req.params.id, driver: req.user._id, status: 'active' },
      { status: 'cancelled' },
      { new: true }
    );

    if (!ride) {
      return res.status(404).json({ message: 'Ride not found or you are not authorized' });
    }

    res.status(200).json({ success: true, message: 'Ride cancelled successfully' });
  } catch (error) {
    console.error(error);
    res.status(500).json({ message: 'Server error while cancelling ride' });
  }
};

// @desc    Cancel a booking (Passengers only)
// @route   DELETE /api/rides/:id/book
// @access  Private
const cancelBooking = async (req, res) => {
  try {
    // Atomic pull passenger and increment seat
    const ride = await Ride.findOneAndUpdate(
      { 
        _id: req.params.id, 
        'passengers.user': req.user._id,
        status: 'active'
      },
      {
        $inc: { availableSeats: 1 },
        $pull: { passengers: { user: req.user._id } }
      },
      { new: true }
    );

    if (!ride) {
      return res.status(404).json({ message: 'Booking not found or ride is no longer active' });
    }

    res.status(200).json({ success: true, message: 'Booking cancelled successfully' });
  } catch (error) {
    console.error(error);
    res.status(500).json({ message: 'Server error while cancelling booking' });
  }
};

module.exports = {
  createRide,
  getAllRides,
  bookRide,
  getMyRides,
  cancelRide,
  cancelBooking
};
