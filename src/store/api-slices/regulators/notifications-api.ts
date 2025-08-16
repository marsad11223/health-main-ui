import {
    LicenseRenewalPayload,
    SystemNotification,
} from '@/components/features/dashboard/notification-hub/notifications-schemas';
import { axiosBaseQuery } from '@/lib/api';
import { ApiResponse } from '@/types/types';

import { createApi } from '@reduxjs/toolkit/query/react';

export const notificationApi = createApi({
    reducerPath: 'notifications-api',
    baseQuery: axiosBaseQuery({ baseUrl: '/api/regulators/notifications' }),
    tagTypes: ['notifications'],
    endpoints: (builder) => ({
        getNotifications: builder.query<
            ApiResponse<SystemNotification[]>,
            {
                date?: string;
                page?: number;
                limit?: number;
                search?: string;
                filters?: string;
            }
        >({
            query: (params) => ({ url: '/', params }),
            providesTags: [{ id: 'notifications', type: 'notifications' }],
        }),
        createLicenseRenewalReminder: builder.mutation<
            ApiResponse<LicenseRenewalPayload>,
            LicenseRenewalPayload
        >({
            query: (data) => ({
                url: `/license-renewal-reminder`,
                method: 'POST',
                data,
            }),
            invalidatesTags: ['notifications'],
        }),
    }),
});

export const {
    useGetNotificationsQuery,
    useCreateLicenseRenewalReminderMutation,
} = notificationApi;
