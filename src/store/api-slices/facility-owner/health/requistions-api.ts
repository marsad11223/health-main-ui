import { axiosBaseQuery } from '@/lib/api';
import {
    ApiFilterQuery,
    ApiResponse,
    ApiResponseWithPagination,
    Requisition,
} from '@/types/types';
import { createApi } from '@reduxjs/toolkit/query/react';

export const facilityOwnerRequisitionApiSlice = createApi({
    reducerPath: 'facilityOwnerRequisitionApiSlice',
    baseQuery: axiosBaseQuery({
        baseUrl: '/api',
    }),
    tagTypes: ['departmentsData'],
    endpoints: (builder) => ({
        // get
        getRequistionData: builder.query<
            ApiResponseWithPagination<Requisition>,
            {
                id?: string;
                page?: number;
                limit?: number;
                search?: string;
                filters?: ApiFilterQuery<Requisition>;
            }
        >({
            query: (params) => ({
                url: `/facility-owner/management/health/requisitions`,
                params,
            }),
        }),

        // // post
        createRequisition: builder.mutation<
            ApiResponse<Requisition>,
            Requisition // TODO: check agina
        >({
            query: (data) => ({
                url: `/facility-owner/management/health/requisitions`,
                method: 'POST',
                data,
            }),
        }),

        // // PUT
        updateRequisition: builder.mutation<
            ApiResponse<Requisition>,
            Requisition // TODO: check agina
        >({
            query: (data) => ({
                url: `/facility-owner/management/health/requisitions`,
                method: 'PUT',
                data,
            }),
        }),
    }),
});

export const {
    useGetRequistionDataQuery,
    useCreateRequisitionMutation,
    useUpdateRequisitionMutation,
} = facilityOwnerRequisitionApiSlice;
