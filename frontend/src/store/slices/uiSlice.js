import { createSlice } from '@reduxjs/toolkit';

const prefersDarkMode = window.matchMedia('(prefers-color-scheme: dark)').matches;

const initialState = {
  isSidebarOpen: true,
  currentTheme: localStorage.getItem('theme') || (prefersDarkMode ? 'dark' : 'light'),
  isLoading: false,
  isMobile: window.innerWidth < 768,
  toast: {
    show: false,
    message: '',
    type: 'info',
  },
};

const uiSlice = createSlice({
  name: 'ui',
  initialState,
  reducers: {
    toggleSidebar: (state) => {
      state.isSidebarOpen = !state.isSidebarOpen;
    },
    setTheme: (state, action) => {
      state.currentTheme = action.payload;
      localStorage.setItem('theme', action.payload);
      document.documentElement.setAttribute('data-theme', action.payload);
    },
    setLoading: (state, action) => {
      state.isLoading = action.payload;
    },
    setMobileView: (state, action) => {
      state.isMobile = action.payload;
    },
    showToast: (state, action) => {
      state.toast = {
        show: true,
        message: action.payload.message,
        type: action.payload.type || 'info',
      };
    },
    hideToast: (state) => {
      state.toast.show = false;
    },
  },
});

export const {
  toggleSidebar,
  setTheme,
  setLoading,
  setMobileView,
  showToast,
  hideToast,
} = uiSlice.actions;

export default uiSlice.reducer;
