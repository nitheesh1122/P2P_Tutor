import React, { useState, useEffect } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import {
  Container,
  Typography,
  Box,
  Paper,
  Grid,
  TextField,
  Button,
  FormControl,
  InputLabel,
  Select,
  MenuItem,
  Card,
  CardContent,
  Avatar,
  Chip,
  Rating,
  Alert,
  CircularProgress,
  Stepper,
  Step,
  StepLabel,
  StepContent,
  Divider
} from '@mui/material';
import {
  School,
  Schedule,
  Star,
  CheckCircle,
  ArrowBack
} from '@mui/icons-material';
import { useAuth } from '../../hooks/useAuth';

const BookingPage = () => {
  const { tutorId } = useParams();
  const navigate = useNavigate();
  const { user } = useAuth();
  const [tutor, setTutor] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const [activeStep, setActiveStep] = useState(0);
  const [bookingForm, setBookingForm] = useState({
    date: '',
    timeSlot: '',
    subject: '',
    duration: '1',
    notes: ''
  });

  // Mock data - replace with actual API calls
  useEffect(() => {
    setTimeout(() => {
      const mockTutor = {
        id: tutorId,
        name: 'Dr. Sarah Johnson',
        email: 'sarah.johnson@email.com',
        bio: 'Experienced mathematics and physics tutor with over 10 years of teaching experience.',
        subjects: ['Mathematics', 'Physics', 'Calculus', 'Algebra'],
        hourlyRate: 65,
        rating: 4.8,
        reviewCount: 127,
        availability: [
          { date: '2024-01-15', timeSlots: ['09:00 AM', '10:00 AM', '02:00 PM', '03:00 PM'] },
          { date: '2024-01-16', timeSlots: ['09:00 AM', '10:00 AM', '11:00 AM', '02:00 PM'] },
          { date: '2024-01-17', timeSlots: ['09:00 AM', '10:00 AM', '02:00 PM', '03:00 PM'] }
        ]
      };
      setTutor(mockTutor);
      setLoading(false);
    }, 1000);
  }, [tutorId]);

  const handleFormChange = (e) => {
    const { name, value } = e.target;
    setBookingForm(prev => ({
      ...prev,
      [name]: value
    }));
  };

  const handleNext = () => {
    if (activeStep === 0 && (!bookingForm.date || !bookingForm.timeSlot)) {
      return; // Validation
    }
    if (activeStep === 1 && !bookingForm.subject) {
      return; // Validation
    }
    setActiveStep(prev => prev + 1);
  };

  const handleBack = () => {
    setActiveStep(prev => prev - 1);
  };

  const handleSubmit = () => {
    // Here you would typically make an API call to create the booking
    console.log('Creating booking:', { tutorId, ...bookingForm });
    
    // Show success and redirect
    navigate('/bookings');
  };

  const getTotalPrice = () => {
    return tutor ? tutor.hourlyRate * parseInt(bookingForm.duration) : 0;
  };

  const getAvailableTimeSlots = () => {
    if (!tutor || !bookingForm.date) return [];
    const selectedDay = tutor.availability.find(day => day.date === bookingForm.date);
    return selectedDay ? selectedDay.timeSlots : [];
  };

  if (loading) {
    return (
      <Container maxWidth="md" sx={{ py: 4, textAlign: 'center' }}>
        <CircularProgress size={60} />
        <Typography variant="h6" sx={{ mt: 2 }}>
          Loading booking form...
        </Typography>
      </Container>
    );
  }

  if (error) {
    return (
      <Container maxWidth="md" sx={{ py: 4 }}>
        <Alert severity="error">
          {error}
        </Alert>
      </Container>
    );
  }

  if (!tutor) {
    return (
      <Container maxWidth="md" sx={{ py: 4 }}>
        <Alert severity="warning">
          Tutor not found.
        </Alert>
      </Container>
    );
  }

  const steps = [
    {
      label: 'Select Date & Time',
      description: 'Choose when you want to have your tutoring session.'
    },
    {
      label: 'Choose Subject & Duration',
      description: 'Select the subject and how long you want the session to be.'
    },
    {
      label: 'Review & Confirm',
      description: 'Review your booking details and confirm the session.'
    }
  ];

  return (
    <Container maxWidth="md" sx={{ py: 4 }}>
      {/* Header */}
      <Box sx={{ mb: 4, display: 'flex', alignItems: 'center', gap: 2 }}>
        <Button
          startIcon={<ArrowBack />}
          onClick={() => navigate(-1)}
          sx={{ minWidth: 'auto' }}
        >
          Back
        </Button>
        <Typography variant="h4" component="h1">
          Book a Session
        </Typography>
      </Box>

      <Grid container spacing={4}>
        {/* Left Column - Booking Form */}
        <Grid item xs={12} md={8}>
          <Paper elevation={2} sx={{ p: 4 }}>
            <Typography variant="h5" gutterBottom>
              Session Details
            </Typography>
            
            <Stepper activeStep={activeStep} orientation="vertical">
              {steps.map((step, index) => (
                <Step key={step.label}>
                  <StepLabel>{step.label}</StepLabel>
                  <StepContent>
                    <Typography color="text.secondary" sx={{ mb: 2 }}>
                      {step.description}
                    </Typography>
                    
                    {/* Step 1: Date & Time Selection */}
                    {index === 0 && (
                      <Grid container spacing={2}>
                        <Grid item xs={12} sm={6}>
                          <TextField
                            fullWidth
                            label="Date"
                            type="date"
                            name="date"
                            value={bookingForm.date}
                            onChange={handleFormChange}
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
                              onChange={handleFormChange}
                              label="Time Slot"
                              disabled={!bookingForm.date}
                            >
                              {getAvailableTimeSlots().map((time, timeIndex) => (
                                <MenuItem key={timeIndex} value={time}>
                                  {time}
                                </MenuItem>
                              ))}
                            </Select>
                          </FormControl>
                        </Grid>
                      </Grid>
                    )}
                    
                    {/* Step 2: Subject & Duration */}
                    {index === 1 && (
                      <Grid container spacing={2}>
                        <Grid item xs={12} sm={6}>
                          <FormControl fullWidth>
                            <InputLabel>Subject</InputLabel>
                            <Select
                              name="subject"
                              value={bookingForm.subject}
                              onChange={handleFormChange}
                              label="Subject"
                            >
                              {tutor.subjects.map((subject, subjectIndex) => (
                                <MenuItem key={subjectIndex} value={subject}>
                                  {subject}
                                </MenuItem>
                              ))}
                            </Select>
                          </FormControl>
                        </Grid>
                        
                        <Grid item xs={12} sm={6}>
                          <FormControl fullWidth>
                            <InputLabel>Duration (hours)</InputLabel>
                            <Select
                              name="duration"
                              value={bookingForm.duration}
                              onChange={handleFormChange}
                              label="Duration (hours)"
                            >
                              <MenuItem value="0.5">30 minutes</MenuItem>
                              <MenuItem value="1">1 hour</MenuItem>
                              <MenuItem value="1.5">1.5 hours</MenuItem>
                              <MenuItem value="2">2 hours</MenuItem>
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
                            onChange={handleFormChange}
                            placeholder="Any specific topics or questions you'd like to cover..."
                          />
                        </Grid>
                      </Grid>
                    )}
                    
                    {/* Step 3: Review & Confirm */}
                    {index === 2 && (
                      <Box>
                        <Alert severity="info" sx={{ mb: 2 }}>
                          Please review your booking details before confirming.
                        </Alert>
                        
                        <Grid container spacing={2}>
                          <Grid item xs={12} sm={6}>
                            <Typography variant="subtitle2" color="text.secondary">
                              Date
                            </Typography>
                            <Typography variant="body1">
                              {new Date(bookingForm.date).toLocaleDateString()}
                            </Typography>
                          </Grid>
                          
                          <Grid item xs={12} sm={6}>
                            <Typography variant="subtitle2" color="text.secondary">
                              Time
                            </Typography>
                            <Typography variant="body1">
                              {bookingForm.timeSlot}
                            </Typography>
                          </Grid>
                          
                          <Grid item xs={12} sm={6}>
                            <Typography variant="subtitle2" color="text.secondary">
                              Subject
                            </Typography>
                            <Typography variant="body1">
                              {bookingForm.subject}
                            </Typography>
                          </Grid>
                          
                          <Grid item xs={12} sm={6}>
                            <Typography variant="subtitle2" color="text.secondary">
                              Duration
                            </Typography>
                            <Typography variant="body1">
                              {bookingForm.duration} hour(s)
                            </Typography>
                          </Grid>
                          
                          {bookingForm.notes && (
                            <Grid item xs={12}>
                              <Typography variant="subtitle2" color="text.secondary">
                                Notes
                              </Typography>
                              <Typography variant="body1">
                                {bookingForm.notes}
                              </Typography>
                            </Grid>
                          )}
                        </Grid>
                      </Box>
                    )}
                    
                    <Box sx={{ mt: 2, display: 'flex', gap: 1 }}>
                      <Button
                        disabled={index === 0}
                        onClick={handleBack}
                      >
                        Back
                      </Button>
                      
                      {index === steps.length - 1 ? (
                        <Button
                          variant="contained"
                          onClick={handleSubmit}
                          startIcon={<CheckCircle />}
                        >
                          Confirm Booking
                        </Button>
                      ) : (
                        <Button
                          variant="contained"
                          onClick={handleNext}
                          disabled={
                            (index === 0 && (!bookingForm.date || !bookingForm.timeSlot)) ||
                            (index === 1 && !bookingForm.subject)
                          }
                        >
                          Next
                        </Button>
                      )}
                    </Box>
                  </StepContent>
                </Step>
              ))}
            </Stepper>
          </Paper>
        </Grid>

        {/* Right Column - Tutor Info & Summary */}
        <Grid item xs={12} md={4}>
          {/* Tutor Card */}
          <Card elevation={2} sx={{ mb: 3 }}>
            <CardContent>
              <Box sx={{ display: 'flex', alignItems: 'center', gap: 2, mb: 2 }}>
                <Avatar sx={{ width: 60, height: 60, bgcolor: 'primary.main' }}>
                  {tutor.name.charAt(0)}
                </Avatar>
                <Box>
                  <Typography variant="h6" fontWeight="bold">
                    {tutor.name}
                  </Typography>
                  <Box sx={{ display: 'flex', alignItems: 'center', gap: 1 }}>
                    <Rating value={tutor.rating} precision={0.1} readOnly size="small" />
                    <Typography variant="body2" color="text.secondary">
                      ({tutor.reviewCount})
                    </Typography>
                  </Box>
                </Box>
              </Box>
              
              <Typography variant="body2" color="text.secondary" paragraph>
                {tutor.bio}
              </Typography>
              
              <Box sx={{ display: 'flex', gap: 0.5, flexWrap: 'wrap', mb: 2 }}>
                {tutor.subjects.map((subject, index) => (
                  <Chip 
                    key={index} 
                    label={subject} 
                    size="small" 
                    variant="outlined"
                    icon={<School />}
                  />
                ))}
              </Box>
              
              <Typography variant="h6" color="primary.main" fontWeight="bold">
                ${tutor.hourlyRate}/hr
              </Typography>
            </CardContent>
          </Card>

          {/* Booking Summary */}
          <Card elevation={2}>
            <CardContent>
              <Typography variant="h6" gutterBottom>
                Booking Summary
              </Typography>
              
              <Box sx={{ mb: 2 }}>
                <Box sx={{ display: 'flex', justifyContent: 'space-between', mb: 1 }}>
                  <Typography variant="body2" color="text.secondary">
                    Rate per hour
                  </Typography>
                  <Typography variant="body2">
                    ${tutor.hourlyRate}
                  </Typography>
                </Box>
                
                <Box sx={{ display: 'flex', justifyContent: 'space-between', mb: 1 }}>
                  <Typography variant="body2" color="text.secondary">
                    Duration
                  </Typography>
                  <Typography variant="body2">
                    {bookingForm.duration} hour(s)
                  </Typography>
                </Box>
                
                <Divider sx={{ my: 1 }} />
                
                <Box sx={{ display: 'flex', justifyContent: 'space-between' }}>
                  <Typography variant="h6" fontWeight="bold">
                    Total
                  </Typography>
                  <Typography variant="h6" color="primary.main" fontWeight="bold">
                    ${getTotalPrice()}
                  </Typography>
                </Box>
              </Box>
              
              <Alert severity="info" sx={{ fontSize: '0.875rem' }}>
                Payment will be processed after the session is completed.
              </Alert>
            </CardContent>
          </Card>
        </Grid>
      </Grid>
    </Container>
  );
};

export default BookingPage;
