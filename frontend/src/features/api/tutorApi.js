import { createApi, fetchBaseQuery } from '@reduxjs/toolkit/query/react';

export const tutorApi = createApi({
  reducerPath: 'tutorApi',
  baseQuery: fetchBaseQuery({
    baseUrl: '/api/users',
    prepareHeaders: (headers, { getState }) => {
      const token = getState().auth?.userInfo?.token;
      if (token) {
        headers.set('authorization', `Bearer ${token}`);
      }
      return headers;
    },
  }),
  tagTypes: ['Tutor'],
  endpoints: (builder) => ({
    // Get all tutors with optional filters
    getTutors: builder.query({
      query: (filters = {}) => {
        const params = new URLSearchParams();
        
        // Add filters to query params if they exist
        if (filters.subject) params.append('subject', filters.subject);
        if (filters.minRating) params.append('minRating', filters.minRating);
        if (filters.maxPrice) params.append('maxPrice', filters.maxPrice);
        if (filters.availability) params.append('availability', filters.availability);
        if (filters.search) params.append('search', filters.search);
        if (filters.page) params.append('page', filters.page);
        if (filters.limit) params.append('limit', filters.limit);
        
        const queryString = params.toString();
        return {
          url: `/tutors${queryString ? `?${queryString}` : ''}`,
          method: 'GET',
        };
      },
      providesTags: (result = [], error, arg) => [
        'Tutor',
        ...result.map(({ _id }) => ({ type: 'Tutor', id: _id })),
      ],
    }),
    
    // Get a single tutor by ID
    getTutorById: builder.query({
      query: (id) => `/tutors/${id}`,
      providesTags: (result, error, id) => [{ type: 'Tutor', id }],
    }),
    
    // Get featured tutors
    getFeaturedTutors: builder.query({
      query: () => '/tutors/featured',
      providesTags: (result = []) => [
        'Tutor',
        ...result.map(({ _id }) => ({ type: 'Tutor', id: _id })),
      ],
    }),
    
    // Get tutor availability
    getTutorAvailability: builder.query({
      query: (tutorId) => `/tutors/${tutorId}/availability`,
      providesTags: ['Availability'],
    }),
    
    // Check if tutor is available at a specific time
    checkTutorAvailability: builder.mutation({
      query: ({ tutorId, startTime, endTime }) => ({
        url: `/tutors/${tutorId}/check-availability`,
        method: 'POST',
        body: { startTime, endTime },
      }),
    }),
    
    // Get tutor reviews
    getTutorReviews: builder.query({
      query: (tutorId) => `/reviews/tutor/${tutorId}`,
      providesTags: (result = [], error, tutorId) => [
        { type: 'Review', id: tutorId },
        ...result.map(({ _id }) => ({ type: 'Review', id: _id })),
      ],
    }),
    
    // Add a review for a tutor
    addTutorReview: builder.mutation({
      query: ({ tutorId, review }) => ({
        url: `/reviews`,
        method: 'POST',
        body: review,
      }),
      invalidatesTags: (result, error, { tutorId }) => [
        { type: 'Tutor', id: tutorId },
        { type: 'Review', id: tutorId },
      ],
    }),
    
    // Toggle favorite status for a tutor
    toggleFavoriteTutor: builder.mutation({
      query: (tutorId) => ({
        url: `/tutors/${tutorId}/favorite`,
        method: 'POST',
      }),
      invalidatesTags: (result, error, tutorId) => [
        { type: 'Tutor', id: tutorId },
        { type: 'Tutor', id: 'LIST' },
      ],
    }),
    
    // Get favorite tutors
    getFavoriteTutors: builder.query({
      query: () => '/tutors/favorites',
      providesTags: (result = []) => [
        'Tutor',
        ...result.map(({ _id }) => ({ type: 'Tutor', id: _id })),
      ],
    }),
  }),
});

export const {
  useGetTutorsQuery,
  useGetTutorByIdQuery,
  useGetFeaturedTutorsQuery,
  useGetTutorAvailabilityQuery,
  useCheckTutorAvailabilityMutation,
  useGetTutorReviewsQuery,
  useAddTutorReviewMutation,
  useToggleFavoriteTutorMutation,
  useGetFavoriteTutorsQuery,
} = tutorApi;
