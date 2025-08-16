import { axiosBaseQuery } from '@/lib/api';
import {
    ApiFilterQuery,
    ApiResponse,
    ApiResponseWithPagination,
    FacilityServicePoints,
} from '@/types/types';
import { createApi } from '@reduxjs/toolkit/query/react';

export const facilityServicePointsApiSlice = createApi({
    reducerPath: 'faciityServicePointsApiSlice',
    baseQuery: axiosBaseQuery({
        baseUrl: '/api',
    }),
    tagTypes: ['servicePointsData'],
    endpoints: (builder) => ({
        // get
        getServicePointsData: builder.query<
            ApiResponseWithPagination<FacilityServicePoints>,
            {
                page?: number;
                limit?: number;
                search?: string;
                filters?: ApiFilterQuery<FacilityServicePoints>;
            }
        >({
            query: (params) => ({
                url: `/facility/management/services`,
                params,
            }),
        }),

        // post
        createServicePoints: builder.mutation<
            ApiResponse<FacilityServicePoints>,
            FacilityServicePoints // TODO: check agina
        >({
            query: (data) => ({
                url: `/facility/management/services`,
                method: 'POST',
                data,
            }),
        }),

        // put
        updateServicePoints: builder.mutation<
            ApiResponse<FacilityServicePoints>,
            FacilityServicePoints // TODO: check agina
        >({
            query: (data) => ({
                url: `/facility/management/services`,
                method: 'PUT',
                data,
            }),
        }),

        // delete
        deleteServicePoint: builder.mutation<ApiResponse, { idNumber: string }>(
            {
                query: (data) => ({
                    url: `/facility/management/services`,
                    method: 'DELETE',
                    data,
                }),
            },
        ),
    }),
});

export const {
    useGetServicePointsDataQuery,
    useCreateServicePointsMutation,
    useUpdateServicePointsMutation,
    useDeleteServicePointMutation,
} = facilityServicePointsApiSlice;
