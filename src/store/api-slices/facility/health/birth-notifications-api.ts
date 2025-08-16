import {
    BirthNotification,
    BirthNotificationPayload,
} from '@/components/features/facility/health/birth-notifications/birth-notification-schemas';
import { axiosBaseQuery } from '@/lib/api';
import {
    ApiFilterQuery,
    ApiResponse,
    ApiResponseWithPagination,
} from '@/types/types';
import { createApi } from '@reduxjs/toolkit/query/react';

export const birthNotificationsApiSlice = createApi({
    reducerPath: 'birthNotificationsApi',
    baseQuery: axiosBaseQuery({
        baseUrl: '/api/facility/management/birth-notifications',
    }),
    tagTypes: ['birthNotifications'],
    endpoints: (builder) => ({
        getBirthNotifications: builder.query<
            ApiResponseWithPagination<BirthNotification>,
            {
                page?: number;
                limit?: number;
                search?: string;
                filters?: ApiFilterQuery<BirthNotification>;
            }
        >({
            query: (params) => ({ url: `/`, params }),
            providesTags: [
                { id: 'birthNotifications', type: 'birthNotifications' },
            ],
        }),
        createBirthNotification: builder.mutation<
            ApiResponse<BirthNotification>,
            BirthNotificationPayload
        >({
            query: (data) => ({
                url: `/`,
                method: 'POST',
                data,
            }),
            invalidatesTags: ['birthNotifications'],
        }),
    }),
});

export const {
    useGetBirthNotificationsQuery,
    useCreateBirthNotificationMutation,
} = birthNotificationsApiSlice;
