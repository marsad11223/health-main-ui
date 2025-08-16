import {
    ApiResponseWithPagination,
    FacilityEmployee,
    ApiFilterQuery,
} from '@/types/types';
import { createApi } from '@reduxjs/toolkit/query/react';
import { axiosBaseQuery } from '@/lib/api';

export const facilityClassficationApiSlice = createApi({
    reducerPath: 'settingsClassficationApi',
    baseQuery: axiosBaseQuery({ baseUrl: '/api' }),
    tagTypes: ['employee'],
    endpoints: (build) => ({
        getHealthClassification: build.query<
            ApiResponseWithPagination<FacilityEmployee>,
            {
                page: number;
                limit: number;
                search?: string;
                filters?: ApiFilterQuery<FacilityEmployee>;
            }
        >({
            query: (data) => ({
                url: `/moh/settings/facility-classification/`,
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

export const { useGetHealthClassificationQuery } =
    facilityClassficationApiSlice;
