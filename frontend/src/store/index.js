import { configureStore } from '@reduxjs/toolkit';
import { setupListeners } from '@reduxjs/toolkit/query';
import { authApi } from './api/authApi';
import { userApi } from './api/userApi';
import { bookingApi } from './api/bookingApi';
import { reviewApi } from './api/reviewApi';
import { tutorApi } from '../features/api/tutorApi';
import authReducer from '../features/auth/authSlice';
import uiReducer from './slices/uiSlice';

export const store = configureStore({
  reducer: {
    [authApi.reducerPath]: authApi.reducer,
    [userApi.reducerPath]: userApi.reducer,
    [bookingApi.reducerPath]: bookingApi.reducer,
    [reviewApi.reducerPath]: reviewApi.reducer,
    [tutorApi.reducerPath]: tutorApi.reducer,
    auth: authReducer,
    ui: uiReducer,
  },
  middleware: (getDefaultMiddleware) =>
    getDefaultMiddleware()
      .concat(authApi.middleware)
      .concat(userApi.middleware)
      .concat(bookingApi.middleware)
      .concat(reviewApi.middleware)
      .concat(tutorApi.middleware),
  devTools: process.env.NODE_ENV !== 'production',
});

// Setup listeners for RTK Query
setupListeners(store.dispatch);

// Export the store's state type
export const selectState = (state) => state;
export const selectAuth = (state) => state.auth;
export const selectUI = (state) => state.ui;
