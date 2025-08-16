import { axiosBaseQuery } from '@/lib/api';
import { ApiFacilityOwnerResponse } from '@/types/types';
import { createApi } from '@reduxjs/toolkit/query/react';

interface GetFinancialParams {
    currentTab: string;
    page: number;
    limit: number;
    id: string;
    search: string;
    filters: any;
}

export const financialSliceApi = createApi({
    reducerPath: 'financialSliceApi',
    baseQuery: axiosBaseQuery({ baseUrl: '/api' }),
    tagTypes: ['financials'],
    endpoints: (build) => ({
        getOwnerFinancialDetails: build.query<
            ApiFacilityOwnerResponse,
            GetFinancialParams
        >({
            query: (data) => ({
                url: `/facility-owner/management/financial/`,
                params: {
                    currentTab: data.currentTab,
                    page: data.page || 1,
                    limit: data.limit,
                    search: data.search,
                    filters: data.filters,
                },
            }),
        }),
    }),
});

export const { useGetOwnerFinancialDetailsQuery } = financialSliceApi;
