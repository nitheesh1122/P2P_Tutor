import React, { useState, useEffect } from 'react';
import { Container, Typography, Button, Box, Paper } from '@mui/material';
import { useSelector } from 'react-redux';

const TestPage = () => {
  const { userInfo } = useSelector((state) => state.auth);
  const [apiResult, setApiResult] = useState(null);
  const [loading, setLoading] = useState(false);

  const testAPI = async () => {
    setLoading(true);
    try {
      console.log('Testing API call...');
      const response = await fetch('/api/users/tutors');
      console.log('Response:', response);
      const data = await response.json();
      console.log('Data:', data);
      setApiResult(data);
    } catch (error) {
      console.error('API test failed:', error);
      setApiResult({ error: error.message });
    } finally {
      setLoading(false);
    }
  };

  const testAuth = () => {
    console.log('Auth State:', userInfo);
    console.log('LocalStorage:', localStorage.getItem('userInfo'));
  };

  return (
    <Container>
      <Typography variant="h4" sx={{ mt: 4, mb: 4 }}>
        Debug Test Page
      </Typography>

      <Paper sx={{ p: 3, mb: 3 }}>
        <Typography variant="h6" gutterBottom>
          Authentication State
        </Typography>
        <Typography variant="body2" sx={{ fontFamily: 'monospace', mb: 2 }}>
          {JSON.stringify(userInfo, null, 2)}
        </Typography>
        <Button onClick={testAuth} variant="outlined">
          Test Auth State
        </Button>
      </Paper>

      <Paper sx={{ p: 3, mb: 3 }}>
        <Typography variant="h6" gutterBottom>
          API Test
        </Typography>
        <Button 
          onClick={testAPI} 
          variant="contained" 
          disabled={loading}
          sx={{ mb: 2 }}
        >
          {loading ? 'Testing...' : 'Test API Call'}
        </Button>
        
        {apiResult && (
          <Box sx={{ mt: 2 }}>
            <Typography variant="body2" sx={{ fontFamily: 'monospace' }}>
              {JSON.stringify(apiResult, null, 2)}
            </Typography>
          </Box>
        )}
      </Paper>

      <Paper sx={{ p: 3 }}>
        <Typography variant="h6" gutterBottom>
          Browser Console
        </Typography>
        <Typography variant="body2" color="text.secondary">
          Check the browser console for detailed logs
        </Typography>
      </Paper>
    </Container>
  );
};

export default TestPage;
