import { createApi, fetchBaseQuery } from '@reduxjs/toolkit/query/react';

const baseQuery = fetchBaseQuery({
  baseUrl: '/api/bookings',
  prepareHeaders: (headers, { getState }) => {
    const token = getState().auth.token;
    if (token) {
      headers.set('authorization', `Bearer ${token}`);
    }
    return headers;
  },
});

export const bookingApi = createApi({
  reducerPath: 'bookingApi',
  baseQuery,
  tagTypes: ['Booking'],
  endpoints: (builder) => ({
    // Create a new booking
    createBooking: builder.mutation({
      query: (bookingData) => ({
        url: '/',
        method: 'POST',
        body: bookingData,
      }),
      invalidatesTags: ['Booking'],
    }),
    
    // Get all bookings for the current user
    getMyBookings: builder.query({
      query: ({ status, page = 1, limit = 10 }) => {
        const params = new URLSearchParams();
        if (status) params.append('status', status);
        params.append('page', page);
        params.append('limit', limit);
        
        return { url: `/me?${params.toString()}` };
      },
      providesTags: ['Booking'],
    }),
    
    // Get bookings for a specific tutor
    getTutorBookings: builder.query({
      query: (tutorId) => `/tutor/${tutorId}`,
      providesTags: ['Booking'],
    }),
    
    // Get a specific booking by ID
    getBookingById: builder.query({
      query: (id) => `/${id}`,
      providesTags: (result, error, id) => [{ type: 'Booking', id }],
    }),
    
    // Update booking status
    updateBookingStatus: builder.mutation({
      query: ({ id, status }) => ({
        url: `/${id}/status`,
        method: 'PATCH',
        body: { status },
      }),
      invalidatesTags: (result, error, { id }) => [
        { type: 'Booking', id },
        'Booking',
      ],
    }),
    
    // Cancel a booking
    cancelBooking: builder.mutation({
      query: (id) => ({
        url: `/${id}/cancel`,
        method: 'PATCH',
      }),
      invalidatesTags: (result, error, id) => [
        { type: 'Booking', id },
        'Booking',
      ],
    }),
    
    // Get available time slots for a tutor
    getAvailableSlots: builder.query({
      query: ({ tutorId, date }) => ({
        url: `/availability/${tutorId}`,
        params: { date },
      }),
    }),
    
    // Reschedule a booking
    rescheduleBooking: builder.mutation({
      query: ({ id, date, timeSlot }) => ({
        url: `/${id}/reschedule`,
        method: 'PATCH',
        body: { date, timeSlot },
      }),
      invalidatesTags: (result, error, { id }) => [
        { type: 'Booking', id },
        'Booking',
      ],
    }),
  }),
});

export const {
  useCreateBookingMutation,
  useGetMyBookingsQuery,
  useGetTutorBookingsQuery,
  useGetBookingByIdQuery,
  useUpdateBookingStatusMutation,
  useCancelBookingMutation,
  useGetAvailableSlotsQuery,
  useRescheduleBookingMutation,
} = bookingApi;
