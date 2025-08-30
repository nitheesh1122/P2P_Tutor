import React, { useState, useEffect } from 'react';
import {
  Container,
  Typography,
  Box,
  Grid,
  Card,
  CardContent,
  CardActions,
  Button,
  Chip,
  Avatar,
  Rating,
  Paper,
  List,
  ListItem,
  ListItemText,
  ListItemAvatar,
  Divider,
  LinearProgress,
  IconButton,
  Alert
} from '@mui/material';
import {
  Schedule,
  Person,
  Message,
  Star,
  TrendingUp,
  BookOnline,
  Edit,
  VideoCall,
  CheckCircle,
  Pending,
  School,
  Psychology
} from '@mui/icons-material';
import { useNavigate } from 'react-router-dom';
import { useSelector } from 'react-redux';

const TutorDashboard = () => {
  const navigate = useNavigate();
  const { userInfo } = useSelector((state) => state.auth);
  const [upcomingSessions, setUpcomingSessions] = useState([]);
  const [recentReviews, setRecentReviews] = useState([]);
  const [stats, setStats] = useState({});
  const [loading, setLoading] = useState(true);

  // Mock data - in real app, this would come from API
  useEffect(() => {
    // Simulate API call
    setTimeout(() => {
      setUpcomingSessions([
        {
          id: '1',
          studentName: 'Alex Johnson',
          subject: 'Mathematics',
          date: '2024-01-15',
          time: '09:00',
          status: 'confirmed',
          meetingLink: 'https://meet.google.com/sample-link-1'
        },
        {
          id: '2',
          studentName: 'Maria Garcia',
          subject: 'Calculus',
          date: '2024-01-16',
          time: '14:00',
          status: 'pending',
          meetingLink: ''
        },
        {
          id: '3',
          studentName: 'James Wilson',
          subject: 'Statistics',
          date: '2024-01-17',
          time: '10:00',
          status: 'confirmed',
          meetingLink: 'https://meet.google.com/sample-link-3'
        }
      ]);

      setRecentReviews([
        {
          id: '1',
          studentName: 'Alex Johnson',
          rating: 5,
          comment: 'Excellent tutor! Sarah explained calculus concepts very clearly.',
          date: '2024-01-14'
        },
        {
          id: '2',
          studentName: 'Maria Garcia',
          rating: 4,
          comment: 'Great session, very helpful with my homework.',
          date: '2024-01-13'
        }
      ]);

      setStats({
        totalSessions: 45,
        completedSessions: 42,
        averageRating: 4.8,
        totalEarnings: 1890,
        thisMonthEarnings: 320,
        pendingSessions: 3
      });

      setLoading(false);
    }, 1000);
  }, []);

  const handleViewProfile = () => {
    navigate('/profile');
  };

  const handleViewBookings = () => {
    navigate('/bookings');
  };

  const handleViewMessages = () => {
    navigate('/messages');
  };

  const handleJoinMeeting = (meetingLink) => {
    window.open(meetingLink, '_blank');
  };

  const handleUpdateAvailability = () => {
    navigate('/profile');
  };

  if (loading) {
    return (
      <Container>
        <Box sx={{ textAlign: 'center', py: 8 }}>
          <Typography variant="h4" gutterBottom>
            Loading Your Dashboard...
          </Typography>
          <Typography variant="body1" color="text.secondary" sx={{ mb: 3 }}>
            Preparing your tutoring insights and upcoming sessions
          </Typography>
          <LinearProgress sx={{ width: '50%', mx: 'auto' }} />
        </Box>
      </Container>
    );
  }

  return (
    <Container maxWidth="lg">
      <Box sx={{ mt: 4, mb: 4 }}>
        {/* Welcome Section */}
        <Paper sx={{ p: 3, mb: 4, bgcolor: 'primary.main', color: 'white' }}>
          <Typography variant="h4" gutterBottom>
            Welcome back, {userInfo?.user?.name || 'Tutor'}! 👨‍🏫
          </Typography>
          <Typography variant="h6">
            Ready to inspire and educate? Check your upcoming sessions and manage your tutoring schedule.
          </Typography>
        </Paper>

        {/* Stats Cards */}
        <Grid container spacing={3} sx={{ mb: 4 }}>
          <Grid item xs={12} md={3}>
            <Card elevation={3} sx={{ height: '100%' }}>
              <CardContent sx={{ textAlign: 'center', p: 3 }}>
                <TrendingUp sx={{ fontSize: 48, color: 'success.main', mb: 2 }} />
                <Typography variant="h4" gutterBottom sx={{ fontWeight: 700 }}>
                  ${stats.totalEarnings}
                </Typography>
                <Typography variant="h6" gutterBottom>
                  Total Earnings
                </Typography>
                <Typography color="text.secondary">
                  ${stats.thisMonthEarnings} this month
                </Typography>
              </CardContent>
            </Card>
          </Grid>
          <Grid item xs={12} md={3}>
            <Card elevation={3} sx={{ height: '100%' }}>
              <CardContent sx={{ textAlign: 'center', p: 3 }}>
                <Schedule sx={{ fontSize: 48, color: 'primary.main', mb: 2 }} />
                <Typography variant="h4" gutterBottom sx={{ fontWeight: 700 }}>
                  {stats.totalSessions}
                </Typography>
                <Typography variant="h6" gutterBottom>
                  Total Sessions
                </Typography>
                <Typography color="text.secondary">
                  {stats.completedSessions} completed
                </Typography>
              </CardContent>
            </Card>
          </Grid>
          <Grid item xs={12} md={3}>
            <Card elevation={3} sx={{ height: '100%' }}>
              <CardContent sx={{ textAlign: 'center', p: 3 }}>
                <Star sx={{ fontSize: 48, color: 'warning.main', mb: 2 }} />
                <Typography variant="h4" gutterBottom sx={{ fontWeight: 700 }}>
                  {stats.averageRating}
                </Typography>
                <Typography variant="h6" gutterBottom>
                  Average Rating
                </Typography>
                <Rating value={stats.averageRating} precision={0.1} readOnly />
              </CardContent>
            </Card>
          </Grid>
          <Grid item xs={12} md={3}>
            <Card elevation={3} sx={{ height: '100%' }}>
              <CardContent sx={{ textAlign: 'center', p: 3 }}>
                <Pending sx={{ fontSize: 48, color: 'info.main', mb: 2 }} />
                <Typography variant="h4" gutterBottom sx={{ fontWeight: 700 }}>
                  {stats.pendingSessions}
                </Typography>
                <Typography variant="h6" gutterBottom>
                  Pending Sessions
                </Typography>
                <Typography color="text.secondary">
                  Awaiting confirmation
                </Typography>
              </CardContent>
            </Card>
          </Grid>
        </Grid>

        {/* Quick Actions */}
        <Grid container spacing={3} sx={{ mb: 4 }}>
          <Grid item xs={12} md={4}>
            <Card elevation={3} sx={{ height: '100%' }}>
              <CardContent sx={{ textAlign: 'center', p: 3 }}>
                <Schedule sx={{ fontSize: 48, color: 'primary.main', mb: 2 }} />
                <Typography variant="h6" gutterBottom>
                  Manage Sessions
                </Typography>
                <Typography color="text.secondary" sx={{ mb: 2 }}>
                  View and manage your tutoring sessions
                </Typography>
                <Button
                  variant="contained"
                  color="primary"
                  onClick={handleViewBookings}
                  fullWidth
                >
                  View Bookings
                </Button>
              </CardContent>
            </Card>
          </Grid>
          <Grid item xs={12} md={4}>
            <Card elevation={3} sx={{ height: '100%' }}>
              <CardContent sx={{ textAlign: 'center', p: 3 }}>
                <Message sx={{ fontSize: 48, color: 'primary.main', mb: 2 }} />
                <Typography variant="h6" gutterBottom>
                  Messages
                </Typography>
                <Typography color="text.secondary" sx={{ mb: 2 }}>
                  Chat with your students and get updates
                </Typography>
                <Button
                  variant="contained"
                  color="primary"
                  onClick={handleViewMessages}
                  fullWidth
                >
                  Open Messages
                </Button>
              </CardContent>
            </Card>
          </Grid>
          <Grid item xs={12} md={4}>
            <Card elevation={3} sx={{ height: '100%' }}>
              <CardContent sx={{ textAlign: 'center', p: 3 }}>
                <Edit sx={{ fontSize: 48, color: 'primary.main', mb: 2 }} />
                <Typography variant="h6" gutterBottom>
                  Update Profile
                </Typography>
                <Typography color="text.secondary" sx={{ mb: 2 }}>
                  Update your availability and profile information
                </Typography>
                <Button
                  variant="contained"
                  color="primary"
                  onClick={handleUpdateAvailability}
                  fullWidth
                >
                  Edit Profile
                </Button>
              </CardContent>
            </Card>
          </Grid>
        </Grid>

        <Grid container spacing={4}>
          {/* Upcoming Sessions */}
          <Grid item xs={12} md={8}>
            <Typography variant="h5" gutterBottom sx={{ fontWeight: 600 }}>
              Upcoming Sessions
            </Typography>
            <Grid container spacing={3}>
              {upcomingSessions.map((session) => (
                <Grid item xs={12} key={session.id}>
                  <Card elevation={2}>
                    <CardContent>
                      <Box sx={{ display: 'flex', alignItems: 'center', mb: 2 }}>
                        <Avatar sx={{ mr: 2, bgcolor: 'primary.main' }}>
                          {session.studentName.charAt(0)}
                        </Avatar>
                        <Box sx={{ flexGrow: 1 }}>
                          <Typography variant="h6">{session.studentName}</Typography>
                          <Typography variant="body2" color="text.secondary">
                            {session.subject} • {session.date} at {session.time}
                          </Typography>
                        </Box>
                        <Chip
                          label={session.status}
                          color={session.status === 'confirmed' ? 'success' : 'warning'}
                          size="small"
                        />
                      </Box>
                      <CardActions>
                        {session.status === 'confirmed' && session.meetingLink && (
                          <Button
                            size="small"
                            variant="contained"
                            color="primary"
                            startIcon={<VideoCall />}
                            onClick={() => handleJoinMeeting(session.meetingLink)}
                          >
                            Join Meeting
                          </Button>
                        )}
                        <Button
                          size="small"
                          onClick={() => navigate(`/messages`)}
                        >
                          Message Student
                        </Button>
                      </CardActions>
                    </CardContent>
                  </Card>
                </Grid>
              ))}
            </Grid>
          </Grid>

          {/* Recent Reviews */}
          <Grid item xs={12} md={4}>
            <Typography variant="h5" gutterBottom sx={{ fontWeight: 600 }}>
              Recent Reviews
            </Typography>
            <Paper elevation={2}>
              <List>
                {recentReviews.map((review, index) => (
                  <React.Fragment key={review.id}>
                    <ListItem>
                      <ListItemAvatar>
                        <Avatar sx={{ bgcolor: 'primary.main' }}>
                          <Star />
                        </Avatar>
                      </ListItemAvatar>
                      <ListItemText
                        primary={
                          <Box sx={{ display: 'flex', alignItems: 'center', gap: 1 }}>
                            <Typography variant="body1">{review.studentName}</Typography>
                            <Rating value={review.rating} size="small" readOnly />
                          </Box>
                        }
                        secondary={
                          <Box>
                            <Typography variant="body2" color="text.secondary">
                              {review.comment}
                            </Typography>
                            <Typography variant="caption" color="text.secondary">
                              {review.date}
                            </Typography>
                          </Box>
                        }
                      />
                    </ListItem>
                    {index < recentReviews.length - 1 && <Divider />}
                  </React.Fragment>
                ))}
              </List>
            </Paper>
          </Grid>
        </Grid>
      </Box>
    </Container>
  );
};

export default TutorDashboard;
