const express = require('express');
const router = express.Router();
const { authenticate } = require('../middleware/auth');
const Message = require('../models/Message');
const User = require('../models/User');
const Booking = require('../models/Booking');

// @route   GET api/messages/booking/:bookingId
// @desc    Get messages for a specific booking
// @access  Private
router.get('/booking/:bookingId', authenticate, async (req, res) => {
  try {
    const { bookingId } = req.params;
    const { page = 1, limit = 50 } = req.query;
    const skip = (parseInt(page) - 1) * parseInt(limit);

    // Verify user has access to this booking
    const booking = await Booking.findById(bookingId);
    if (!booking) {
      return res.status(404).json({ message: 'Booking not found' });
    }

    if (booking.studentId.toString() !== req.user.id && 
        booking.tutorId.toString() !== req.user.id) {
      return res.status(403).json({ message: 'Access denied' });
    }

    const messages = await Message.find({ bookingId })
      .populate('senderId', 'name')
      .populate('receiverId', 'name')
      .sort({ createdAt: -1 })
      .skip(skip)
      .limit(parseInt(limit));

    const totalMessages = await Message.countDocuments({ bookingId });

    res.json({
      messages: messages.reverse(), // Return in chronological order
      totalMessages,
      currentPage: parseInt(page),
      totalPages: Math.ceil(totalMessages / parseInt(limit))
    });
  } catch (err) {
    console.error(err.message);
    res.status(500).send('Server Error');
  }
});

// @route   POST api/messages
// @desc    Send a new message
// @access  Private
router.post('/', authenticate, async (req, res) => {
  try {
    const { receiverId, bookingId, content, messageType = 'text', fileUrl = null } = req.body;

    // Validate required fields
    if (!receiverId || !bookingId || !content) {
      return res.status(400).json({ message: 'Missing required fields' });
    }

    // Verify booking exists and user is part of it
    const booking = await Booking.findById(bookingId);
    if (!booking) {
      return res.status(404).json({ message: 'Booking not found' });
    }

    if (booking.studentId.toString() !== req.user.id && 
        booking.tutorId.toString() !== req.user.id) {
      return res.status(403).json({ message: 'Access denied' });
    }

    // Verify receiver is part of the booking
    if (booking.studentId.toString() !== receiverId && 
        booking.tutorId.toString() !== receiverId) {
      return res.status(400).json({ message: 'Invalid receiver' });
    }

    const message = new Message({
      senderId: req.user.id,
      receiverId,
      bookingId,
      content,
      messageType,
      fileUrl
    });

    await message.save();

    // Populate sender and receiver info
    await message.populate('senderId', 'name');
    await message.populate('receiverId', 'name');

    res.json(message);
  } catch (err) {
    console.error(err.message);
    res.status(500).send('Server Error');
  }
});

// @route   PUT api/messages/:id/read
// @desc    Mark message as read
// @access  Private
router.put('/:id/read', authenticate, async (req, res) => {
  try {
    const message = await Message.findById(req.params.id);
    
    if (!message) {
      return res.status(404).json({ message: 'Message not found' });
    }

    // Only receiver can mark message as read
    if (message.receiverId.toString() !== req.user.id) {
      return res.status(403).json({ message: 'Access denied' });
    }

    message.isRead = true;
    await message.save();

    res.json(message);
  } catch (err) {
    console.error(err.message);
    res.status(500).send('Server Error');
  }
});

// @route   GET api/messages/conversations
// @desc    Get user's conversations
// @access  Private
router.get('/conversations', authenticate, async (req, res) => {
  try {
    // Get all bookings where user is involved
    const bookings = await Booking.find({
      $or: [
        { studentId: req.user.id },
        { tutorId: req.user.id }
      ]
    }).populate('studentId', 'name')
      .populate('tutorId', 'name');

    // Get latest message for each booking
    const conversations = await Promise.all(
      bookings.map(async (booking) => {
        const latestMessage = await Message.findOne({ bookingId: booking._id })
          .sort({ createdAt: -1 })
          .populate('senderId', 'name');

        const unreadCount = await Message.countDocuments({
          bookingId: booking._id,
          receiverId: req.user.id,
          isRead: false
        });

        return {
          bookingId: booking._id,
          booking,
          latestMessage,
          unreadCount
        };
      })
    );

    // Sort by latest message
    conversations.sort((a, b) => {
      if (!a.latestMessage) return 1;
      if (!b.latestMessage) return -1;
      return b.latestMessage.createdAt - a.latestMessage.createdAt;
    });

    res.json(conversations);
  } catch (err) {
    console.error(err.message);
    res.status(500).send('Server Error');
  }
});

module.exports = router;
