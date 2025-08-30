import React from 'react';
import { Outlet } from 'react-router-dom';
import { Box, Container, CssBaseline, AppBar, Toolbar, Typography, Button, Menu, MenuItem, IconButton, Avatar, Tooltip } from '@mui/material';
import { useNavigate } from 'react-router-dom';
import { useDispatch, useSelector } from 'react-redux';
import { logout } from '../features/auth/authSlice';
import { useTheme } from '../hooks/useTheme';
import { Brightness4, Brightness7 } from '@mui/icons-material';

const MainLayout = () => {
  const navigate = useNavigate();
  const dispatch = useDispatch();
  const { userInfo } = useSelector((state) => state.auth);
  const { mode, toggleColorMode } = useTheme();
  const [anchorEl, setAnchorEl] = React.useState(null);

  const handleLogout = () => {
    dispatch(logout());
            navigate('/auth/login');
  };

  const handleMenuOpen = (event) => {
    setAnchorEl(event.currentTarget);
  };

  const handleMenuClose = () => {
    setAnchorEl(null);
  };

  const handleProfileClick = () => {
    handleMenuClose();
    navigate('/profile');
  };

  const handleBookingsClick = () => {
    handleMenuClose();
    navigate('/bookings');
  };

  const handleMessagesClick = () => {
    handleMenuClose();
    navigate('/messages');
  };

  const handleAdminClick = () => {
    handleMenuClose();
    navigate('/admin');
  };

  return (
    <Box sx={{ display: 'flex', minHeight: '100vh' }}>
      <CssBaseline />
      <AppBar position="fixed" sx={{ zIndex: (theme) => theme.zIndex.drawer + 1 }}>
        <Toolbar>
          <Typography 
            variant="h6" 
            component="div" 
            sx={{ flexGrow: 1, cursor: 'pointer' }} 
            onClick={() => navigate('/')}
          >
            P2P Tutor
          </Typography>
          
          {userInfo ? (
            <>
              {userInfo.user?.role === 'student' && (
                <Button 
                  color="inherit" 
                  onClick={() => navigate('/tutors')}
                  sx={{ mr: 1 }}
                >
                  Find Tutors
                </Button>
              )}
              
              {userInfo.user?.role === 'tutor' && (
                <Button 
                  color="inherit" 
                  onClick={() => navigate('/bookings')}
                  sx={{ mr: 1 }}
                >
                  My Sessions
                </Button>
              )}
              
              <Tooltip title={`Switch to ${mode === 'light' ? 'dark' : 'light'} mode`}>
                <IconButton color="inherit" onClick={toggleColorMode} sx={{ mr: 1 }}>
                  {mode === 'light' ? <Brightness4 /> : <Brightness7 />}
                </IconButton>
              </Tooltip>
              
              <IconButton
                onClick={handleMenuOpen}
                color="inherit"
                sx={{ ml: 1 }}
              >
                <Avatar sx={{ width: 32, height: 32, bgcolor: 'secondary.main' }}>
                  {userInfo.user?.name?.charAt(0) || 'U'}
                </Avatar>
              </IconButton>
              
              <Menu
                anchorEl={anchorEl}
                open={Boolean(anchorEl)}
                onClose={handleMenuClose}
                anchorOrigin={{
                  vertical: 'bottom',
                  horizontal: 'right',
                }}
                transformOrigin={{
                  vertical: 'top',
                  horizontal: 'right',
                }}
              >
                <MenuItem onClick={handleProfileClick}>Profile</MenuItem>
                {userInfo.user?.role === 'student' && (
                  <MenuItem onClick={handleBookingsClick}>My Bookings</MenuItem>
                )}
                {userInfo.user?.role === 'tutor' && (
                  <MenuItem onClick={handleBookingsClick}>My Sessions</MenuItem>
                )}
                <MenuItem onClick={handleMessagesClick}>Messages</MenuItem>
                {userInfo.user?.role === 'admin' && (
                  <MenuItem onClick={handleAdminClick}>Admin Dashboard</MenuItem>
                )}
                <MenuItem onClick={handleLogout}>Logout</MenuItem>
              </Menu>
            </>
          ) : (
            <>
                              <Button color="inherit" onClick={() => navigate('/auth/login')}>
                  Login
                </Button>
                <Button color="inherit" onClick={() => navigate('/auth/register')}>
                  Register
                </Button>
            </>
          )}
        </Toolbar>
      </AppBar>
      <Box component="main" sx={{ flexGrow: 1, p: 3, pt: 10 }}>
        <Container maxWidth="lg">
          <Outlet />
        </Container>
      </Box>
    </Box>
  );
};

export default MainLayout;
