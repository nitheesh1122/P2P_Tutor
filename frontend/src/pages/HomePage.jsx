import React, { useState } from 'react';
import { 
  Container, 
  Typography, 
  Button, 
  Box, 
  Grid, 
  Card, 
  CardContent,
  TextField,
  InputAdornment,
  Paper,
  Avatar,
  Chip,
  Stack,
  Divider,
  useTheme,
  useMediaQuery
} from '@mui/material';
import { 
  Search, 
  School, 
  Schedule, 
  VideoCall, 
  Star,
  TrendingUp,
  Security,
  Support,
  Psychology,
  Science,
  Code,
  Language,
  MusicNote,
  Brush
} from '@mui/icons-material';
import { useNavigate } from 'react-router-dom';
import { useSelector } from 'react-redux';

const HomePage = () => {
  const navigate = useNavigate();
  const { userInfo } = useSelector((state) => state.auth);
  const [searchQuery, setSearchQuery] = useState('');
  const theme = useTheme();
  const isMobile = useMediaQuery(theme.breakpoints.down('md'));

  const handleSearch = () => {
    if (searchQuery.trim()) {
      navigate(`/tutors?search=${encodeURIComponent(searchQuery.trim())}`);
    }
  };

  const handleKeyPress = (e) => {
    if (e.key === 'Enter') {
      handleSearch();
    }
  };

  const popularSubjects = [
    { name: 'Mathematics', icon: <School />, color: '#2196F3' },
    { name: 'Computer Science', icon: <Code />, color: '#FF9800' },
    { name: 'English', icon: <Language />, color: '#4CAF50' },
    { name: 'Physics', icon: <Science />, color: '#9C27B0' },
    { name: 'Psychology', icon: <Psychology />, color: '#E91E63' },
    { name: 'Music', icon: <MusicNote />, color: '#FF5722' },
    { name: 'Art', icon: <Brush />, color: '#795548' },
    { name: 'Chemistry', icon: <Science />, color: '#607D8B' }
  ];

  const features = [
    {
      icon: <School sx={{ fontSize: 40 }} />,
      title: 'Expert Tutors',
      description: 'Learn from qualified professionals with years of teaching experience',
      color: theme.palette.primary.main
    },
    {
      icon: <Schedule sx={{ fontSize: 40 }} />,
      title: 'Flexible Scheduling',
      description: 'Book sessions that fit your schedule, 24/7 availability',
      color: theme.palette.secondary.main
    },
    {
      icon: <VideoCall sx={{ fontSize: 40 }} />,
      title: 'Interactive Learning',
      description: 'Engage in real-time video sessions with screen sharing',
      color: '#4CAF50'
    },
    {
      icon: <Security sx={{ fontSize: 40 }} />,
      title: 'Secure Platform',
      description: 'Your data and sessions are protected with enterprise-grade security',
      color: '#FF9800'
    },
    {
      icon: <Support sx={{ fontSize: 40 }} />,
      title: '24/7 Support',
      description: 'Get help whenever you need it with our dedicated support team',
      color: '#9C27B0'
    },
    {
      icon: <TrendingUp sx={{ fontSize: 40 }} />,
      title: 'Progress Tracking',
      description: 'Monitor your learning progress with detailed analytics',
      color: '#E91E63'
    }
  ];

  const stats = [
    { number: '1000+', label: 'Expert Tutors', color: theme.palette.primary.main },
    { number: '50+', label: 'Subjects', color: theme.palette.secondary.main },
    { number: '24/7', label: 'Availability', color: '#4CAF50' },
    { number: '4.8★', label: 'Average Rating', color: '#FF9800' }
  ];

  return (
    <Box sx={{ minHeight: '100vh' }}>
      {/* Hero Section */}
      <Box
        sx={{
          background: `linear-gradient(135deg, ${theme.palette.primary.main} 0%, ${theme.palette.primary.dark} 100%)`,
          color: 'white',
          py: { xs: 6, md: 12 },
          position: 'relative',
          overflow: 'hidden'
        }}
      >
        {/* Background Pattern */}
        <Box
          sx={{
            position: 'absolute',
            top: 0,
            left: 0,
            right: 0,
            bottom: 0,
            opacity: 0.1,
            backgroundImage: 'radial-gradient(circle at 25% 25%, white 2px, transparent 2px)',
            backgroundSize: '50px 50px'
          }}
        />
        
        <Container maxWidth="lg">
          <Grid container spacing={4} alignItems="center">
            <Grid item xs={12} md={6}>
              <Typography 
                variant={isMobile ? 'h3' : 'h2'} 
                component="h1" 
                gutterBottom
                sx={{ 
                  fontWeight: 700,
                  textShadow: '2px 2px 4px rgba(0,0,0,0.3)'
                }}
              >
                Learn from the Best
                <Box component="span" sx={{ display: 'block', color: theme.palette.secondary.light }}>
                  Teach with Passion
                </Box>
              </Typography>
              
              <Typography 
                variant={isMobile ? 'h6' : 'h5'} 
                sx={{ 
                  mb: 4, 
                  opacity: 0.9,
                  lineHeight: 1.6
                }}
              >
                Connect with expert tutors in any subject. Whether you're a student looking to learn 
                or a professional wanting to share knowledge, P2P Tutor is your platform.
              </Typography>

              {/* Search Section */}
              <Paper 
                elevation={8} 
                sx={{ 
                  p: 3, 
                  mb: 4, 
                  maxWidth: 500,
                  background: 'rgba(255,255,255,0.95)',
                  backdropFilter: 'blur(10px)'
                }}
              >
                <Typography variant="h6" sx={{ mb: 2, color: 'text.primary', fontWeight: 600 }}>
                  Find Your Perfect Tutor
                </Typography>
                <Box sx={{ display: 'flex', gap: 1, flexDirection: isMobile ? 'column' : 'row' }}>
                  <TextField
                    fullWidth
                    placeholder="Search for subjects, tutors, or topics..."
                    value={searchQuery}
                    onChange={(e) => setSearchQuery(e.target.value)}
                    onKeyPress={handleKeyPress}
                    InputProps={{
                      startAdornment: (
                        <InputAdornment position="start">
                          <Search color="primary" />
                        </InputAdornment>
                      ),
                    }}
                    sx={{ bgcolor: 'white' }}
                  />
                  <Button
                    variant="contained"
                    color="secondary"
                    onClick={handleSearch}
                    disabled={!searchQuery.trim()}
                    sx={{ 
                      px: 4,
                      py: 1.5,
                      minWidth: isMobile ? '100%' : 'auto'
                    }}
                  >
                    Search
                  </Button>
                </Box>
              </Paper>

              {!userInfo && (
                <Stack 
                  direction={isMobile ? 'column' : 'row'} 
                  spacing={2}
                  sx={{ '& > *': { minWidth: isMobile ? '100%' : 'auto' } }}
                >
                  <Button
                    variant="contained"
                    color="secondary"
                    size="large"
                    onClick={() => navigate('/auth/register')}
                    sx={{ 
                      py: 1.5,
                      px: 4,
                      fontSize: '1.1rem',
                      fontWeight: 600,
                      boxShadow: 3
                    }}
                  >
                    Get Started Free
                  </Button>
                  <Button
                    variant="outlined"
                    color="inherit"
                    size="large"
                    onClick={() => navigate('/auth/login')}
                    sx={{ 
                      py: 1.5,
                      px: 4,
                      fontSize: '1.1rem',
                      fontWeight: 600,
                      borderWidth: 2,
                      '&:hover': { borderWidth: 2 }
                    }}
                  >
                    Sign In
                  </Button>
                </Stack>
              )}
            </Grid>
            
            <Grid item xs={12} md={6}>
              <Box sx={{ textAlign: 'center' }}>
                <Paper
                  elevation={8}
                  sx={{
                    p: 4,
                    background: 'rgba(255,255,255,0.1)',
                    backdropFilter: 'blur(10px)',
                    border: '1px solid rgba(255,255,255,0.2)',
                    borderRadius: 3
                  }}
                >
                  <Typography variant="h4" gutterBottom sx={{ fontWeight: 600 }}>
                    Popular Subjects
                  </Typography>
                  <Grid container spacing={2} sx={{ mt: 2 }}>
                    {popularSubjects.map((subject, index) => (
                      <Grid item xs={6} sm={4} key={index}>
                        <Card
                          sx={{
                            p: 2,
                            textAlign: 'center',
                            background: 'rgba(255,255,255,0.9)',
                            color: 'text.primary',
                            cursor: 'pointer',
                            transition: 'all 0.3s ease',
                            '&:hover': {
                              transform: 'translateY(-4px)',
                              boxShadow: 4
                            }
                          }}
                          onClick={() => navigate(`/tutors?subject=${subject.name}`)}
                        >
                          <Box sx={{ color: subject.color, mb: 1 }}>
                            {subject.icon}
                          </Box>
                          <Typography variant="body2" sx={{ fontWeight: 500 }}>
                            {subject.name}
                          </Typography>
                        </Card>
                      </Grid>
                    ))}
                  </Grid>
                </Paper>
              </Box>
            </Grid>
          </Grid>
        </Container>
      </Box>

      {/* Stats Section */}
      <Box sx={{ py: 6, bgcolor: 'grey.50' }}>
        <Container maxWidth="lg">
          <Typography variant="h4" align="center" gutterBottom sx={{ fontWeight: 600, mb: 4 }}>
            Trusted by Thousands of Learners
          </Typography>
          <Grid container spacing={4}>
            {stats.map((stat, index) => (
              <Grid item xs={6} md={3} key={index}>
                <Box sx={{ textAlign: 'center' }}>
                  <Typography 
                    variant="h2" 
                    sx={{ 
                      color: stat.color, 
                      fontWeight: 700,
                      mb: 1
                    }}
                  >
                    {stat.number}
                  </Typography>
                  <Typography variant="h6" color="text.secondary" sx={{ fontWeight: 500 }}>
                    {stat.label}
                  </Typography>
                </Box>
              </Grid>
            ))}
          </Grid>
        </Container>
      </Box>

      {/* Features Section */}
      <Box sx={{ py: 8 }}>
        <Container maxWidth="lg">
          <Typography variant="h4" align="center" gutterBottom sx={{ fontWeight: 600, mb: 6 }}>
            Why Choose P2P Tutor?
          </Typography>
          <Grid container spacing={4}>
            {features.map((feature, index) => (
              <Grid item xs={12} sm={6} md={4} key={index}>
                <Card 
                  elevation={2}
                  sx={{ 
                    height: '100%',
                    p: 3,
                    textAlign: 'center',
                    transition: 'all 0.3s ease',
                    '&:hover': {
                      transform: 'translateY(-8px)',
                      boxShadow: 6
                    }
                  }}
                >
                  <Box sx={{ color: feature.color, mb: 2 }}>
                    {feature.icon}
                  </Box>
                  <Typography variant="h6" gutterBottom sx={{ fontWeight: 600 }}>
                    {feature.title}
                  </Typography>
                  <Typography color="text.secondary" sx={{ lineHeight: 1.6 }}>
                    {feature.description}
                  </Typography>
                </Card>
              </Grid>
            ))}
          </Grid>
        </Container>
      </Box>

      {/* CTA Section */}
      <Box 
        sx={{ 
          py: 8, 
          bgcolor: 'primary.main',
          color: 'white',
          textAlign: 'center'
        }}
      >
        <Container maxWidth="md">
          <Typography variant="h3" gutterBottom sx={{ fontWeight: 700 }}>
            Ready to Start Learning?
          </Typography>
          <Typography variant="h6" sx={{ mb: 4, opacity: 0.9 }}>
            Join thousands of students and tutors who are already learning and growing together.
          </Typography>
          {!userInfo && (
            <Stack 
              direction={isMobile ? 'column' : 'row'} 
              spacing={2}
              justifyContent="center"
              sx={{ '& > *': { minWidth: isMobile ? '100%' : 'auto' } }}
            >
              <Button
                variant="contained"
                color="secondary"
                size="large"
                onClick={() => navigate('/auth/register')}
                sx={{ 
                  py: 2,
                  px: 6,
                  fontSize: '1.2rem',
                  fontWeight: 600
                }}
              >
                Start Learning Today
              </Button>
              <Button
                variant="outlined"
                color="inherit"
                size="large"
                onClick={() => navigate('/auth/login')}
                sx={{ 
                  py: 2,
                  px: 6,
                  fontSize: '1.2rem',
                  fontWeight: 600,
                  borderWidth: 2,
                  '&:hover': { borderWidth: 2 }
                }}
              >
                Already Have an Account?
              </Button>
            </Stack>
          )}
        </Container>
      </Box>
    </Box>
  );
};

export default HomePage;
