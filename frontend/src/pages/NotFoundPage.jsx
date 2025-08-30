import React from 'react';
import { Container, Typography, Box, Button, Paper } from '@mui/material';
import { Home, Search, ArrowBack } from '@mui/icons-material';
import { useNavigate } from 'react-router-dom';

const NotFoundPage = () => {
  const navigate = useNavigate();

  return (
    <Container maxWidth="md" sx={{ py: 8 }}>
      <Paper elevation={3} sx={{ p: 6, textAlign: 'center' }}>
        <Typography variant="h1" component="h1" sx={{ fontSize: '6rem', fontWeight: 'bold', color: 'primary.main', mb: 2 }}>
          404
        </Typography>
        
        <Typography variant="h4" component="h2" gutterBottom>
          Page Not Found
        </Typography>
        
        <Typography variant="body1" color="text.secondary" sx={{ mb: 4, maxWidth: 500, mx: 'auto' }}>
          The page you're looking for doesn't exist or has been moved. 
          Don't worry, you can find your way back to learning with our expert tutors.
        </Typography>

        <Box sx={{ display: 'flex', gap: 2, justifyContent: 'center', flexWrap: 'wrap' }}>
          <Button
            variant="contained"
            color="primary"
            size="large"
            startIcon={<Home />}
            onClick={() => navigate('/')}
          >
            Go Home
          </Button>
          
          <Button
            variant="outlined"
            color="primary"
            size="large"
            startIcon={<Search />}
            onClick={() => navigate('/tutors')}
          >
            Find Tutors
          </Button>
          
          <Button
            variant="text"
            color="primary"
            size="large"
            startIcon={<ArrowBack />}
            onClick={() => navigate(-1)}
          >
            Go Back
          </Button>
        </Box>

        <Box sx={{ mt: 6, p: 3, bgcolor: 'grey.50', borderRadius: 2 }}>
          <Typography variant="h6" gutterBottom>
            Need Help?
          </Typography>
          <Typography variant="body2" color="text.secondary">
            If you believe this is an error, please contact our support team. 
            We're here to help you get back to learning!
          </Typography>
        </Box>
      </Paper>
    </Container>
  );
};

export default NotFoundPage;
