import React, { useState, useEffect } from 'react';
import { 
  Container, 
  Typography, 
  Box, 
  Button, 
  Paper, 
  Avatar, 
  TextField, 
  Grid,
  Alert,
  FormControl,
  InputLabel,
  Select,
  MenuItem,
  Chip,
  Divider
} from '@mui/material';
import { useNavigate } from 'react-router-dom';
import { useSelector, useDispatch } from 'react-redux';
import { useAuth } from '../../hooks/useAuth';

const ProfilePage = () => {
  const navigate = useNavigate();
  const dispatch = useDispatch();
  const { user, updateUser } = useAuth();
  const [isEditing, setIsEditing] = useState(false);
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    bio: '',
    subjects: [],
    hourlyRate: 0,
    role: 'student'
  });
  const [errors, setErrors] = useState({});
  const [successMessage, setSuccessMessage] = useState('');

  useEffect(() => {
    if (user) {
      setFormData({
        name: user.name || '',
        email: user.email || '',
        bio: user.bio || '',
        subjects: user.subjects || [],
        hourlyRate: user.hourlyRate || 0,
        role: user.role || 'student'
      });
    }
  }, [user]);

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData(prev => ({
      ...prev,
      [name]: value
    }));
    
    // Clear error when user starts typing
    if (errors[name]) {
      setErrors(prev => ({
        ...prev,
        [name]: ''
      }));
    }
  };

  const handleSubjectChange = (event) => {
    const { value } = event.target;
    setFormData(prev => ({
      ...prev,
      subjects: typeof value === 'string' ? value.split(',') : value
    }));
  };

  const validateForm = () => {
    const newErrors = {};
    
    if (!formData.name.trim()) {
      newErrors.name = 'Name is required';
    }
    
    if (!formData.email) {
      newErrors.email = 'Email is required';
    } else if (!/\S+@\S+\.\S+/.test(formData.email)) {
      newErrors.email = 'Email is invalid';
    }
    
    if (formData.role === 'tutor') {
      if (formData.subjects.length === 0) {
        newErrors.subjects = 'At least one subject is required for tutors';
      }
      if (formData.hourlyRate <= 0) {
        newErrors.hourlyRate = 'Hourly rate must be greater than 0';
      }
    }
    
    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleSave = async () => {
    if (!validateForm()) return;
    
    try {
      // Here you would typically call an API to update the user profile
      // For now, we'll just update the local state
      setSuccessMessage('Profile updated successfully!');
      setIsEditing(false);
      
      // Clear success message after 3 seconds
      setTimeout(() => setSuccessMessage(''), 3000);
    } catch (error) {
      console.error('Error updating profile:', error);
    }
  };

  const handleCancel = () => {
    setIsEditing(false);
    // Reset form data to original user data
    if (user) {
      setFormData({
        name: user.name || '',
        email: user.email || '',
        bio: user.bio || '',
        subjects: user.subjects || [],
        hourlyRate: user.hourlyRate || 0,
        role: user.role || 'student'
      });
    }
    setErrors({});
  };

  if (!user) {
    return (
      <Container maxWidth="md" sx={{ py: 4 }}>
        <Typography variant="h6" color="error">
          Please log in to view your profile.
        </Typography>
      </Container>
    );
  }

  const subjects = [
    'Mathematics', 'Physics', 'Chemistry', 'Biology', 'Computer Science',
    'English', 'History', 'Geography', 'Economics', 'Psychology',
    'Art', 'Music', 'Physical Education', 'Spanish', 'French'
  ];

  return (
    <Container maxWidth="md" sx={{ py: 4 }}>
      <Box sx={{ mb: 4, display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
        <Typography variant="h4">My Profile</Typography>
        {!isEditing ? (
          <Button 
            variant="contained" 
            color="primary"
            onClick={() => setIsEditing(true)}
          >
            Edit Profile
          </Button>
        ) : (
          <Box sx={{ display: 'flex', gap: 1 }}>
            <Button variant="outlined" onClick={handleCancel}>
              Cancel
            </Button>
            <Button variant="contained" color="primary" onClick={handleSave}>
              Save Changes
            </Button>
          </Box>
        )}
      </Box>

      {successMessage && (
        <Alert severity="success" sx={{ mb: 2 }}>
          {successMessage}
        </Alert>
      )}

      <Paper elevation={3} sx={{ p: 4 }}>
        <Grid container spacing={4}>
          <Grid item xs={12} md={4} sx={{ display: 'flex', flexDirection: 'column', alignItems: 'center' }}>
            <Avatar
              src={user.avatar}
              alt={user.name}
              sx={{ width: 150, height: 150, mb: 2, fontSize: '3rem' }}
            >
              {user.name?.charAt(0) || 'U'}
            </Avatar>
            {isEditing && (
              <Button variant="outlined" size="small" sx={{ mt: 1 }}>
                Change Photo
              </Button>
            )}
            
            <Box sx={{ mt: 2, textAlign: 'center' }}>
              <Chip 
                label={user.role?.toUpperCase()} 
                color={user.role === 'tutor' ? 'primary' : 'secondary'}
                sx={{ mb: 1 }}
              />
              {user.role === 'tutor' && (
                <Typography variant="body2" color="text.secondary">
                  ${user.hourlyRate}/hr
                </Typography>
              )}
            </Box>
          </Grid>

          <Grid item xs={12} md={8}>
            <Box component="form" noValidate autoComplete="off">
              <Grid container spacing={2}>
                <Grid item xs={12} sm={6}>
                  <TextField
                    fullWidth
                    label="Full Name"
                    name="name"
                    value={formData.name}
                    onChange={handleChange}
                    variant="outlined"
                    margin="normal"
                    disabled={!isEditing}
                    error={!!errors.name}
                    helperText={errors.name}
                  />
                </Grid>
                <Grid item xs={12} sm={6}>
                  <TextField
                    fullWidth
                    label="Email"
                    name="email"
                    value={formData.email}
                    onChange={handleChange}
                    variant="outlined"
                    margin="normal"
                    disabled={!isEditing}
                    error={!!errors.email}
                    helperText={errors.email}
                  />
                </Grid>
                <Grid item xs={12}>
                  <TextField
                    fullWidth
                    multiline
                    rows={4}
                    label="Bio"
                    name="bio"
                    value={formData.bio}
                    onChange={handleChange}
                    variant="outlined"
                    margin="normal"
                    disabled={!isEditing}
                    placeholder="Tell us about yourself..."
                  />
                </Grid>
                
                {user.role === 'tutor' && (
                  <>
                    <Divider sx={{ width: '100%', my: 2 }} />
                    <Grid item xs={12}>
                      <Typography variant="h6" gutterBottom>
                        Tutor Information
                      </Typography>
                    </Grid>
                    <Grid item xs={12} sm={6}>
                      <FormControl fullWidth margin="normal">
                        <InputLabel>Subjects</InputLabel>
                        <Select
                          multiple
                          name="subjects"
                          value={formData.subjects}
                          onChange={handleSubjectChange}
                          disabled={!isEditing}
                          error={!!errors.subjects}
                          renderValue={(selected) => (
                            <Box sx={{ display: 'flex', flexWrap: 'wrap', gap: 0.5 }}>
                              {selected.map((value) => (
                                <Chip key={value} label={value} size="small" />
                              ))}
                            </Box>
                          )}
                        >
                          {subjects.map((subject) => (
                            <MenuItem key={subject} value={subject}>
                              {subject}
                            </MenuItem>
                          ))}
                        </Select>
                        {errors.subjects && (
                          <Typography color="error" variant="caption">
                            {errors.subjects}
                          </Typography>
                        )}
                      </FormControl>
                    </Grid>
                    <Grid item xs={12} sm={6}>
                      <TextField
                        fullWidth
                        label="Hourly Rate ($)"
                        name="hourlyRate"
                        type="number"
                        value={formData.hourlyRate}
                        onChange={handleChange}
                        variant="outlined"
                        margin="normal"
                        disabled={!isEditing}
                        error={!!errors.hourlyRate}
                        helperText={errors.hourlyRate}
                        InputProps={{
                          startAdornment: <Typography>$</Typography>,
                        }}
                      />
                    </Grid>
                  </>
                )}
              </Grid>
            </Box>
          </Grid>
        </Grid>
      </Paper>
    </Container>
  );
};

export default ProfilePage;