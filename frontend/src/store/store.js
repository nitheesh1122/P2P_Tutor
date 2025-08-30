import { configureStore } from '@reduxjs/toolkit';
import { setupListeners } from '@reduxjs/toolkit/query';
import authReducer from '../features/auth/authSlice';
import { tutorApi } from '../features/api/tutorApi';
import { messageApi } from '../features/api/messageApi';

export const store = configureStore({
  reducer: {
    auth: authReducer,
    [tutorApi.reducerPath]: tutorApi.reducer,
    [messageApi.reducerPath]: messageApi.reducer,
  },
  middleware: (getDefaultMiddleware) =>
    getDefaultMiddleware({
      serializableCheck: {
        // Ignore these field paths in all actions
        ignoredActionPaths: ['meta.arg', 'payload.timestamp'],
        // Ignore these field paths in the state
        ignoredPaths: ['items.dates'],
      },
    }).concat(tutorApi.middleware, messageApi.middleware),
  devTools: process.env.NODE_ENV !== 'production',
});

// Enable refetchOnFocus/refetchOnReconnect behaviors
setupListeners(store.dispatch);

export default store;
