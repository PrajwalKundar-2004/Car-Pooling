const express = require('express');
const router = express.Router();
const {
  createTicket,
  getUserTickets,
  getAllTickets,
  replyToTicket,
} = require('../controllers/supportController');
const { protect } = require('../middleware/authMiddleware');
const { protectAdmin } = require('../middleware/adminAuthMiddleware');

// @route   POST /api/support
// @desc    User creates a new ticket
// @access  Private
router.post('/', protect, createTicket);

// @route   GET /api/support/my-tickets
// @desc    Get tickets for logged-in user
// @access  Private
router.get('/my-tickets', protect, getUserTickets);

// @route   GET /api/support/all
// @desc    Get all tickets (Admin)
// @access  Private (Admin)
router.get('/all', protectAdmin, getAllTickets);

// @route   POST /api/support/:id/reply
// @desc    Reply to a ticket (Admin)
// @access  Private (Admin)
router.post('/:id/reply', protectAdmin, replyToTicket);

module.exports = router;
