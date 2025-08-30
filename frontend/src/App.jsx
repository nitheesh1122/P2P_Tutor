import { useEffect } from 'react';
import { Routes, Route, Navigate } from 'react-router-dom';
import { useDispatch, useSelector } from 'react-redux';
import { CssBaseline, ThemeProvider, useMediaQuery } from '@mui/material';
import { ToastContainer } from 'react-toastify';
import 'react-toastify/dist/ReactToastify.css';

// Layout components
import MainLayout from './layouts/MainLayout';
import AuthLayout from './layouts/AuthLayout';

// Pages
import HomePage from './pages/HomePage';
import LoginPage from './pages/auth/LoginPage';
import RegisterPage from './pages/auth/RegisterPage';
import TutorListPage from './pages/tutors/TutorListPage';
import TutorProfilePage from './pages/tutors/TutorProfilePage';
import BookingPage from './pages/bookings/BookingPage';
import MyBookingsPage from './pages/bookings/MyBookingsPage';
import ProfilePage from './pages/profile/ProfilePage';
import MessagesPage from './pages/messages/MessagesPage';
import MeetingRoomPage from './pages/meeting/MeetingRoomPage';
import AdminDashboardPage from './pages/admin/AdminDashboardPage';
import StudentDashboard from './pages/dashboard/StudentDashboard';
import TutorDashboard from './pages/dashboard/TutorDashboard';
import TestPage from './pages/TestPage';
import NotFoundPage from './pages/NotFoundPage';

// Hooks
import { useTheme } from './hooks/useTheme';
import { useAuth } from './hooks/useAuth';

// Utils
import { setMobileView } from './store/slices/uiSlice';

function App() {
  const { theme } = useTheme();
  const { isAuthenticated, user } = useAuth();
  const isMobile = useMediaQuery(theme.breakpoints.down('md'));
  const dispatch = useDispatch();

  // Update mobile view state
  useEffect(() => {
    dispatch(setMobileView(isMobile));
  }, [isMobile, dispatch]);

  // Protected route component
  const ProtectedRoute = ({ children, roles = [] }) => {
    if (!isAuthenticated) {
      return <Navigate to="/auth/login" replace />;
    }

    if (roles.length > 0 && !roles.includes(user.role)) {
      return <Navigate to="/" replace />;
    }

    return children;
  };

  // Public route component
  const PublicRoute = ({ children }) => {
    return isAuthenticated ? <Navigate to="/" replace /> : children;
  };

  return (
    <ThemeProvider theme={theme}>
      <CssBaseline />
      <Routes>
        {/* Public routes */}
        <Route path="/" element={<MainLayout />}>
          <Route index element={
            isAuthenticated ? (
              user.role === 'student' ? <StudentDashboard /> :
              user.role === 'tutor' ? <TutorDashboard /> :
              user.role === 'admin' ? <AdminDashboardPage /> :
              <HomePage />
            ) : <HomePage />
          } />
          <Route path="tutors" element={<TutorListPage />} />
          <Route path="tutors/:id" element={<TutorProfilePage />} />
          <Route path="test" element={<TestPage />} />
          
          {/* Protected routes */}
          <Route
            path="bookings"
            element={
              <ProtectedRoute>
                <MyBookingsPage />
              </ProtectedRoute>
            }
          />
          <Route
            path="bookings/new/:tutorId"
            element={
              <ProtectedRoute>
                <BookingPage />
              </ProtectedRoute>
            }
          />
          <Route
            path="profile"
            element={
              <ProtectedRoute>
                <ProfilePage />
              </ProtectedRoute>
            }
          />
          <Route
            path="messages"
            element={
              <ProtectedRoute>
                <MessagesPage />
              </ProtectedRoute>
            }
          />
          <Route
            path="meeting/:meetingId"
            element={
              <ProtectedRoute>
                <MeetingRoomPage />
              </ProtectedRoute>
            }
          />
          <Route
            path="admin"
            element={
              <ProtectedRoute roles={['admin']}>
                <AdminDashboardPage />
              </ProtectedRoute>
            }
          />
        </Route>

        {/* Auth routes */}
        <Route
          path="/auth"
          element={
            <PublicRoute>
              <AuthLayout />
            </PublicRoute>
          }
        >
          <Route path="login" element={<LoginPage />} />
          <Route path="register" element={<RegisterPage />} />
        </Route>

        {/* 404 route */}
        <Route path="*" element={<NotFoundPage />} />
      </Routes>

      <ToastContainer
        position="bottom-right"
        autoClose={5000}
        hideProgressBar={false}
        newestOnTop
        closeOnClick
        rtl={false}
        pauseOnFocusLoss
        draggable
        pauseOnHover
      />
    </ThemeProvider>
  );
}

export default App;
