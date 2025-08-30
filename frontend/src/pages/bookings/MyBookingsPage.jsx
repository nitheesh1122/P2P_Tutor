import React, { useState, useEffect } from 'react';
import {
  Container,
  Typography,
  Box,
  Card,
  CardContent,
  Grid,
  Chip,
  Button,
  Tabs,
  Tab,
  Alert,
  CircularProgress,
  Avatar,
  Divider
} from '@mui/material';
import {
  Schedule,
  Person,
  VideoCall,
  Message,
  Star
} from '@mui/icons-material';
import { useNavigate } from 'react-router-dom';
import { useAuth } from '../../hooks/useAuth';

const MyBookingsPage = () => {
  const navigate = useNavigate();
  const { user } = useAuth();
  const [activeTab, setActiveTab] = useState(0);
  const [bookings, setBookings] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  // Mock data - replace with actual API calls
  useEffect(() => {
    // Simulate API call
    setTimeout(() => {
      const mockBookings = [
        {
          id: '1',
          date: '2024-01-15',
          timeSlot: '10:00 AM - 11:00 AM',
          status: 'confirmed',
          tutor: { name: 'Dr. Smith', subject: 'Mathematics' },
          student: { name: 'John Doe' },
          meetingLink: 'https://meet.jit.si/session-1',
          price: 50
        },
        {
          id: '2',
          date: '2024-01-20',
          timeSlot: '2:00 PM - 3:00 PM',
          status: 'pending',
          tutor: { name: 'Prof. Johnson', subject: 'Physics' },
          student: { name: 'John Doe' },
          price: 60
        },
        {
          id: '3',
          date: '2024-01-10',
          timeSlot: '9:00 AM - 10:00 AM',
          status: 'completed',
          tutor: { name: 'Ms. Williams', subject: 'English' },
          student: { name: 'John Doe' },
          price: 45,
          rating: 5
        }
      ];
      setBookings(mockBookings);
      setLoading(false);
    }, 1000);
  }, []);

  const handleTabChange = (event, newValue) => {
    setActiveTab(newValue);
  };

  const getStatusColor = (status) => {
    switch (status) {
      case 'confirmed':
        return 'success';
      case 'pending':
        return 'warning';
      case 'completed':
        return 'info';
      case 'cancelled':
        return 'error';
      default:
        return 'default';
    }
  };

  const getStatusText = (status) => {
    switch (status) {
      case 'confirmed':
        return 'Confirmed';
      case 'pending':
        return 'Pending';
      case 'completed':
        return 'Completed';
      case 'cancelled':
        return 'Cancelled';
      default:
        return status;
    }
  };

  const filteredBookings = bookings.filter(booking => {
    if (activeTab === 0) return true; // All
    if (activeTab === 1) return booking.status === 'pending';
    if (activeTab === 2) return booking.status === 'confirmed';
    if (activeTab === 3) return booking.status === 'completed';
    return true;
  });

  const handleJoinMeeting = (meetingLink) => {
    window.open(meetingLink, '_blank');
  };

  const handleMessage = (bookingId) => {
    navigate(`/messages?booking=${bookingId}`);
  };

  const handleReview = (bookingId) => {
    navigate(`/reviews/new/${bookingId}`);
  };

  if (loading) {
    return (
      <Container maxWidth="lg" sx={{ py: 4, textAlign: 'center' }}>
        <CircularProgress size={60} />
        <Typography variant="h6" sx={{ mt: 2 }}>
          Loading your bookings...
        </Typography>
      </Container>
    );
  }

  if (error) {
    return (
      <Container maxWidth="lg" sx={{ py: 4 }}>
        <Alert severity="error">
          {error}
        </Alert>
      </Container>
    );
  }

  return (
    <Container maxWidth="lg" sx={{ py: 4 }}>
      <Box sx={{ mb: 4 }}>
        <Typography variant="h4" component="h1" gutterBottom>
          My Bookings
        </Typography>
        <Typography variant="subtitle1" color="text.secondary">
          Manage your tutoring sessions and track your progress.
        </Typography>
      </Box>

      {/* Status Tabs */}
      <Box sx={{ borderBottom: 1, borderColor: 'divider', mb: 3 }}>
        <Tabs value={activeTab} onChange={handleTabChange} aria-label="booking status tabs">
          <Tab label={`All (${bookings.length})`} />
          <Tab label={`Pending (${bookings.filter(b => b.status === 'pending').length})`} />
          <Tab label={`Confirmed (${bookings.filter(b => b.status === 'confirmed').length})`} />
          <Tab label={`Completed (${bookings.filter(b => b.status === 'completed').length})`} />
        </Tabs>
      </Box>

      {/* Bookings List */}
      {filteredBookings.length > 0 ? (
        <Grid container spacing={3}>
          {filteredBookings.map((booking) => (
            <Grid item xs={12} key={booking.id}>
              <Card elevation={2}>
                <CardContent>
                  <Grid container spacing={2} alignItems="center">
                    <Grid item xs={12} md={3}>
                      <Box sx={{ display: 'flex', alignItems: 'center', gap: 1 }}>
                        <Schedule color="primary" />
                        <Box>
                          <Typography variant="subtitle1" fontWeight="bold">
                            {new Date(booking.date).toLocaleDateString()}
                          </Typography>
                          <Typography variant="body2" color="text.secondary">
                            {booking.timeSlot}
                          </Typography>
                        </Box>
                      </Box>
                    </Grid>

                    <Grid item xs={12} md={3}>
                      <Box sx={{ display: 'flex', alignItems: 'center', gap: 1 }}>
                        <Person color="primary" />
                        <Box>
                          <Typography variant="subtitle1" fontWeight="bold">
                            {user?.role === 'student' ? booking.tutor.name : booking.student.name}
                          </Typography>
                          <Typography variant="body2" color="text.secondary">
                            {user?.role === 'student' ? booking.tutor.subject : 'Student'}
                          </Typography>
                        </Box>
                      </Box>
                    </Grid>

                    <Grid item xs={12} md={2}>
                      <Box sx={{ textAlign: 'center' }}>
                        <Typography variant="h6" color="primary" fontWeight="bold">
                          ${booking.price}
                        </Typography>
                        <Typography variant="caption" color="text.secondary">
                          per hour
                        </Typography>
                      </Box>
                    </Grid>

                    <Grid item xs={12} md={2}>
                      <Chip
                        label={getStatusText(booking.status)}
                        color={getStatusColor(booking.status)}
                        variant="outlined"
                        size="small"
                      />
                    </Grid>

                    <Grid item xs={12} md={2}>
                      <Box sx={{ display: 'flex', gap: 1, justifyContent: 'flex-end' }}>
                        {booking.status === 'confirmed' && booking.meetingLink && (
                          <Button
                            variant="contained"
                            color="primary"
                            size="small"
                            startIcon={<VideoCall />}
                            onClick={() => handleJoinMeeting(booking.meetingLink)}
                          >
                            Join
                          </Button>
                        )}
                        
                        {booking.status === 'pending' && user?.role === 'tutor' && (
                          <Button
                            variant="outlined"
                            color="primary"
                            size="small"
                            onClick={() => {/* Handle confirmation */}}
                          >
                            Confirm
                          </Button>
                        )}
                        
                        {booking.status === 'completed' && !booking.rating && user?.role === 'student' && (
                          <Button
                            variant="outlined"
                            color="secondary"
                            size="small"
                            startIcon={<Star />}
                            onClick={() => handleReview(booking.id)}
                          >
                            Review
                          </Button>
                        )}
                        
                        <Button
                          variant="outlined"
                          size="small"
                          startIcon={<Message />}
                          onClick={() => handleMessage(booking.id)}
                        >
                          Message
                        </Button>
                      </Box>
                    </Grid>
                  </Grid>

                  {/* Rating display for completed sessions */}
                  {booking.status === 'completed' && booking.rating && (
                    <>
                      <Divider sx={{ my: 2 }} />
                      <Box sx={{ display: 'flex', alignItems: 'center', gap: 1 }}>
                        <Star color="warning" />
                        <Typography variant="body2">
                          You rated this session {booking.rating}/5 stars
                        </Typography>
                      </Box>
                    </>
                  )}
                </CardContent>
              </Card>
            </Grid>
          ))}
        </Grid>
      ) : (
        <Box sx={{ textAlign: 'center', py: 8 }}>
          <Typography variant="h6" color="text.secondary" gutterBottom>
            No bookings found
          </Typography>
          <Typography variant="body2" color="text.secondary" sx={{ mb: 3 }}>
            {activeTab === 0 
              ? "You haven't made any bookings yet."
              : `No ${getStatusText(activeTab === 1 ? 'pending' : activeTab === 2 ? 'confirmed' : 'completed')} bookings found.`
            }
          </Typography>
          <Button
            variant="contained"
            color="primary"
            onClick={() => navigate('/tutors')}
          >
            Find a Tutor
          </Button>
        </Box>
      )}
    </Container>
  );
};

export default MyBookingsPage;
