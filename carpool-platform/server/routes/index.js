const express = require('express');
const router = express.Router();

// 1. Import all specific routers
const authRoutes = require('./authRoutes');
const adminAuthRoutes = require('./adminAuthRoutes');
const userRoutes = require('./userRoutes');
const rideRoutes = require('./rideRoutes');
const supportRoutes = require('./supportRoutes');

// 2. Mount them to their respective paths
router.use('/auth', authRoutes);
router.use('/admin', adminAuthRoutes);
router.use('/users', userRoutes);
router.use('/rides', rideRoutes);
router.use('/support', supportRoutes);
// router.use('/rides', rideRoutes);
// router.use('/bookings', bookingRoutes);

module.exports = router;
