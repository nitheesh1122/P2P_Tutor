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
  TextField,
  InputAdornment,
  Alert
} from '@mui/material';
import {
  Search,
  School,
  Schedule,
  Star,
  Person,
  BookOnline,
  Message
} from '@mui/icons-material';
import { useNavigate } from 'react-router-dom';
import { useSelector } from 'react-redux';

const StudentDashboard = () => {
  const navigate = useNavigate();
  const { userInfo } = useSelector((state) => state.auth);
  const [searchQuery, setSearchQuery] = useState('');
  const [tutors, setTutors] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  // Fetch tutors data directly
  useEffect(() => {
    const fetchTutors = async () => {
      try {
        setLoading(true);
        const response = await fetch('/api/users/tutors');
        if (!response.ok) {
          throw new Error(`HTTP error! status: ${response.status}`);
        }
        const data = await response.json();
        console.log('Tutors API Response:', data);
        setTutors(data.data || []);
        setError(null);
      } catch (err) {
        console.error('Error fetching tutors:', err);
        setError(err.message);
      } finally {
        setLoading(false);
      }
    };

    fetchTutors();
  }, []);

  const handleSearch = () => {
    if (searchQuery.trim()) {
      navigate(`/tutors?search=${encodeURIComponent(searchQuery.trim())}`);
    }
  };

  const handleBookSession = (tutorId) => {
    navigate(`/bookings/new/${tutorId}`);
  };

  const handleViewTutor = (tutorId) => {
    navigate(`/tutors/${tutorId}`);
  };

  const handleViewBookings = () => {
    navigate('/bookings');
  };

  const handleViewMessages = () => {
    navigate('/messages');
  };

  // Test API call manually
  const testAPI = async () => {
    try {
      const response = await fetch('/api/users/tutors');
      const data = await response.json();
      console.log('Manual API test:', data);
      alert('API is working! Check console for details.');
    } catch (error) {
      console.error('Manual API test failed:', error);
      alert('API test failed: ' + error.message);
    }
  };

  if (loading) {
    return (
      <Container>
        <Box sx={{ textAlign: 'center', py: 8 }}>
          <Typography variant="h4" gutterBottom>
            Loading Your Dashboard...
          </Typography>
          <Typography variant="body1" color="text.secondary" sx={{ mb: 3 }}>
            Fetching the best tutors for you
          </Typography>
          <Button onClick={testAPI} variant="outlined" sx={{ mt: 2 }}>
            Test API Manually
          </Button>
        </Box>
      </Container>
    );
  }

  if (error) {
    return (
      <Container>
        <Alert severity="error" sx={{ mt: 4, mb: 2 }}>
          <Typography variant="h6" gutterBottom>
            Error loading tutors: {error}
          </Typography>
          <Typography variant="body2" sx={{ mb: 2 }}>
            Please check if the backend server is running on port 4000
          </Typography>
        </Alert>
        <Button onClick={testAPI} variant="outlined" sx={{ mt: 2 }}>
          Test API Manually
        </Button>
      </Container>
    );
  }

  return (
    <Container maxWidth="lg">
      <Box sx={{ mt: 4, mb: 4 }}>
        {/* Welcome Section */}
        <Paper sx={{ p: 3, mb: 4, bgcolor: 'primary.main', color: 'white' }}>
          <Typography variant="h4" gutterBottom>
            Welcome back, {userInfo?.user?.name || 'Student'}! 👋
          </Typography>
          <Typography variant="h6">
            Ready to continue your learning journey? Find your next tutor or check your upcoming sessions.
          </Typography>
        </Paper>

        {/* Debug Info */}
        <Paper sx={{ p: 2, mb: 2, bgcolor: 'grey.100' }}>
          <Typography variant="body2">
            Debug: Found {tutors.length} tutors, Loading: {loading.toString()}, Error: {error ? 'Yes' : 'No'}
          </Typography>
        </Paper>

        {/* Quick Actions */}
        <Grid container spacing={3} sx={{ mb: 4 }}>
          <Grid item xs={12} md={4}>
            <Card elevation={3}>
              <CardContent sx={{ textAlign: 'center', p: 3 }}>
                <Search sx={{ fontSize: 48, color: 'primary.main', mb: 2 }} />
                <Typography variant="h6" gutterBottom>
                  Find Tutors
                </Typography>
                <Typography color="text.secondary" sx={{ mb: 2 }}>
                  Search for expert tutors in your subjects
                </Typography>
                <Button
                  variant="contained"
                  color="primary"
                  onClick={() => navigate('/tutors')}
                  fullWidth
                >
                  Browse Tutors
                </Button>
              </CardContent>
            </Card>
          </Grid>
          <Grid item xs={12} md={4}>
            <Card elevation={3}>
              <CardContent sx={{ textAlign: 'center', p: 3 }}>
                <Schedule sx={{ fontSize: 48, color: 'primary.main', mb: 2 }} />
                <Typography variant="h6" gutterBottom>
                  My Bookings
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
            <Card elevation={3}>
              <CardContent sx={{ textAlign: 'center', p: 3 }}>
                <Message sx={{ fontSize: 48, color: 'primary.main', mb: 2 }} />
                <Typography variant="h6" gutterBottom>
                  Messages
                </Typography>
                <Typography color="text.secondary" sx={{ mb: 2 }}>
                  Chat with your tutors and get updates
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
        </Grid>

        {/* Search Section */}
        <Paper sx={{ p: 3, mb: 4 }}>
          <Typography variant="h6" gutterBottom>
            Quick Search
          </Typography>
          <Box sx={{ display: 'flex', gap: 2 }}>
            <TextField
              fullWidth
              placeholder="Search for subjects, tutors, or topics..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              onKeyPress={(e) => e.key === 'Enter' && handleSearch()}
              InputProps={{
                startAdornment: (
                  <InputAdornment position="start">
                    <Search />
                  </InputAdornment>
                ),
              }}
            />
            <Button
              variant="contained"
              color="primary"
              onClick={handleSearch}
              disabled={!searchQuery.trim()}
            >
              Search
            </Button>
          </Box>
        </Paper>

        <Grid container spacing={4}>
          {/* Featured Tutors */}
          <Grid item xs={12} md={8}>
            <Typography variant="h5" gutterBottom>
              Featured Tutors ({tutors.length})
            </Typography>
            {tutors.length === 0 ? (
              <Paper sx={{ p: 4, textAlign: 'center' }}>
                <Typography color="text.secondary" variant="h6">
                  No tutors found at the moment.
                </Typography>
                <Typography color="text.secondary" sx={{ mt: 1 }}>
                  This might be a temporary issue. Please try refreshing the page.
                </Typography>
                <Button 
                  onClick={testAPI} 
                  variant="outlined" 
                  sx={{ mt: 2 }}
                >
                  Test API Connection
                </Button>
              </Paper>
            ) : (
              <Grid container spacing={3}>
                {tutors.map((tutor) => (
                  <Grid item xs={12} key={tutor._id}>
                    <Card elevation={2}>
                      <CardContent>
                        <Box sx={{ display: 'flex', alignItems: 'center', mb: 2 }}>
                          <Avatar sx={{ mr: 2, bgcolor: 'primary.main' }}>
                            {tutor.name.charAt(0)}
                          </Avatar>
                          <Box sx={{ flexGrow: 1 }}>
                            <Typography variant="h6">{tutor.name}</Typography>
                            <Box sx={{ display: 'flex', alignItems: 'center', gap: 1 }}>
                              <Rating value={tutor.rating} precision={0.1} size="small" readOnly />
                              <Typography variant="body2" color="text.secondary">
                                {tutor.rating}
                              </Typography>
                              <Typography variant="body2" color="text.secondary">
                                • ${tutor.hourlyRate}/hr
                              </Typography>
                            </Box>
                          </Box>
                        </Box>
                        <Typography variant="body2" color="text.secondary" sx={{ mb: 2 }}>
                          {tutor.bio}
                        </Typography>
                        <Box sx={{ display: 'flex', gap: 1, mb: 2 }}>
                          {tutor.subjects.map((subject) => (
                            <Chip key={subject} label={subject} size="small" />
                          ))}
                        </Box>
                        <CardActions>
                          <Button
                            size="small"
                            onClick={() => handleViewTutor(tutor._id)}
                          >
                            View Profile
                          </Button>
                          <Button
                            size="small"
                            variant="contained"
                            color="primary"
                            onClick={() => handleBookSession(tutor._id)}
                          >
                            Book Session
                          </Button>
                        </CardActions>
                      </CardContent>
                    </Card>
                  </Grid>
                ))}
              </Grid>
            )}
          </Grid>

          {/* Recent Activity */}
          <Grid item xs={12} md={4}>
            <Typography variant="h5" gutterBottom>
              Recent Activity
            </Typography>
            <Paper elevation={2}>
              <List>
                <ListItem>
                  <ListItemAvatar>
                    <Avatar sx={{ bgcolor: 'primary.main' }}>
                      <Schedule />
                    </Avatar>
                  </ListItemAvatar>
                  <ListItemText
                    primary="Welcome to P2P Tutor!"
                    secondary="Start by exploring tutors and booking your first session"
                  />
                </ListItem>
              </List>
            </Paper>
          </Grid>
        </Grid>
      </Box>
    </Container>
  );
};

export default StudentDashboard;
