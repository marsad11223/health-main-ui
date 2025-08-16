import { axiosBaseQuery } from '@/lib/api';
import { ApiResponse, Conversation, Message } from '@/types/types';
import { createApi } from '@reduxjs/toolkit/query/react';

export const professionalsChatApiSlice = createApi({
    reducerPath: 'professionals-chat-api',
    baseQuery: axiosBaseQuery({ baseUrl: '/api/professionals' }),
    tagTypes: ['Bio'],
    endpoints: (build) => ({
        getConversations: build.query<ApiResponse<Conversation[]>, any>({
            query: () => ({
                url: `/chat`,
                method: 'GET',
            }),
        }),
        getMessages: build.query<ApiResponse<Message[]>, any>({
            query: (data) => ({
                url: `/chat/${data.id}`,
                method: 'GET',
            }),
        }),
    }),
});

export const { useGetMessagesQuery, useGetConversationsQuery } =
    professionalsChatApiSlice;
