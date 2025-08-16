import { ApiResponseWithPagination } from '@/types/types';
import { createApi } from '@reduxjs/toolkit/query/react';
import { axiosBaseQuery } from '@/lib/api';

export const dashboardOverviewApiSlice = createApi({
    reducerPath: 'dashboardOverviewApi',
    baseQuery: axiosBaseQuery({ baseUrl: '/api/dashboard-overview' }),
    tagTypes: ['accounts'],
    endpoints: (build) => ({
        getMetricsOverview: build.query<
            // TODO: Define the response type
            ApiResponseWithPagination<any>,
            { [key: string]: string | undefined }
        >({
            query: (params) => ({
                url: '',
                method: 'GET',
                params,
            }),
        }),
    }),
});

export const { useGetMetricsOverviewQuery } = dashboardOverviewApiSlice;
