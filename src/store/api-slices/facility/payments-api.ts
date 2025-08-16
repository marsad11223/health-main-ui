import { ApiResponseWithPagination, FacilityPayments } from '@/types/types';
import { createApi, fetchBaseQuery } from '@reduxjs/toolkit/query/react';

export const paymentsApiSlice = createApi({
    reducerPath: 'paymentsApi',
    baseQuery: fetchBaseQuery({ baseUrl: '/api' }),
    tagTypes: ['payments'],
    endpoints: (build) => ({
        getPaymenntsList: build.query<
            ApiResponseWithPagination<FacilityPayments>,
            { page: number; limit: number }
        >({
            query: (data) => ({
                url: `/facility/management/payments`,
                params: {
                    page: data.page,
                    limit: data.limit,
                },
            }),
        }),
        getAllTransactionsList: build.query<
            ApiResponseWithPagination<FacilityPayments>,
            { page: number; limit: number; search?: string; filters?: any }
        >({
            query: (data) => ({
                url: `/facility/management/transactions`,
                params: {
                    page: data.page,
                    limit: data.limit,
                    search: data.search,
                    filters: data.filters,
                },
            }),
        }),
    }),
});

export const { useGetPaymenntsListQuery, useGetAllTransactionsListQuery } =
    paymentsApiSlice;
