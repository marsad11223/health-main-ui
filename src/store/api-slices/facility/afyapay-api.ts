import {
    ApiResponse,
    AfyaPayDashboard,
    AfyaPaySettingsResponse,
} from '@/types/types';
import { createApi } from '@reduxjs/toolkit/query/react';
import { axiosBaseQuery } from '@/lib/api';

export const facilityAfyaPayApiSlice = createApi({
    reducerPath: 'facilityAfyaPayApi',
    baseQuery: axiosBaseQuery({ baseUrl: '/api' }),
    tagTypes: ['afyapay'],
    endpoints: (build) => ({
        getAfyaPayTransactions: build.query<
            ApiResponse<AfyaPayDashboard>,
            { page?: number; limit?: number }
        >({
            query: (data) => ({
                url: `/facility/management/afyapay`,
                params: {
                    page: data.page,
                    limit: data.limit,
                },
            }),
        }),
        addTopup: build.mutation<ApiResponse<any>, { topup: any }>({
            query: (data) => ({
                url: `/facility/management/afyapay`,
                method: 'POST',
                data,
            }),
        }),
        getAfyaPaySettings: build.query<
            ApiResponse<AfyaPaySettingsResponse>,
            void
        >({
            query: () => ({
                url: `/facility/management/afyapay/settings`,
            }),
        }),
    }),
});

export const {
    useGetAfyaPayTransactionsQuery,
    useAddTopupMutation,
    useGetAfyaPaySettingsQuery,
} = facilityAfyaPayApiSlice;
