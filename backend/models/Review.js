const mongoose = require('mongoose');

const reviewSchema = new mongoose.Schema({
  bookingId: {
    type: mongoose.Schema.Types.ObjectId,
    ref: 'Booking',
    required: true
  },
  tutorId: {
    type: mongoose.Schema.Types.ObjectId,
    ref: 'User',
    required: true
  },
  studentId: {
    type: mongoose.Schema.Types.ObjectId,
    ref: 'User',
    required: true
  },
  rating: {
    type: Number,
    required: true,
    min: 1,
    max: 5
  },
  comment: {
    type: String,
    trim: true,
    maxlength: 1000
  },
  createdAt: {
    type: Date,
    default: Date.now
  }
});

// Prevent duplicate reviews for the same booking
reviewSchema.index({ bookingId: 1 }, { unique: true });

// Update tutor's average rating after a new review
reviewSchema.post('save', async function() {
  const Tutor = this.model('User');
  const result = await this.model('Review').aggregate([
    { $match: { tutorId: this.tutorId } },
    { $group: { _id: null, averageRating: { $avg: '$rating' } } }
  ]);
  
  if (result.length > 0) {
    await Tutor.findByIdAndUpdate(this.tutorId, { rating: result[0].averageRating });
  }
});

module.exports = mongoose.model('Review', reviewSchema);
