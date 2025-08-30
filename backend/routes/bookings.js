const express = require('express');
const { check, validationResult } = require('express-validator');
const { authenticate, isStudent, isTutor } = require('../middleware/auth');
const Booking = require('../models/Booking');
const User = require('../models/User');
const { v4: uuidv4 } = require('uuid');

// Get socket.io instance
let io;
const setIO = (socketIO) => {
  io = socketIO;
};

const router = express.Router();

// @route   POST api/bookings
// @desc    Create a new booking
// @access  Private (Student)
router.post(
  '/',
  [authenticate, isStudent],
  [
    check('tutorId', 'Tutor ID is required').not().isEmpty(),
    check('date', 'Date is required').isISO8601(),
    check('timeSlot', 'Time slot is required').not().isEmpty()
  ],
  async (req, res) => {
    const errors = validationResult(req);
    if (!errors.isEmpty()) {
      return res.status(400).json({ errors: errors.array() });
    }

    const { tutorId, date, timeSlot } = req.body;
    const studentId = req.user.id;

    try {
      // Check if tutor exists and is approved
      const tutor = await User.findOne({ _id: tutorId, role: 'tutor', approved: true });
      if (!tutor) {
        return res.status(404).json({ message: 'Tutor not found or not approved' });
      }

      // Check if the selected slot is available
      const slotAvailable = tutor.availability.some(slot => 
        slot.date.getTime() === new Date(date).getTime() && 
        slot.timeSlot === timeSlot
      );

      if (!slotAvailable) {
        return res.status(400).json({ message: 'Selected time slot is not available' });
      }

      // Check for existing booking for the same slot
      const existingBooking = await Booking.findOne({
        tutorId,
        date: new Date(date),
        timeSlot,
        status: { $in: ['pending', 'confirmed'] }
      });

      if (existingBooking) {
        return res.status(400).json({ message: 'This time slot is already booked' });
      }

      // Create a unique meeting link
      const meetingLink = `https://meet.jit.si/tutor-${uuidv4()}`;

      // Create new booking
      const booking = new Booking({
        studentId,
        tutorId,
        date: new Date(date),
        timeSlot,
        meetingLink,
        status: 'pending'
      });

      await booking.save();

      // Populate user details for response
      await booking.populate('studentId', 'name email');
      await booking.populate('tutorId', 'name email');

      // Emit real-time notification to tutor
      if (io) {
        io.to(`user_${tutorId}`).emit('new_booking', {
          booking,
          message: 'You have a new booking request!'
        });
      }

      res.status(201).json(booking);
    } catch (err) {
      console.error(err.message);
      res.status(500).send('Server Error');
    }
  }
);

// @route   GET api/bookings
// @desc    Get user's bookings
// @access  Private
router.get('/', authenticate, async (req, res) => {
  try {
    let query = {};
    
    if (req.user.role === 'student') {
      query.studentId = req.user.id;
    } else if (req.user.role === 'tutor') {
      query.tutorId = req.user.id;
    } else {
      // Admin can see all bookings
      query = {};
    }

    const { status } = req.query;
    if (status) {
      query.status = status;
    }

    const bookings = await Booking.find(query)
      .populate('studentId', 'name email')
      .populate('tutorId', 'name email')
      .sort({ date: 1, timeSlot: 1 });

    res.json(bookings);
  } catch (err) {
    console.error(err.message);
    res.status(500).send('Server Error');
  }
});

// @route   PATCH api/bookings/:id
// @desc    Update booking status
// @access  Private
router.patch(
  '/:id',
  authenticate,
  [check('status', 'Status is required').isIn(['confirmed', 'cancelled', 'completed'])],
  async (req, res) => {
    const errors = validationResult(req);
    if (!errors.isEmpty()) {
      return res.status(400).json({ errors: errors.array() });
    }

    const { status } = req.body;

    try {
      let booking = await Booking.findById(req.params.id)
        .populate('studentId', 'name email')
        .populate('tutorId', 'name email');

      if (!booking) {
        return res.status(404).json({ message: 'Booking not found' });
      }

      // Check if user is authorized to update this booking
      if (
        req.user.role !== 'admin' &&
        booking.studentId._id.toString() !== req.user.id &&
        booking.tutorId._id.toString() !== req.user.id
      ) {
        return res.status(403).json({ message: 'Not authorized to update this booking' });
      }

      // Update booking status
      booking.status = status;
      booking.updatedAt = Date.now();
      
      await booking.save();

      // Emit real-time notification to both student and tutor
      if (io) {
        const notificationData = {
          booking,
          message: `Booking ${status} successfully!`
        };

        // Notify student
        io.to(`user_${booking.studentId._id}`).emit('booking_updated', notificationData);
        
        // Notify tutor
        io.to(`user_${booking.tutorId._id}`).emit('booking_updated', notificationData);
      }

      res.json(booking);
    } catch (err) {
      console.error(err.message);
      if (err.kind === 'ObjectId') {
        return res.status(404).json({ message: 'Booking not found' });
      }
      res.status(500).send('Server Error');
    }
  }
);

// @route   GET api/bookings/availability/:tutorId
// @desc    Get available time slots for a tutor
// @access  Public
router.get('/availability/:tutorId', async (req, res) => {
  try {
    const tutor = await User.findById(req.params.tutorId).select('availability');
    
    if (!tutor) {
      return res.status(404).json({ message: 'Tutor not found' });
    }
    
    // Get all future bookings for this tutor
    const now = new Date();
    const bookedSlots = await Booking.find({
      tutorId: req.params.tutorId,
      date: { $gte: now },
      status: { $in: ['pending', 'confirmed'] }
    }).select('date timeSlot');
    
    // Filter out past availability and mark booked slots
    const availability = tutor.availability
      .filter(slot => new Date(slot.date) >= now)
      .map(slot => {
        const isBooked = bookedSlots.some(
          booked => 
            booked.date.getTime() === slot.date.getTime() && 
            booked.timeSlot === slot.timeSlot
        );
        
        return {
          date: slot.date,
          timeSlot: slot.timeSlot,
          available: !isBooked
        };
      });
    
    res.json(availability);
  } catch (err) {
    console.error(err.message);
    if (err.kind === 'ObjectId') {
      return res.status(404).json({ message: 'Tutor not found' });
    }
    res.status(500).send('Server Error');
  }
});

module.exports = { router, setIO };
