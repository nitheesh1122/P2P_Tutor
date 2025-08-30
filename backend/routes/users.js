const express = require('express');
const router = express.Router();
const { check, validationResult } = require('express-validator');
const { authenticate } = require('../middleware/auth');
const User = require('../models/User');
const Booking = require('../models/Booking');
const Review = require('../models/Review');

// @route   GET api/users/tutors
// @desc    Get all tutors
// @access  Public
router.get('/tutors', async (req, res) => {
  try {
    const { subject, minRating = 0, search = '', page = 1, limit = 12 } = req.query;
    const skip = (parseInt(page) - 1) * parseInt(limit);
    
    const query = { 
      role: 'tutor',
      approved: true,
      rating: { $gte: parseFloat(minRating) }
    };
    
    if (subject) {
      query.subjects = { $in: [new RegExp(subject, 'i')] };
    }
    
    if (search) {
      query.$or = [
        { name: { $regex: search, $options: 'i' } },
        { subjects: { $in: [new RegExp(search, 'i')] } },
        { bio: { $regex: search, $options: 'i' } }
      ];
    }
    
    const totalTutors = await User.countDocuments(query);
    const totalPages = Math.ceil(totalTutors / parseInt(limit));
    
    const tutors = await User.find(query)
      .select('-password')
      .sort({ rating: -1 })
      .skip(skip)
      .limit(parseInt(limit));
      
    res.json({
      data: tutors,
      totalPages,
      currentPage: parseInt(page),
      totalTutors,
      hasNextPage: parseInt(page) < totalPages,
      hasPrevPage: parseInt(page) > 1
    });
  } catch (err) {
    console.error(err.message);
    res.status(500).send('Server Error');
  }
});

// @route   GET api/users/tutors/:id
// @desc    Get tutor by ID
// @access  Public
router.get('/tutors/:id', async (req, res) => {
  try {
    const tutor = await User.findById(req.params.id).select('-password');

    if (!tutor || tutor.role !== 'tutor') {
      return res.status(404).json({ message: 'Tutor not found' });
    }

    // Get reviews for this tutor
    const reviews = await Review.find({ tutorId: req.params.id })
      .populate('studentId', 'name')
      .sort({ createdAt: -1 })
      .limit(5);

    const tutorData = tutor.toObject();
    tutorData.reviews = reviews;

    res.json(tutorData);
  } catch (err) {
    console.error(err.message);
    if (err.kind === 'ObjectId') {
      return res.status(404).json({ message: 'Tutor not found' });
    }
    res.status(500).send('Server Error');
  }
});

// @route   GET api/users/tutors/:id/availability
// @desc    Get tutor's availability
// @access  Public
router.get('/tutors/:id/availability', async (req, res) => {
  try {
    const tutor = await User.findById(req.params.id).select('availability');
    
    if (!tutor || tutor.role !== 'tutor') {
      return res.status(404).json({ message: 'Tutor not found' });
    }
    
    // Filter out booked slots
    const bookedSlots = await Booking.find({
      tutorId: req.params.id,
      status: { $in: ['pending', 'confirmed'] },
      date: { $gte: new Date() }
    }).select('date timeSlot');
    
    const availability = tutor.availability.map(slot => {
      const booked = bookedSlots.some(
        booked => 
          booked.date.getTime() === slot.date.getTime() && 
          booked.timeSlot === slot.timeSlot
      );
      
      return {
        ...slot.toObject(),
        isBooked: booked
      };
    });
    
    res.json(availability);
  } catch (err) {
    console.error(err.message);
    res.status(500).send('Server Error');
  }
});

// @route   PUT api/users/profile
// @desc    Update user profile
// @access  Private
router.put('/profile', 
  authenticate,
  [
    check('name', 'Name is required').not().isEmpty(),
    check('email', 'Please include a valid email').isEmail()
  ],
  async (req, res) => {
    const errors = validationResult(req);
    if (!errors.isEmpty()) {
      return res.status(400).json({ errors: errors.array() });
    }

    const { name, email, bio, subjects, hourlyRate, availability } = req.body;
    
    try {
      let user = await User.findById(req.user.id);
      
      if (!user) {
        return res.status(404).json({ message: 'User not found' });
      }
      
      // Check if email is already taken by another user
      if (email !== user.email) {
        const existingUser = await User.findOne({ email });
        if (existingUser) {
          return res.status(400).json({ message: 'Email already in use' });
        }
      }
      
      // Update user fields
      user.name = name;
      user.email = email;
      user.bio = bio || user.bio;
      
      // Only update these fields for tutors
      if (user.role === 'tutor') {
        user.subjects = subjects || user.subjects;
        user.hourlyRate = hourlyRate || user.hourlyRate;
        
        if (availability) {
          user.availability = availability;
        }
      }
      
      await user.save();
      
      // Remove password from response
      user = user.toObject();
      delete user.password;
      
      res.json(user);
    } catch (err) {
      console.error(err.message);
      res.status(500).send('Server Error');
    }
  }
);

module.exports = router;
