import {
    ApiResponseWithPagination,
    FacilityEmployee,
    ApiFilterQuery,
} from '@/types/types';
import { createApi } from '@reduxjs/toolkit/query/react';
import { axiosBaseQuery } from '@/lib/api';

export const healthProfessionalsApiSlice = createApi({
    reducerPath: 'settingsHealthProfessionalApi',
    baseQuery: axiosBaseQuery({ baseUrl: '/api' }),
    tagTypes: ['employee'],
    endpoints: (build) => ({
        getHealthProfessionals: build.query<
            ApiResponseWithPagination<FacilityEmployee>,
            {
                page: number;
                limit: number;
                search?: string;
                filters?: ApiFilterQuery<FacilityEmployee>;
            }
        >({
            query: (data) => ({
                url: `/moh/settings/health-professionals/`,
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

export const { useGetHealthProfessionalsQuery } = healthProfessionalsApiSlice;
