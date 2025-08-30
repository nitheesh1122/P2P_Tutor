const express = require('express');
const { check, validationResult } = require('express-validator');
const { authenticate, isAdmin } = require('../middleware/auth');
const User = require('../models/User');
const Booking = require('../models/Booking');
const Review = require('../models/Review');

const router = express.Router();

// @route   GET api/admin/users
// @desc    Get all users (paginated)
// @access  Private (Admin)
router.get('/users', [authenticate, isAdmin], async (req, res) => {
  try {
    const { role, search, page = 1, limit = 10 } = req.query;
    
    const query = {};
    
    if (role) {
      query.role = role;
    }
    
    if (search) {
      query.$or = [
        { name: { $regex: search, $options: 'i' } },
        { email: { $regex: search, $options: 'i' } }
      ];
    }
    
    const options = {
      page: parseInt(page, 10),
      limit: parseInt(limit, 10),
      select: '-password',
      sort: { createdAt: -1 }
    };
    
    const users = await User.paginate(query, options);
    
    res.json({
      users: users.docs,
      total: users.totalDocs,
      totalPages: users.totalPages,
      currentPage: users.page
    });
  } catch (err) {
    console.error(err.message);
    res.status(500).send('Server Error');
  }
});

// @route   PATCH api/admin/users/:id/approve
// @desc    Approve/reject a tutor
// @access  Private (Admin)
router.patch(
  '/users/:id/approve',
  [
    authenticate, 
    isAdmin,
    check('approved', 'Approval status is required').isBoolean()
  ],
  async (req, res) => {
    const errors = validationResult(req);
    if (!errors.isEmpty()) {
      return res.status(400).json({ errors: errors.array() });
    }

    try {
      const user = await User.findById(req.params.id);
      
      if (!user) {
        return res.status(404).json({ message: 'User not found' });
      }
      
      if (user.role !== 'tutor') {
        return res.status(400).json({ message: 'Only tutors can be approved' });
      }
      
      user.approved = req.body.approved;
      await user.save();
      
      // Remove password from response
      const userObj = user.toObject();
      delete userObj.password;
      
      res.json(userObj);
    } catch (err) {
      console.error(err.message);
      if (err.kind === 'ObjectId') {
        return res.status(404).json({ message: 'User not found' });
      }
      res.status(500).send('Server Error');
    }
  }
);

// @route   DELETE api/admin/users/:id
// @desc    Delete a user
// @access  Private (Admin)
router.delete('/users/:id', [authenticate, isAdmin], async (req, res) => {
  try {
    const user = await User.findById(req.params.id);
    
    if (!user) {
      return res.status(404).json({ message: 'User not found' });
    }
    
    // Prevent deleting admin accounts
    if (user.role === 'admin') {
      return res.status(403).json({ message: 'Cannot delete admin accounts' });
    }
    
    // Delete user's bookings, reviews, and messages
    await Promise.all([
      Booking.deleteMany({ 
        $or: [
          { studentId: user._id },
          { tutorId: user._id }
        ]
      }),
      Review.deleteMany({
        $or: [
          { studentId: user._id },
          { tutorId: user._id }
        ]
      }),
      // Note: You might want to handle messages separately
    ]);
    
    // Finally, delete the user
    await user.remove();
    
    res.json({ message: 'User deleted successfully' });
  } catch (err) {
    console.error(err.message);
    if (err.kind === 'ObjectId') {
      return res.status(404).json({ message: 'User not found' });
    }
    res.status(500).send('Server Error');
  }
});

// @route   GET api/admin/bookings
// @desc    Get all bookings (paginated)
// @access  Private (Admin)
router.get('/bookings', [authenticate, isAdmin], async (req, res) => {
  try {
    const { status, studentId, tutorId, page = 1, limit = 10 } = req.query;
    
    const query = {};
    
    if (status) {
      query.status = status;
    }
    
    if (studentId) {
      query.studentId = studentId;
    }
    
    if (tutorId) {
      query.tutorId = tutorId;
    }
    
    const options = {
      page: parseInt(page, 10),
      limit: parseInt(limit, 10),
      sort: { date: -1, timeSlot: 1 },
      populate: [
        { path: 'studentId', select: 'name email' },
        { path: 'tutorId', select: 'name email' }
      ]
    };
    
    const bookings = await Booking.paginate(query, options);
    
    res.json({
      bookings: bookings.docs,
      total: bookings.totalDocs,
      totalPages: bookings.totalPages,
      currentPage: bookings.page
    });
  } catch (err) {
    console.error(err.message);
    res.status(500).send('Server Error');
  }
});

// @route   DELETE api/admin/reviews/:id
// @desc    Delete a review
// @access  Private (Admin)
router.delete('/reviews/:id', [authenticate, isAdmin], async (req, res) => {
  try {
    const review = await Review.findById(req.params.id);
    
    if (!review) {
      return res.status(404).json({ message: 'Review not found' });
    }
    
    await review.remove();
    
    // Recalculate tutor's average rating
    const tutorId = review.tutorId;
    const result = await Review.aggregate([
      { $match: { tutorId: tutorId } },
      { $group: { _id: null, averageRating: { $avg: '$rating' } } }
    ]);
    
    // Update tutor's rating
    if (result.length > 0) {
      await User.findByIdAndUpdate(tutorId, { rating: result[0].averageRating });
    } else {
      await User.findByIdAndUpdate(tutorId, { rating: 0 });
    }
    
    res.json({ message: 'Review deleted successfully' });
  } catch (err) {
    console.error(err.message);
    if (err.kind === 'ObjectId') {
      return res.status(404).json({ message: 'Review not found' });
    }
    res.status(500).send('Server Error');
  }
});

// @route   GET api/admin/stats
// @desc    Get platform statistics
// @access  Private (Admin)
router.get('/stats', [authenticate, isAdmin], async (req, res) => {
  try {
    const [
      totalStudents,
      totalTutors,
      totalBookings,
      totalRevenue,
      recentBookings
    ] = await Promise.all([
      User.countDocuments({ role: 'student' }),
      User.countDocuments({ role: 'tutor', approved: true }),
      Booking.countDocuments(),
      // Calculate total revenue (this is a simplified example)
      Booking.aggregate([
        { $match: { status: 'completed' } },
        { $lookup: { from: 'users', localField: 'tutorId', foreignField: '_id', as: 'tutor' } },
        { $unwind: '$tutor' },
        { $group: { _id: null, total: { $sum: '$tutor.hourlyRate' } } }
      ]),
      Booking.find()
        .sort({ createdAt: -1 })
        .limit(5)
        .populate('studentId', 'name')
        .populate('tutorId', 'name')
        .select('date timeSlot status')
    ]);
    
    res.json({
      totalStudents,
      totalTutors,
      totalBookings,
      totalRevenue: totalRevenue[0]?.total || 0,
      recentBookings
    });
  } catch (err) {
    console.error(err.message);
    res.status(500).send('Server Error');
  }
});

module.exports = router;
