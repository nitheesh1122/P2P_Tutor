const express = require('express');
const { check, validationResult } = require('express-validator');
const { authenticate, isStudent } = require('../middleware/auth');
const Review = require('../models/Review');
const Booking = require('../models/Booking');
const User = require('../models/User');

const router = express.Router();

// @route   POST api/reviews
// @desc    Create a new review
// @access  Private (Student)
router.post(
  '/',
  [
    authenticate,
    isStudent,
    [
      check('bookingId', 'Booking ID is required').not().isEmpty(),
      check('rating', 'Rating is required and must be between 1 and 5').isInt({ min: 1, max: 5 }),
      check('comment', 'Comment cannot be longer than 1000 characters').optional().isLength({ max: 1000 })
    ]
  ],
  async (req, res) => {
    const errors = validationResult(req);
    if (!errors.isEmpty()) {
      return res.status(400).json({ errors: errors.array() });
    }

    const { bookingId, rating, comment } = req.body;
    const studentId = req.user.id;

    try {
      // Check if booking exists and is completed
      const booking = await Booking.findOne({
        _id: bookingId,
        studentId,
        status: 'completed'
      });

      if (!booking) {
        return res.status(404).json({ 
          message: 'Booking not found, not completed, or not authorized' 
        });
      }

      // Check if review already exists for this booking
      const existingReview = await Review.findOne({ bookingId });
      if (existingReview) {
        return res.status(400).json({ 
          message: 'You have already reviewed this session' 
        });
      }

      // Create new review
      const review = new Review({
        bookingId,
        tutorId: booking.tutorId,
        studentId,
        rating,
        comment: comment || ''
      });

      await review.save();

      // Populate user details for response
      await review.populate('studentId', 'name');
      
      res.status(201).json(review);
    } catch (err) {
      console.error(err.message);
      if (err.kind === 'ObjectId') {
        return res.status(404).json({ message: 'Booking not found' });
      }
      res.status(500).send('Server Error');
    }
  }
);

// @route   GET api/reviews/tutor/:tutorId
// @desc    Get reviews for a tutor
// @access  Public
router.get('/tutor/:tutorId', async (req, res) => {
  try {
    const { tutorId } = req.params;
    const { limit = 10, page = 1 } = req.query;
    
    // Check if tutor exists
    const tutor = await User.findById(tutorId).select('role');
    if (!tutor || tutor.role !== 'tutor') {
      return res.status(404).json({ message: 'Tutor not found' });
    }

    const options = {
      page: parseInt(page, 10),
      limit: parseInt(limit, 10),
      sort: { createdAt: -1 },
      populate: [
        { 
          path: 'studentId', 
          select: 'name' 
        },
        {
          path: 'bookingId',
          select: 'date timeSlot'
        }
      ]
    };

    const reviews = await Review.paginate({ tutorId }, options);
    
    res.json({
      reviews: reviews.docs,
      total: reviews.totalDocs,
      totalPages: reviews.totalPages,
      currentPage: reviews.page
    });
  } catch (err) {
    console.error(err.message);
    if (err.kind === 'ObjectId') {
      return res.status(404).json({ message: 'Tutor not found' });
    }
    res.status(500).send('Server Error');
  }
});

// @route   GET api/reviews/me
// @desc    Get current user's reviews
// @access  Private
router.get('/me', authenticate, async (req, res) => {
  try {
    let query = {};
    
    if (req.user.role === 'tutor') {
      query.tutorId = req.user.id;
    } else {
      query.studentId = req.user.id;
    }

    const reviews = await Review.find(query)
      .populate(
        req.user.role === 'tutor' ? 'studentId' : 'tutorId',
        'name'
      )
      .populate('bookingId', 'date timeSlot')
      .sort({ createdAt: -1 });

    res.json(reviews);
  } catch (err) {
    console.error(err.message);
    res.status(500).send('Server Error');
  }
});

module.exports = router;
