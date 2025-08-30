const mongoose = require('mongoose');
const bcrypt = require('bcryptjs');
require('dotenv').config();

// Import models
const User = require('./models/User');
const Booking = require('./models/Booking');
const Review = require('./models/Review');

// Sample tutors data
const sampleTutors = [
  {
    name: 'Dr. Sarah Johnson',
    email: 'sarah.johnson@email.com',
    password: 'password123',
    role: 'tutor',
    bio: 'Experienced mathematics professor with 10+ years of teaching experience. Specializing in calculus, algebra, and statistics.',
    subjects: ['Mathematics', 'Calculus', 'Algebra', 'Statistics'],
    hourlyRate: 45,
    rating: 4.8,
    approved: true,
    availability: [
      {
        date: new Date('2024-01-15'),
        timeSlots: ['09:00', '10:00', '14:00', '15:00'],
        isBooked: false
      },
      {
        date: new Date('2024-01-16'),
        timeSlots: ['09:00', '11:00', '13:00', '16:00'],
        isBooked: false
      }
    ]
  },
  {
    name: 'Prof. Michael Chen',
    email: 'michael.chen@email.com',
    password: 'password123',
    role: 'tutor',
    bio: 'Computer Science expert with focus on programming, algorithms, and software development. Former Google engineer.',
    subjects: ['Computer Science', 'JavaScript', 'Python', 'Algorithms'],
    hourlyRate: 60,
    rating: 4.9,
    approved: true,
    availability: [
      {
        date: new Date('2024-01-15'),
        timeSlots: ['10:00', '11:00', '15:00', '16:00'],
        isBooked: false
      },
      {
        date: new Date('2024-01-17'),
        timeSlots: ['09:00', '12:00', '14:00', '17:00'],
        isBooked: false
      }
    ]
  },
  {
    name: 'Dr. Emily Rodriguez',
    email: 'emily.rodriguez@email.com',
    password: 'password123',
    role: 'tutor',
    bio: 'English literature specialist with expertise in creative writing, essay composition, and literary analysis.',
    subjects: ['English Literature', 'Creative Writing', 'Essay Writing', 'Grammar'],
    hourlyRate: 35,
    rating: 4.7,
    approved: true,
    availability: [
      {
        date: new Date('2024-01-16'),
        timeSlots: ['10:00', '11:00', '13:00', '14:00'],
        isBooked: false
      },
      {
        date: new Date('2024-01-18'),
        timeSlots: ['09:00', '10:00', '15:00', '16:00'],
        isBooked: false
      }
    ]
  },
  {
    name: 'Prof. David Kim',
    email: 'david.kim@email.com',
    password: 'password123',
    role: 'tutor',
    bio: 'Physics researcher and educator specializing in mechanics, thermodynamics, and quantum physics.',
    subjects: ['Physics', 'Mechanics', 'Thermodynamics', 'Quantum Physics'],
    hourlyRate: 50,
    rating: 4.6,
    approved: true,
    availability: [
      {
        date: new Date('2024-01-15'),
        timeSlots: ['11:00', '12:00', '16:00', '17:00'],
        isBooked: false
      },
      {
        date: new Date('2024-01-19'),
        timeSlots: ['09:00', '11:00', '13:00', '15:00'],
        isBooked: false
      }
    ]
  },
  {
    name: 'Dr. Lisa Thompson',
    email: 'lisa.thompson@email.com',
    password: 'password123',
    role: 'tutor',
    bio: 'Chemistry expert with industrial experience. Specializing in organic chemistry, biochemistry, and laboratory techniques.',
    subjects: ['Chemistry', 'Organic Chemistry', 'Biochemistry', 'Lab Techniques'],
    hourlyRate: 40,
    rating: 4.5,
    approved: true,
    availability: [
      {
        date: new Date('2024-01-16'),
        timeSlots: ['09:00', '10:00', '14:00', '15:00'],
        isBooked: false
      },
      {
        date: new Date('2024-01-20'),
        timeSlots: ['10:00', '11:00', '13:00', '16:00'],
        isBooked: false
      }
    ]
  }
];

// Sample students data
const sampleStudents = [
  {
    name: 'Alex Johnson',
    email: 'alex.johnson@email.com',
    password: 'password123',
    role: 'student',
    bio: 'High school student passionate about mathematics and computer science.',
    subjects: ['Mathematics', 'Computer Science']
  },
  {
    name: 'Maria Garcia',
    email: 'maria.garcia@email.com',
    password: 'password123',
    role: 'student',
    bio: 'College student studying English literature and creative writing.',
    subjects: ['English Literature', 'Creative Writing']
  },
  {
    name: 'James Wilson',
    email: 'james.wilson@email.com',
    password: 'password123',
    role: 'student',
    bio: 'University student majoring in physics and engineering.',
    subjects: ['Physics', 'Engineering']
  },
  {
    name: 'Sophie Brown',
    email: 'sophie.brown@email.com',
    password: 'password123',
    role: 'student',
    bio: 'High school student interested in chemistry and biology.',
    subjects: ['Chemistry', 'Biology']
  }
];

// Sample bookings data
const sampleBookings = [
  {
    date: new Date('2024-01-15'),
    timeSlot: '09:00',
    status: 'completed',
    meetingLink: 'https://meet.google.com/sample-link-1'
  },
  {
    date: new Date('2024-01-16'),
    timeSlot: '10:00',
    status: 'confirmed',
    meetingLink: 'https://meet.google.com/sample-link-2'
  },
  {
    date: new Date('2024-01-17'),
    timeSlot: '14:00',
    status: 'pending',
    meetingLink: ''
  }
];

// Sample reviews data
const sampleReviews = [
  {
    rating: 5,
    comment: 'Excellent tutor! Sarah explained calculus concepts very clearly and was very patient with my questions.'
  },
  {
    rating: 4,
    comment: 'Great session with Michael. He helped me understand JavaScript concepts better.'
  },
  {
    rating: 5,
    comment: 'Emily is an amazing English tutor. Her feedback on my essay was incredibly helpful.'
  }
];

async function seedDatabase() {
  try {
    // Connect to MongoDB
    await mongoose.connect(process.env.MONGODB_URI || 'mongodb://localhost:27017/tutor');
    console.log('Connected to MongoDB');

    // Clear existing data
    await User.deleteMany({});
    await Booking.deleteMany({});
    await Review.deleteMany({});
    console.log('Cleared existing data');

    // Create tutors
    const createdTutors = [];
    for (const tutorData of sampleTutors) {
      const tutor = new User(tutorData);
      await tutor.save();
      createdTutors.push(tutor);
      console.log(`Created tutor: ${tutor.name}`);
    }

    // Create students
    const createdStudents = [];
    for (const studentData of sampleStudents) {
      const student = new User(studentData);
      await student.save();
      createdStudents.push(student);
      console.log(`Created student: ${student.name}`);
    }

    // Create bookings
    const createdBookings = [];
    for (let i = 0; i < sampleBookings.length; i++) {
      const bookingData = {
        ...sampleBookings[i],
        studentId: createdStudents[i % createdStudents.length]._id,
        tutorId: createdTutors[i % createdTutors.length]._id
      };
      const booking = new Booking(bookingData);
      await booking.save();
      createdBookings.push(booking);
      console.log(`Created booking: ${booking._id}`);
    }

    // Create reviews
    for (let i = 0; i < sampleReviews.length; i++) {
      const reviewData = {
        ...sampleReviews[i],
        bookingId: createdBookings[i]._id,
        studentId: createdStudents[i % createdStudents.length]._id,
        tutorId: createdTutors[i % createdTutors.length]._id
      };
      const review = new Review(reviewData);
      await review.save();
      console.log(`Created review: ${review._id}`);
    }

    console.log('Database seeded successfully!');
    console.log(`Created ${createdTutors.length} tutors`);
    console.log(`Created ${createdStudents.length} students`);
    console.log(`Created ${createdBookings.length} bookings`);
    console.log(`Created ${sampleReviews.length} reviews`);

  } catch (error) {
    console.error('Error seeding database:', error);
  } finally {
    await mongoose.disconnect();
    console.log('Disconnected from MongoDB');
  }
}

// Run the seeding function
seedDatabase();
