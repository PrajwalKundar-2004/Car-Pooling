const SupportTicket = require('../models/SupportTicket');
const User = require('../models/User');
const { sendTicketConfirmation, sendTicketReply } = require('../utils/emailService');

// @desc    Create a new support ticket
// @route   POST /api/support
// @access  Private (User)
const createTicket = async (req, res) => {
  try {
    const { subject, message } = req.body;
    
    if (!subject || !message) {
      return res.status(400).json({ message: 'Subject and message are required' });
    }

    const ticket = await SupportTicket.create({
      user: req.user._id,
      subject,
      message,
    });

    const user = await User.findById(req.user._id);

    // Send confirmation email asynchronously
    sendTicketConfirmation(user.email, user.name, subject);

    res.status(201).json({
      success: true,
      message: 'Support ticket created successfully',
      ticket,
    });
  } catch (error) {
    console.error(error);
    res.status(500).json({ message: 'Server error while creating ticket' });
  }
};

// @desc    Get user's support tickets
// @route   GET /api/support/my-tickets
// @access  Private (User)
const getUserTickets = async (req, res) => {
  try {
    const tickets = await SupportTicket.find({ user: req.user._id }).sort({ createdAt: -1 });
    res.status(200).json(tickets);
  } catch (error) {
    console.error(error);
    res.status(500).json({ message: 'Server error while fetching your tickets' });
  }
};

// @desc    Get all support tickets
// @route   GET /api/support/all
// @access  Private (Admin)
const getAllTickets = async (req, res) => {
  try {
    const tickets = await SupportTicket.find().populate('user', 'name email').sort({ createdAt: -1 });
    res.status(200).json(tickets);
  } catch (error) {
    console.error(error);
    res.status(500).json({ message: 'Server error while fetching all tickets' });
  }
};

// @desc    Reply to a support ticket
// @route   POST /api/support/:id/reply
// @access  Private (Admin)
const replyToTicket = async (req, res) => {
  try {
    const { replyMessage } = req.body;
    
    if (!replyMessage) {
      return res.status(400).json({ message: 'Reply message is required' });
    }

    const ticket = await SupportTicket.findById(req.params.id).populate('user', 'name email');
    
    if (!ticket) {
      return res.status(404).json({ message: 'Ticket not found' });
    }

    ticket.adminReply = replyMessage;
    ticket.status = 'Closed';
    await ticket.save();

    // Send reply email asynchronously
    sendTicketReply(ticket.user.email, ticket.user.name, ticket.subject, replyMessage);

    res.status(200).json({
      success: true,
      message: 'Reply sent successfully',
      ticket,
    });
  } catch (error) {
    console.error(error);
    res.status(500).json({ message: 'Server error while replying to ticket' });
  }
};

module.exports = {
  createTicket,
  getUserTickets,
  getAllTickets,
  replyToTicket,
};
