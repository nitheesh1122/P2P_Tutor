/**
 * @typedef {Object} User
 * @property {string} id - The unique identifier of the user
 * @property {string} name - The full name of the user
 * @property {string} email - The email address of the user
 * @property {'student'|'tutor'|'admin'} role - The role of the user
 * @property {string} [bio] - Optional biography of the user
 * @property {string[]} [subjects] - Optional array of subjects the tutor teaches
 * @property {number} [hourlyRate] - Optional hourly rate for tutors
 * @property {number} [rating] - Optional average rating of the tutor
 * @property {boolean} approved - Whether the tutor is approved
 * @property {AvailabilitySlot[]} [availability] - Optional availability slots
 * @property {string} [profilePicture] - URL to the user's profile picture
 * @property {string} createdAt - ISO timestamp of when the user was created
 * @property {string} updatedAt - ISO timestamp of when the user was last updated
 */

/**
 * @typedef {Object} AuthUser
 * @extends {Omit<User, 'password'>}
 * @property {string} token - JWT token for authentication
 */

/**
 * @typedef {Object} AvailabilitySlot
 * @property {string} date - Date string in YYYY-MM-DD format
 * @property {string[]} timeSlots - Array of time slots in HH:MM format
 * @property {boolean} [isBooked] - Whether the slot is already booked
 */

/**
 * @typedef {Object} Booking
 * @property {string} id - Unique identifier for the booking
 * @property {string} studentId - ID of the student who made the booking
 * @property {string} tutorId - ID of the tutor being booked
 * @property {string} date - Date of the booking in YYYY-MM-DD format
 * @property {string} timeSlot - Time slot of the booking in HH:MM format
 * @property {'pending'|'confirmed'|'cancelled'|'completed'} status - Status of the booking
 * @property {string} meetingLink - URL for the virtual meeting
 * @property {string} createdAt - ISO timestamp of when the booking was created
 * @property {string} updatedAt - ISO timestamp of when the booking was last updated
 * @property {Object} [student] - Optional student details
 * @property {string} student.id - Student ID
 * @property {string} student.name - Student's name
 * @property {string} student.email - Student's email
 * @property {Object} [tutor] - Optional tutor details
 * @property {string} tutor.id - Tutor ID
 * @property {string} tutor.name - Tutor's name
 * @property {string} tutor.email - Tutor's email
 * @property {number} [tutor.hourlyRate] - Tutor's hourly rate
 */

/**
 * @typedef {Object} Review
 * @property {string} id - Unique identifier for the review
 * @property {string} bookingId - ID of the associated booking
 * @property {string} tutorId - ID of the tutor being reviewed
 * @property {string} studentId - ID of the student who wrote the review
 * @property {number} rating - Rating from 1 to 5
 * @property {string} comment - Review comment
 * @property {string} createdAt - ISO timestamp of when the review was created
 * @property {Object} [student] - Optional student details
 * @property {string} student.id - Student ID
 * @property {string} student.name - Student's name
 * @property {Object} [booking] - Optional booking details
 * @property {string} booking.date - Date of the booked session
 * @property {string} booking.timeSlot - Time slot of the booked session
 */

/**
 * @typedef {Object} Message
 * @property {string} id - Unique identifier for the message
 * @property {string} bookingId - ID of the associated booking
 * @property {string} senderId - ID of the message sender
 * @property {string} text - Message content
 * @property {boolean} isRead - Whether the message has been read
 * @property {string} createdAt - ISO timestamp of when the message was sent
 * @property {Object} [sender] - Optional sender details
 * @property {string} sender.id - Sender's ID
 * @property {string} sender.name - Sender's name
 * @property {string} sender.role - Sender's role (student/tutor/admin)
 */

// Form Data Types

/**
 * @typedef {Object} LoginFormData
 * @property {string} email - User's email address
 * @property {string} password - User's password
 */

/**
 * @typedef {LoginFormData & { name: string, role: 'student'|'tutor' }} RegisterFormData
 */

/**
 * @typedef {Object} ProfileFormData
 * @property {string} name - User's full name
 * @property {string} email - User's email address
 * @property {string} [bio] - Optional biography
 * @property {string[]} [subjects] - Optional array of subjects (for tutors)
 * @property {number} [hourlyRate] - Optional hourly rate (for tutors)
 * @property {AvailabilitySlot[]} [availability] - Optional availability slots (for tutors)
 */

// API Response Types

/**
 * @template T
 * @typedef {Object} PaginatedResponse
 * @property {T[]} data - Array of items
 * @property {number} total - Total number of items
 * @property {number} page - Current page number
 * @property {number} limit - Number of items per page
 * @property {number} totalPages - Total number of pages
 */

// Socket Event Types

/**
 * @typedef {Object} SocketEvents
 * @property {(bookingId: string) => void} 'chat:join' - Join a chat room
 * @property {(message: Omit<Message, 'id'|'createdAt'|'isRead'>) => void} 'chat:message' - Send a chat message
 * @property {(message: Message) => void} 'chat:message:received' - Receive a chat message
 * @property {(data: { bookingId: string, x: number, y: number, type: 'start'|'draw'|'end', color: string, size: number }) => void} 'whiteboard:draw' - Whiteboard drawing event
 * @property {(data: { bookingId: string, userId: string }) => void} 'meeting:join' - Join a meeting
 * @property {(data: { to: string, offer: RTCSessionDescriptionInit }) => void} 'meeting:offer' - WebRTC offer
 * @property {(data: { to: string, answer: RTCSessionDescriptionInit }) => void} 'meeting:answer' - WebRTC answer
 * @property {(data: { to: string, candidate: RTCIceCandidate }) => void} 'meeting:ice-candidate' - ICE candidate
 * @property {(bookingId: string) => void} 'meeting:leave' - Leave a meeting
 */

// Component Props Types

/**
 * @typedef {Object} ProtectedRouteProps
 * @property {import('react').ReactNode} children - Child components to render
 * @property {Array<'student'|'tutor'|'admin'>} [roles] - Allowed roles to access the route
 */

/**
 * @typedef {Object} LayoutProps
 * @property {import('react').ReactNode} children - Child components to render
 */

// Export all types for JSDoc references
export const types = {
  // This is a dummy export to make the file a proper module
  _: null
};

/** @typedef {import('./types').User} User */
/** @typedef {import('./types').AuthUser} AuthUser */
/** @typedef {import('./types').AvailabilitySlot} AvailabilitySlot */
/** @typedef {import('./types').Booking} Booking */
/** @typedef {import('./types').Review} Review */
/** @typedef {import('./types').Message} Message */
/** @typedef {import('./types').LoginFormData} LoginFormData */
/** @typedef {import('./types').RegisterFormData} RegisterFormData */
/** @typedef {import('./types').ProfileFormData} ProfileFormData */
/** @typedef {import('./types').PaginatedResponse} PaginatedResponse */
/** @typedef {import('./types').SocketEvents} SocketEvents */
/** @typedef {import('./types').ProtectedRouteProps} ProtectedRouteProps */
/** @typedef {import('./types').LayoutProps} LayoutProps */
