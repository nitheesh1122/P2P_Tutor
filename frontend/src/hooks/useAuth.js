import { useEffect, useCallback } from 'react';
import { useDispatch, useSelector } from 'react-redux';
import { useNavigate, useLocation } from 'react-router-dom';
import { jwtDecode } from 'jwt-decode';
import { login, register, logout as logoutAction } from '../features/auth/authSlice';

export const useAuth = () => {
  const dispatch = useDispatch();
  const navigate = useNavigate();
  const location = useLocation();
  
  // Get auth state from Redux store
  const { userInfo, loading, error } = useSelector((state) => state.auth);
  const isAuthenticated = !!userInfo?.token;
  
  // Check if token is expired
  const isTokenExpired = (token) => {
    if (!token) return true;
    try {
      const decoded = jwtDecode(token);
      return decoded.exp * 1000 < Date.now();
    } catch (error) {
      return true;
    }
  };

  // Initialize auth state from localStorage
  useEffect(() => {
    const userInfo = JSON.parse(localStorage.getItem('userInfo') || 'null');
    
    if (userInfo?.token && !isTokenExpired(userInfo.token)) {
      // The auth slice already handles this in the initial state
      // No need to dispatch anything as the state is already set
    } else if (userInfo) {
      // Clear invalid auth data
      localStorage.removeItem('userInfo');
    }
  }, []);

  // Handle login
  const handleLogin = async (credentials) => {
    try {
      const result = await dispatch(login(credentials));
      
      if (login.fulfilled.match(result)) {
        // Login successful, redirect to intended page or home
        const from = location.state?.from?.pathname || '/';
        navigate(from, { replace: true });
        return { success: true };
      } else {
        // Login failed, error is already handled by the auth slice
        return { 
          success: false, 
          error: result.error?.message || 'Login failed. Please try again.'
        };
      }
    } catch (error) {
      console.error('Login error:', error);
      return { 
        success: false, 
        error: error.message || 'An unexpected error occurred during login.'
      };
    }
  };

  // Handle registration
  const handleRegister = async (userData) => {
    try {
      const result = await dispatch(register(userData));
      
      if (register.fulfilled.match(result)) {
        return { success: true, data: result.payload };
      } else {
        return { 
          success: false, 
          error: result.error?.message || 'Registration failed. Please try again.'
        };
      }
    } catch (error) {
      console.error('Registration error:', error);
      return { 
        success: false, 
        error: error.message || 'An unexpected error occurred during registration.'
      };
    }
  };

  // Handle logout
  const logout = useCallback(async () => {
    try {
      // The logout action will handle clearing the Redux store and localStorage
      dispatch(logoutAction());
      
      // Redirect to login
      navigate('/login');
    } catch (error) {
      console.error('Logout error:', error);
      // Even if there's an error, we still want to clear the auth state
      dispatch(logoutAction());
      navigate('/login');
    }
  }, [dispatch, navigate]);

  // Check if user has required role
  const hasRole = (requiredRole) => {
    if (!isAuthenticated || !userInfo?.user?.role) return false;
    return userInfo.user.role === requiredRole;
  };

  return {
    user: userInfo?.user || null,
    token: userInfo?.token || null,
    isAuthenticated,
    loading,
    error,
    login: handleLogin,
    register: handleRegister,
    logout,
    hasRole,
  };
};

export default useAuth;
