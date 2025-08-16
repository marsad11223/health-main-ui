import { createApi } from '@reduxjs/toolkit/query/react';
import { axiosBaseQuery } from '@/lib/api';
import { ApiResponse } from '@/types/types';
import { CadresForm } from '@/lib/constants/schema';

export const mohdashboardOverviewApiSlice = createApi({
    reducerPath: 'mohdashboardOverviewApi',
    baseQuery: axiosBaseQuery({ baseUrl: '/api/moh/dashboard/overview' }),
    tagTypes: ['accounts'],
    endpoints: (build) => ({
        // TODO: Define the  type
        getMohMetricsOverview: build.query({
            query: (params) => ({
                url: '',
                params: {
                    metric: params.metric,
                    search: params.search,
                    filters: params.filters,
                    licensed: params.licensed,
                },
            }),
        }),

        createCadres: build.mutation<ApiResponse<CadresForm>, CadresForm>({
            query: (data) => ({
                url: `/`,
                method: 'POST',
                data,
            }),
        }),
    }),
});

export const { useGetMohMetricsOverviewQuery, useCreateCadresMutation } =
    mohdashboardOverviewApiSlice;
