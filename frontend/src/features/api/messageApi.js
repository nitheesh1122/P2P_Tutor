import { createApi, fetchBaseQuery } from '@reduxjs/toolkit/query/react';

export const messageApi = createApi({
  reducerPath: 'messageApi',
  baseQuery: fetchBaseQuery({
    baseUrl: '/api/messages',
    prepareHeaders: (headers, { getState }) => {
      const token = getState().auth?.userInfo?.token;
      if (token) {
        headers.set('authorization', `Bearer ${token}`);
      }
      return headers;
    },
  }),
  tagTypes: ['Message', 'Conversation'],
  endpoints: (builder) => ({
    // Get messages for a specific booking
    getMessages: builder.query({
      query: ({ bookingId, page = 1, limit = 50 }) => ({
        url: `/booking/${bookingId}?page=${page}&limit=${limit}`,
        method: 'GET',
      }),
      providesTags: (result, error, { bookingId }) => [
        { type: 'Message', id: bookingId },
        ...(result?.messages || []).map(({ _id }) => ({ type: 'Message', id: _id })),
      ],
    }),

    // Send a new message
    sendMessage: builder.mutation({
      query: (messageData) => ({
        url: '/',
        method: 'POST',
        body: messageData,
      }),
      invalidatesTags: (result, error, { bookingId }) => [
        { type: 'Message', id: bookingId },
        { type: 'Conversation' },
      ],
    }),

    // Mark message as read
    markAsRead: builder.mutation({
      query: (messageId) => ({
        url: `/${messageId}/read`,
        method: 'PUT',
      }),
      invalidatesTags: (result, error, messageId) => [
        { type: 'Message', id: messageId },
        { type: 'Conversation' },
      ],
    }),

    // Get user's conversations
    getConversations: builder.query({
      query: () => ({
        url: '/conversations',
        method: 'GET',
      }),
      providesTags: ['Conversation'],
    }),
  }),
});

export const {
  useGetMessagesQuery,
  useSendMessageMutation,
  useMarkAsReadMutation,
  useGetConversationsQuery,
} = messageApi;
