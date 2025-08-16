import { axiosBaseQuery } from '@/lib/api';
import { ApiResponseWithPagination } from '@/types/types';
import { createApi } from '@reduxjs/toolkit/query/react';

export const professionalsLicenseApiSlice = createApi({
    reducerPath: 'professionals-License-api',
    baseQuery: axiosBaseQuery({ baseUrl: '/api/professionals' }),
    tagTypes: ['License'],
    endpoints: (build) => ({
        getEmployeeLicenseData: build.query<
            ApiResponseWithPagination<any>,
            any
        >({
            query: (data) => ({
                url: `/license`,
                method: 'GET',
                params: {
                    page: data.page,
                    limit: data.limit,
                    id: data.id,
                },
            }),
        }),
    }),
});

export const { useGetEmployeeLicenseDataQuery } = professionalsLicenseApiSlice;
