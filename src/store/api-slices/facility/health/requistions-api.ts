import { axiosBaseQuery } from '@/lib/api';
import {
    ApiFilterQuery,
    ApiResponse,
    ApiResponseWithPagination,
    Requisition,
} from '@/types/types';
import { createApi } from '@reduxjs/toolkit/query/react';

export const facilityRequisitionApiSlice = createApi({
    reducerPath: 'facilityRequisitionApiSlice',
    baseQuery: axiosBaseQuery({
        baseUrl: '/api',
    }),
    tagTypes: ['departmentsData'],
    endpoints: (builder) => ({
        // get
        getRequistionData: builder.query<
            ApiResponseWithPagination<Requisition>,
            {
                page?: number;
                limit?: number;
                search?: string;
                filters?: ApiFilterQuery<Requisition>;
            }
        >({
            query: (params) => ({
                url: `/facility/management/requisitions`,
                params,
            }),
        }),

        // // post
        createRequisition: builder.mutation<
            ApiResponse<Requisition>,
            Requisition // TODO: check agina
        >({
            query: (data) => ({
                url: `/facility/management/requisitions`,
                method: 'POST',
                data,
            }),
        }),
    }),
});

export const { useGetRequistionDataQuery, useCreateRequisitionMutation } =
    facilityRequisitionApiSlice;
