# P2P Tutor - Peer-to-Peer Tutoring Platform

A modern, full-stack tutoring platform that connects students with expert tutors for personalized learning experiences. Built with React, Node.js, Express, and MongoDB.

## 🚀 Features

### Core Functionality
- **User Authentication**: Secure signup/login with JWT tokens
- **Role-Based Access**: Students, Tutors, and Admin roles
- **Tutor Discovery**: Search and filter tutors by subject, rating, and availability
- **Session Booking**: Easy scheduling with time slot management
- **Real-time Communication**: Built-in chat system for student-tutor communication
- **Video Meetings**: Integrated video calling with chat and whiteboard
- **Review System**: Rate and review tutoring sessions
- **Admin Dashboard**: Comprehensive platform management

### User Experience
- **Responsive Design**: Works seamlessly on desktop and mobile
- **Modern UI**: Clean, intuitive interface built with Material-UI
- **Real-time Updates**: Live notifications and status updates
- **Accessibility**: WCAG compliant design patterns

## 🛠️ Tech Stack

### Frontend
- **React 18** - Modern React with hooks and functional components
- **Material-UI (MUI)** - Professional UI component library
- **Redux Toolkit** - State management with RTK Query
- **React Router** - Client-side routing
- **Socket.IO Client** - Real-time communication
- **Vite** - Fast build tool and dev server

### Backend
- **Node.js** - JavaScript runtime
- **Express.js** - Web application framework
- **MongoDB** - NoSQL database
- **Mongoose** - MongoDB object modeling
- **Socket.IO** - Real-time bidirectional communication
- **JWT** - JSON Web Token authentication
- **bcryptjs** - Password hashing

### Development Tools
- **ESLint** - Code linting
- **Prettier** - Code formatting
- **Nodemon** - Development server with auto-restart

## 📁 Project Structure

```
P2PTutor/
├── backend/                 # Backend server
│   ├── middleware/         # Authentication & validation middleware
│   ├── models/            # MongoDB schemas
│   ├── routes/            # API endpoints
│   ├── server.js          # Main server file
│   └── package.json       # Backend dependencies
├── frontend/               # React frontend
│   ├── src/
│   │   ├── components/    # Reusable UI components
│   │   ├── features/      # Feature-specific components
│   │   ├── hooks/         # Custom React hooks
│   │   ├── layouts/       # Page layouts
│   │   ├── pages/         # Page components
│   │   ├── store/         # Redux store configuration
│   │   └── utils/         # Utility functions
│   ├── package.json       # Frontend dependencies
│   └── vite.config.js     # Vite configuration
└── README.md              # Project documentation
```

## 🚀 Getting Started

### Prerequisites
- Node.js (v16 or higher)
- MongoDB (v5 or higher)
- npm or yarn package manager

### Installation

1. **Clone the repository**
   ```bash
   git clone https://github.com/yourusername/p2p-tutor.git
   cd p2p-tutor
   ```

2. **Install backend dependencies**
   ```bash
   cd backend
   npm install
   ```

3. **Install frontend dependencies**
   ```bash
   cd ../frontend
   npm install
   ```

4. **Environment Setup**
   
   Create a `.env` file in the backend directory:
   ```env
   PORT=4000
   MONGODB_URI=mongodb://localhost:27017/tutor
   JWT_SECRET=your_super_secret_jwt_key_here
   CLIENT_URL=http://localhost:5173
   ```

5. **Start MongoDB**
   ```bash
   # Start MongoDB service
   mongod
   ```

6. **Run the application**

   **Backend (Terminal 1):**
   ```bash
   cd backend
   npm run dev
   ```

   **Frontend (Terminal 2):**
   ```bash
   cd frontend
   npm run dev
   ```

7. **Access the application**
   - Frontend: http://localhost:5173
   - Backend API: http://localhost:4000

## 🔧 Development

### Available Scripts

**Backend:**
- `npm start` - Start production server
- `npm run dev` - Start development server with nodemon

**Frontend:**
- `npm run dev` - Start development server
- `npm run build` - Build for production
- `npm run preview` - Preview production build

### Code Style
- ESLint configuration for consistent code quality
- Prettier for automatic code formatting
- Follow React best practices and hooks guidelines

## 📱 Features in Detail

### Authentication System
- JWT-based authentication
- Secure password hashing with bcrypt
- Role-based access control
- Protected routes and middleware

### Tutor Management
- Comprehensive tutor profiles
- Subject and expertise tagging
- Availability scheduling
- Rating and review system

### Booking System
- Real-time availability checking
- Flexible time slot booking
- Session confirmation workflow
- Meeting link generation

### Communication
- Real-time chat messaging
- File sharing capabilities
- Session notes and feedback
- Notification system

### Video Meetings
- WebRTC-based video calling
- Screen sharing functionality
- Collaborative whiteboard
- Meeting recording (planned)

### Admin Features
- User management and moderation
- Booking oversight
- Platform analytics
- Content moderation

## 🔒 Security Features

- JWT token authentication
- Password hashing with bcrypt
- Input validation and sanitization
- CORS protection
- Rate limiting (planned)
- SQL injection prevention

## 🧪 Testing

```bash
# Run backend tests
cd backend
npm test

# Run frontend tests
cd frontend
npm test
```

## 📦 Deployment

### Backend Deployment
1. Set production environment variables
2. Build and deploy to your preferred hosting service
3. Configure MongoDB Atlas or production database
4. Set up SSL certificates

### Frontend Deployment
1. Build the production bundle: `npm run build`
2. Deploy to static hosting (Netlify, Vercel, etc.)
3. Configure environment variables
4. Set up custom domain

## 🤝 Contributing

1. Fork the repository
2. Create a feature branch: `git checkout -b feature-name`
3. Commit your changes: `git commit -am 'Add feature'`
4. Push to the branch: `git push origin feature-name`
5. Submit a pull request

## 📄 License

This project is licensed under the MIT License - see the [LICENSE](LICENSE) file for details.

## 🆘 Support

If you encounter any issues or have questions:

1. Check the [Issues](https://github.com/yourusername/p2p-tutor/issues) page
2. Create a new issue with detailed information
3. Contact the development team

## 🗺️ Roadmap

### Phase 1 (Current)
- ✅ User authentication and authorization
- ✅ Basic tutor discovery and booking
- ✅ Real-time chat system
- ✅ Video meeting infrastructure

### Phase 2 (Next)
- 🔄 Advanced whiteboard functionality
- 🔄 Payment integration
- 🔄 Mobile app development
- 🔄 Advanced analytics

### Phase 3 (Future)
- 📋 AI-powered tutor matching
- 📋 Virtual reality classrooms
- 📋 Multi-language support
- 📋 Advanced assessment tools

## 🙏 Acknowledgments

- Material-UI team for the excellent component library
- MongoDB team for the robust database solution
- React team for the amazing frontend framework
- All contributors and beta testers

---

**Built with ❤️ for better education**
