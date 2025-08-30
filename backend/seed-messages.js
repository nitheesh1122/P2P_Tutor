const mongoose = require('mongoose');
require('dotenv').config();

// Import models
const User = require('./models/User');
const Booking = require('./models/Booking');
const Message = require('./models/Message');

// Sample messages data
const sampleMessages = [
  {
    content: 'Hi! I\'m interested in booking a session for Mathematics. Are you available this week?',
    messageType: 'text'
  },
  {
    content: 'Yes, I have availability on Tuesday and Thursday. What time works best for you?',
    messageType: 'text'
  },
  {
    content: 'Tuesday at 2 PM would be perfect. Can we focus on calculus?',
    messageType: 'text'
  },
  {
    content: 'Absolutely! I\'ll prepare some calculus materials for our session.',
    messageType: 'text'
  },
  {
    content: 'Great! I\'m looking forward to our session. See you Tuesday!',
    messageType: 'text'
  }
];

async function seedMessages() {
  try {
    // Connect to MongoDB
    await mongoose.connect(process.env.MONGODB_URI || 'mongodb://localhost:27017/tutor');
    console.log('Connected to MongoDB');

    // Get existing bookings
    const bookings = await Booking.find().populate('studentId').populate('tutorId');
    
    if (bookings.length === 0) {
      console.log('No bookings found. Please run seed-data.js first.');
      return;
    }

    // Clear existing messages
    await Message.deleteMany({});
    console.log('Cleared existing messages');

    // Create messages for each booking
    for (const booking of bookings) {
      const messages = [];
      
      for (let i = 0; i < sampleMessages.length; i++) {
        const messageData = {
          ...sampleMessages[i],
          senderId: i % 2 === 0 ? booking.studentId._id : booking.tutorId._id,
          receiverId: i % 2 === 0 ? booking.tutorId._id : booking.studentId._id,
          bookingId: booking._id,
          createdAt: new Date(Date.now() - (sampleMessages.length - i) * 60000) // 1 minute apart
        };
        
        messages.push(messageData);
      }

      // Save messages
      for (const messageData of messages) {
        const message = new Message(messageData);
        await message.save();
        console.log(`Created message: ${messageData.content.substring(0, 30)}...`);
      }
    }

    console.log('Messages seeded successfully!');

  } catch (error) {
    console.error('Error seeding messages:', error);
  } finally {
    await mongoose.disconnect();
    console.log('Disconnected from MongoDB');
  }
}

// Run the seeding function
seedMessages();
