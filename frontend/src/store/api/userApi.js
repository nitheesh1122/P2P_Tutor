import { createApi, fetchBaseQuery } from '@reduxjs/toolkit/query/react';

const baseQuery = fetchBaseQuery({
  baseUrl: '/api/users',
  prepareHeaders: (headers, { getState }) => {
    const token = getState().auth.token;
    if (token) {
      headers.set('authorization', `Bearer ${token}`);
    }
    return headers;
  },
});

export const userApi = createApi({
  reducerPath: 'userApi',
  baseQuery,
  tagTypes: ['User', 'Tutor'],
  endpoints: (builder) => ({
    // Get all tutors
    getTutors: builder.query({
      query: ({ subject, minRating, page = 1, limit = 10 }) => {
        const params = new URLSearchParams();
        if (subject) params.append('subject', subject);
        if (minRating) params.append('minRating', minRating);
        params.append('page', page);
        params.append('limit', limit);
        
        return { url: `/tutors?${params.toString()}` };
      },
      providesTags: ['Tutor'],
    }),
    
    // Get tutor by ID
    getTutorById: builder.query({
      query: (id) => `/tutors/${id}`,
      providesTags: (result, error, id) => [{ type: 'Tutor', id }],
    }),
    
    // Update tutor profile (for tutors)
    updateTutorProfile: builder.mutation({
      query: ({ id, ...updates }) => ({
        url: `/tutors/${id}`,
        method: 'PATCH',
        body: updates,
      }),
      invalidatesTags: (result, error, { id }) => [
        { type: 'Tutor', id },
        { type: 'User' },
      ],
    }),
    
    // Update user profile
    updateProfile: builder.mutation({
      query: (userData) => ({
        url: '/profile',
        method: 'PATCH',
        body: userData,
      }),
      invalidatesTags: ['User'],
    }),
    
    // Update availability (for tutors)
    updateAvailability: builder.mutation({
      query: (availability) => ({
        url: '/availability',
        method: 'PUT',
        body: { availability },
      }),
      invalidatesTags: ['User', 'Tutor'],
    }),
    
    // Upload profile picture
    uploadProfilePicture: builder.mutation({
      query: (file) => {
        const formData = new FormData();
        formData.append('avatar', file);
        
        return {
          url: '/upload-avatar',
          method: 'POST',
          body: formData,
        };
      },
      invalidatesTags: ['User'],
    }),
  }),
});

export const {
  useGetTutorsQuery,
  useGetTutorByIdQuery,
  useUpdateTutorProfileMutation,
  useUpdateProfileMutation,
  useUpdateAvailabilityMutation,
  useUploadProfilePictureMutation,
} = userApi;
