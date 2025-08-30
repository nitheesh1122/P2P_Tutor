import { createSlice, createAsyncThunk } from '@reduxjs/toolkit';
import axios from 'axios';
import { toast } from 'react-toastify';

// Async thunks for API calls
export const login = createAsyncThunk(
  'auth/login',
  async ({ email, password }, { rejectWithValue }) => {
    try {
      const { data } = await axios.post('/api/auth/login', { email, password });
      // Store the normalized structure in localStorage
      const normalizedData = {
        user: data.user,
        token: data.token
      };
      localStorage.setItem('userInfo', JSON.stringify(normalizedData));
      return normalizedData;
    } catch (error) {
      const message =
        error.response && error.response.data.message
          ? error.response.data.message
          : error.message;
      return rejectWithValue(message);
    }
  }
);

export const register = createAsyncThunk(
  'auth/register',
  async ({ name, email, password, role }, { rejectWithValue }) => {
    try {
      const { data } = await axios.post('/api/auth/register', {
        name,
        email,
        password,
        role,
      });
      // Store the normalized structure in localStorage
      const normalizedData = {
        user: data.user,
        token: data.token
      };
      localStorage.setItem('userInfo', JSON.stringify(normalizedData));
      return normalizedData;
    } catch (error) {
      const message =
        error.response && error.response.data.message
          ? error.response.data.message
          : error.message;
      return rejectWithValue(message);
    }
  }
);

// Get user info from localStorage if exists
const userInfoFromStorage = localStorage.getItem('userInfo')
  ? JSON.parse(localStorage.getItem('userInfo'))
  : null;

// Ensure the data structure is correct
const normalizedUserInfo = userInfoFromStorage ? {
  user: userInfoFromStorage.user || userInfoFromStorage,
  token: userInfoFromStorage.token
} : null;

const initialState = {
  userInfo: normalizedUserInfo,
  loading: false,
  error: null,
};

const authSlice = createSlice({
  name: 'auth',
  initialState,
  reducers: {
    setCredentials: (state, action) => {
      const { user, token } = action.payload;
      state.userInfo = { user, token };
      state.loading = false;
      state.error = null;
    },
    logout: (state) => {
      localStorage.removeItem('userInfo');
      state.userInfo = null;
      state.loading = false;
      state.error = null;
      toast.success('Successfully logged out');
    },
    resetError: (state) => {
      state.error = null;
    },
  },
  extraReducers: (builder) => {
    // Login
    builder.addCase(login.pending, (state) => {
      state.loading = true;
      state.error = null;
    });
    builder.addCase(login.fulfilled, (state, action) => {
      state.loading = false;
      // Ensure the data structure matches what the components expect
      state.userInfo = {
        user: action.payload.user,
        token: action.payload.token
      };
      toast.success('Login successful');
    });
    builder.addCase(login.rejected, (state, action) => {
      state.loading = false;
      state.error = action.payload;
      toast.error(action.payload || 'Login failed');
    });

    // Register
    builder.addCase(register.pending, (state) => {
      state.loading = true;
      state.error = null;
    });
    builder.addCase(register.fulfilled, (state, action) => {
      state.loading = false;
      // Ensure the data structure matches what the components expect
      state.userInfo = {
        user: action.payload.user,
        token: action.payload.token
      };
      toast.success('Registration successful');
    });
    builder.addCase(register.rejected, (state, action) => {
      state.loading = false;
      state.error = action.payload;
      toast.error(action.payload || 'Registration failed');
    });
  },
});

export const { logout, resetError, setCredentials } = authSlice.actions;
export default authSlice.reducer;
