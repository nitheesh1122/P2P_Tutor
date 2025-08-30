import React, { useState, useEffect } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import {
  Container,
  Typography,
  Box,
  Grid,
  Card,
  CardContent,
  Paper,
  Avatar,
  Chip,
  Button,
  Rating,
  Divider,
  List,
  ListItem,
  ListItemText,
  ListItemIcon,
  TextField,
  FormControl,
  InputLabel,
  Select,
  MenuItem,
  Alert,
  CircularProgress,
  Dialog,
  DialogTitle,
  DialogContent,
  DialogActions
} from '@mui/material';
import {
  School,
  Schedule,
  Star,
  Message,
  BookOnline,
  LocationOn,
  Language,
  AccessTime
} from '@mui/icons-material';
import { useAuth } from '../../hooks/useAuth';

const TutorProfilePage = () => {
  const { id } = useParams();
  const navigate = useNavigate();
  const { user } = useAuth();
  const [tutor, setTutor] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const [bookingDialogOpen, setBookingDialogOpen] = useState(false);
  const [bookingForm, setBookingForm] = useState({
    date: '',
    timeSlot: '',
    subject: '',
    notes: ''
  });

  // Mock data - replace with actual API calls
  useEffect(() => {
    setTimeout(() => {
      const mockTutor = {
        id: id,
        name: 'Dr. Sarah Johnson',
        email: 'sarah.johnson@email.com',
        bio: 'Experienced mathematics and physics tutor with over 10 years of teaching experience. I specialize in helping students understand complex concepts through practical examples and interactive problem-solving sessions. My approach focuses on building strong foundations and developing critical thinking skills.',
        subjects: ['Mathematics', 'Physics', 'Calculus', 'Algebra'],
        hourlyRate: 65,
        rating: 4.8,
        reviewCount: 127,
        experience: '10+ years',
        education: 'Ph.D. in Mathematics, Stanford University',
        languages: ['English', 'Spanish'],
        location: 'San Francisco, CA',
        availability: [
          { date: '2024-01-15', timeSlots: ['09:00 AM', '10:00 AM', '02:00 PM', '03:00 PM'] },
          { date: '2024-01-16', timeSlots: ['09:00 AM', '10:00 AM', '11:00 AM', '02:00 PM'] },
          { date: '2024-01-17', timeSlots: ['09:00 AM', '10:00 AM', '02:00 PM', '03:00 PM'] }
        ],
        reviews: [
          {
            id: '1',
            studentName: 'Alex Chen',
            rating: 5,
            comment: 'Dr. Johnson is an amazing tutor! She made calculus so much easier to understand.',
            date: '2024-01-10'
          },
          {
            id: '2',
            studentName: 'Maria Garcia',
            rating: 5,
            comment: 'Very patient and explains concepts clearly. Highly recommend!',
            date: '2024-01-08'
          },
          {
            id: '3',
            studentName: 'David Kim',
            rating: 4,
            comment: 'Great tutor, helped me improve my physics grade significantly.',
            date: '2024-01-05'
          }
        ]
      };
      setTutor(mockTutor);
      setLoading(false);
    }, 1000);
  }, [id]);

  const handleBookingChange = (e) => {
    const { name, value } = e.target;
    setBookingForm(prev => ({
      ...prev,
      [name]: value
    }));
  };

  const handleBookSession = () => {
    // Here you would typically make an API call to create the booking
    console.log('Booking session:', { tutorId: id, ...bookingForm });
    
    // Close dialog and show success message
    setBookingDialogOpen(false);
    setBookingForm({ date: '', timeSlot: '', subject: '', notes: '' });
    
    // Navigate to bookings page
    navigate('/bookings');
  };

  const handleMessage = () => {
    navigate(`/messages?tutor=${id}`);
  };

  if (loading) {
    return (
      <Container maxWidth="lg" sx={{ py: 4, textAlign: 'center' }}>
        <CircularProgress size={60} />
        <Typography variant="h6" sx={{ mt: 2 }}>
          Loading tutor profile...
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

  if (!tutor) {
    return (
      <Container maxWidth="lg" sx={{ py: 4 }}>
        <Alert severity="warning">
          Tutor not found.
        </Alert>
      </Container>
    );
  }

  return (
    <Container maxWidth="lg" sx={{ py: 4 }}>
      {/* Header Section */}
      <Paper elevation={2} sx={{ p: 4, mb: 4 }}>
        <Grid container spacing={4} alignItems="center">
          <Grid item xs={12} md={3} sx={{ textAlign: 'center' }}>
            <Avatar
              sx={{ 
                width: 150, 
                height: 150, 
                fontSize: '4rem',
                bgcolor: 'primary.main',
                mb: 2
              }}
            >
              {tutor.name.charAt(0)}
            </Avatar>
            <Typography variant="h5" fontWeight="bold" gutterBottom>
              {tutor.name}
            </Typography>
            <Chip 
              label={`$${tutor.hourlyRate}/hr`} 
              color="primary" 
              variant="outlined"
              size="large"
            />
          </Grid>
          
          <Grid item xs={12} md={6}>
            <Box sx={{ display: 'flex', alignItems: 'center', mb: 2 }}>
              <Rating value={tutor.rating} precision={0.1} readOnly size="large" />
              <Typography variant="h6" sx={{ ml: 1 }}>
                {tutor.rating}
              </Typography>
              <Typography variant="body2" color="text.secondary" sx={{ ml: 1 }}>
                ({tutor.reviewCount} reviews)
              </Typography>
            </Box>
            
            <Typography variant="body1" color="text.secondary" paragraph>
              {tutor.bio}
            </Typography>
            
            <Box sx={{ display: 'flex', gap: 1, flexWrap: 'wrap' }}>
              {tutor.subjects.map((subject, index) => (
                <Chip 
                  key={index} 
                  label={subject} 
                  color="secondary" 
                  variant="outlined"
                  icon={<School />}
                />
              ))}
            </Box>
          </Grid>
          
          <Grid item xs={12} md={3}>
            <Box sx={{ display: 'flex', flexDirection: 'column', gap: 2 }}>
              <Button
                variant="contained"
                color="primary"
                size="large"
                startIcon={<BookOnline />}
                onClick={() => setBookingDialogOpen(true)}
                fullWidth
              >
                Book Session
              </Button>
              
              <Button
                variant="outlined"
                color="primary"
                size="large"
                startIcon={<Message />}
                onClick={handleMessage}
                fullWidth
              >
                Send Message
              </Button>
            </Box>
          </Grid>
        </Grid>
      </Paper>

      <Grid container spacing={4}>
        {/* Left Column */}
        <Grid item xs={12} md={8}>
          {/* About Section */}
          <Card elevation={2} sx={{ mb: 4 }}>
            <CardContent>
              <Typography variant="h6" gutterBottom>
                About Me
              </Typography>
              <Typography variant="body1" paragraph>
                {tutor.bio}
              </Typography>
              
              <Grid container spacing={2}>
                <Grid item xs={12} sm={6}>
                  <Box sx={{ display: 'flex', alignItems: 'center', gap: 1, mb: 1 }}>
                    <School color="primary" />
                    <Typography variant="body2" fontWeight="bold">
                      Education:
                    </Typography>
                  </Box>
                  <Typography variant="body2" color="text.secondary">
                    {tutor.education}
                  </Typography>
                </Grid>
                
                <Grid item xs={12} sm={6}>
                  <Box sx={{ display: 'flex', alignItems: 'center', gap: 1, mb: 1 }}>
                    <Schedule color="primary" />
                    <Typography variant="body2" fontWeight="bold">
                      Experience:
                    </Typography>
                  </Box>
                  <Typography variant="body2" color="text.secondary">
                    {tutor.experience}
                  </Typography>
                </Grid>
                
                <Grid item xs={12} sm={6}>
                  <Box sx={{ display: 'flex', alignItems: 'center', gap: 1, mb: 1 }}>
                    <LocationOn color="primary" />
                    <Typography variant="body2" fontWeight="bold">
                      Location:
                    </Typography>
                  </Box>
                  <Typography variant="body2" color="text.secondary">
                    {tutor.location}
                  </Typography>
                </Grid>
                
                <Grid item xs={12} sm={6}>
                  <Box sx={{ display: 'flex', alignItems: 'center', gap: 1, mb: 1 }}>
                    <Language color="primary" />
                    <Typography variant="body2" fontWeight="bold">
                      Languages:
                    </Typography>
                  </Box>
                  <Typography variant="body2" color="text.secondary">
                    {tutor.languages.join(', ')}
                  </Typography>
                </Grid>
              </Grid>
            </CardContent>
          </Card>

          {/* Reviews Section */}
          <Card elevation={2}>
            <CardContent>
              <Typography variant="h6" gutterBottom>
                Student Reviews
              </Typography>
              
              {tutor.reviews.map((review) => (
                <Box key={review.id} sx={{ mb: 3 }}>
                  <Box sx={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', mb: 1 }}>
                    <Typography variant="subtitle2" fontWeight="bold">
                      {review.studentName}
                    </Typography>
                    <Box sx={{ display: 'flex', alignItems: 'center', gap: 1 }}>
                      <Rating value={review.rating} readOnly size="small" />
                      <Typography variant="body2" color="text.secondary">
                        {new Date(review.date).toLocaleDateString()}
                      </Typography>
                    </Box>
                  </Box>
                  <Typography variant="body2" color="text.secondary">
                    {review.comment}
                  </Typography>
                  {review.id !== tutor.reviews[tutor.reviews.length - 1].id && (
                    <Divider sx={{ mt: 2 }} />
                  )}
                </Box>
              ))}
            </CardContent>
          </Card>
        </Grid>

        {/* Right Column */}
        <Grid item xs={12} md={4}>
          {/* Availability Section */}
          <Card elevation={2} sx={{ mb: 4 }}>
            <CardContent>
              <Typography variant="h6" gutterBottom>
                <AccessTime sx={{ verticalAlign: 'middle', mr: 1 }} />
                Availability
              </Typography>
              
              {tutor.availability.map((day, index) => (
                <Box key={index} sx={{ mb: 2 }}>
                  <Typography variant="subtitle2" fontWeight="bold" gutterBottom>
                    {new Date(day.date).toLocaleDateString('en-US', { 
                      weekday: 'long', 
                      month: 'short', 
                      day: 'numeric' 
                    })}
                  </Typography>
                  <Box sx={{ display: 'flex', flexWrap: 'wrap', gap: 0.5 }}>
                    {day.timeSlots.map((time, timeIndex) => (
                      <Chip 
                        key={timeIndex} 
                        label={time} 
                        size="small" 
                        variant="outlined"
                        color="primary"
                      />
                    ))}
                  </Box>
                </Box>
              ))}
            </CardContent>
          </Card>

          {/* Contact Info */}
          <Card elevation={2}>
            <CardContent>
              <Typography variant="h6" gutterBottom>
                Contact Information
              </Typography>
              
              <List dense>
                <ListItem>
                  <ListItemIcon>
                    <School color="primary" />
                  </ListItemIcon>
                  <ListItemText 
                    primary="Subjects" 
                    secondary={tutor.subjects.join(', ')}
                  />
                </ListItem>
                
                <ListItem>
                  <ListItemIcon>
                    <Star color="primary" />
                  </ListItemIcon>
                  <ListItemText 
                    primary="Rating" 
                    secondary={`${tutor.rating}/5 (${tutor.reviewCount} reviews)`}
                  />
                </ListItem>
                
                <ListItem>
                  <ListItemIcon>
                    <Schedule color="primary" />
                  </ListItemIcon>
                  <ListItemText 
                    primary="Experience" 
                    secondary={tutor.experience}
                  />
                </ListItem>
              </List>
            </CardContent>
          </Card>
        </Grid>
      </Grid>

      {/* Booking Dialog */}
      <Dialog 
        open={bookingDialogOpen} 
        onClose={() => setBookingDialogOpen(false)}
        maxWidth="sm"
        fullWidth
      >
        <DialogTitle>Book a Session with {tutor.name}</DialogTitle>
        <DialogContent>
          <Box sx={{ pt: 2 }}>
            <Grid container spacing={2}>
              <Grid item xs={12} sm={6}>
                <TextField
                  fullWidth
                  label="Date"
                  type="date"
                  name="date"
                  value={bookingForm.date}
                  onChange={handleBookingChange}
                  InputLabelProps={{ shrink: true }}
                  inputProps={{ min: new Date().toISOString().split('T')[0] }}
                />
              </Grid>
              
              <Grid item xs={12} sm={6}>
                <FormControl fullWidth>
                  <InputLabel>Time Slot</InputLabel>
                  <Select
                    name="timeSlot"
                    value={bookingForm.timeSlot}
                    onChange={handleBookingChange}
                    label="Time Slot"
                  >
                    {tutor.availability
                      .find(day => day.date === bookingForm.date)?.timeSlots
                      .map((time, index) => (
                        <MenuItem key={index} value={time}>
                          {time}
                        </MenuItem>
                      )) || []}
                  </Select>
                </FormControl>
              </Grid>
              
              <Grid item xs={12}>
                <FormControl fullWidth>
                  <InputLabel>Subject</InputLabel>
                  <Select
                    name="subject"
                    value={bookingForm.subject}
                    onChange={handleBookingChange}
                    label="Subject"
                  >
                    {tutor.subjects.map((subject, index) => (
                      <MenuItem key={index} value={subject}>
                        {subject}
                      </MenuItem>
                    ))}
                  </Select>
                </FormControl>
              </Grid>
              
              <Grid item xs={12}>
                <TextField
                  fullWidth
                  label="Notes (Optional)"
                  multiline
                  rows={3}
                  name="notes"
                  value={bookingForm.notes}
                  onChange={handleBookingChange}
                  placeholder="Any specific topics or questions you'd like to cover..."
                />
              </Grid>
              
              <Grid item xs={12}>
                <Box sx={{ p: 2, bgcolor: 'grey.50', borderRadius: 1 }}>
                  <Typography variant="body2" color="text.secondary">
                    Session Cost: <strong>${tutor.hourlyRate}</strong> per hour
                  </Typography>
                </Box>
              </Grid>
            </Grid>
          </Box>
        </DialogContent>
        <DialogActions>
          <Button onClick={() => setBookingDialogOpen(false)}>
            Cancel
          </Button>
          <Button 
            onClick={handleBookSession} 
            variant="contained"
            disabled={!bookingForm.date || !bookingForm.timeSlot || !bookingForm.subject}
          >
            Book Session
          </Button>
        </DialogActions>
      </Dialog>
    </Container>
  );
};

export default TutorProfilePage;