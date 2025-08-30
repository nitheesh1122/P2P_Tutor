import { createApi, fetchBaseQuery } from '@reduxjs/toolkit/query/react';

const baseQuery = fetchBaseQuery({
  baseUrl: '/api/reviews',
  prepareHeaders: (headers, { getState }) => {
    const token = getState().auth.token;
    if (token) {
      headers.set('authorization', `Bearer ${token}`);
    }
    return headers;
  },
});

export const reviewApi = createApi({
  reducerPath: 'reviewApi',
  baseQuery,
  tagTypes: ['Review'],
  endpoints: (builder) => ({
    // Create a new review
    createReview: builder.mutation({
      query: (reviewData) => ({
        url: '/',
        method: 'POST',
        body: reviewData,
      }),
      invalidatesTags: ['Review'],
    }),
    
    // Get reviews for a specific tutor
    getTutorReviews: builder.query({
      query: (tutorId, { page = 1, limit = 10 }) => ({
        url: `/tutor/${tutorId}`,
        params: { page, limit },
      }),
      providesTags: (result, error, tutorId) => [
        { type: 'Review', tutorId },
      ],
    }),
    
    // Get reviews by the current user
    getMyReviews: builder.query({
      query: () => '/me',
      providesTags: ['Review'],
    }),
    
    // Get reviews for the current user as a tutor
    getMyTutorReviews: builder.query({
      query: () => '/me/tutor',
      providesTags: ['Review'],
    }),
    
    // Update a review
    updateReview: builder.mutation({
      query: ({ id, ...updates }) => ({
        url: `/${id}`,
        method: 'PATCH',
        body: updates,
      }),
      invalidatesTags: (result, error, { id }) => [
        { type: 'Review', id },
        'Review',
      ],
    }),
    
    // Delete a review
    deleteReview: builder.mutation({
      query: (id) => ({
        url: `/${id}`,
        method: 'DELETE',
      }),
      invalidatesTags: (result, error, id) => [
        { type: 'Review', id },
        'Review',
      ],
    }),
    
    // Get tutor's average rating
    getTutorAverageRating: builder.query({
      query: (tutorId) => `/tutor/${tutorId}/average`,
      providesTags: (result, error, tutorId) => [
        { type: 'Review', tutorId },
      ],
    }),
  }),
});

export const {
  useCreateReviewMutation,
  useGetTutorReviewsQuery,
  useGetMyReviewsQuery,
  useGetMyTutorReviewsQuery,
  useUpdateReviewMutation,
  useDeleteReviewMutation,
  useGetTutorAverageRatingQuery,
} = reviewApi;
