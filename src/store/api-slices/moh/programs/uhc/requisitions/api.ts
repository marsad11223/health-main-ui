import { createApi } from '@reduxjs/toolkit/query/react';

import {
    ApiResponseWithPagination,
    ApiResponseWithPaginationForMOH,
    Requisition,
    RequisitionSubCounty,
    ApiResponseWithStatus,
} from '@/types/types';
import { axiosBaseQuery } from '@/lib/api';

export const mohRequisitionsApi = createApi({
    reducerPath: 'mohRequisitionsApi',
    baseQuery: axiosBaseQuery({ baseUrl: '/api/moh/programs/uhc/requisition' }),
    tagTypes: ['Requisitions'],
    endpoints: (builder) => ({
        getCountyRequisitions: builder.query<
            ApiResponseWithPagination<Requisition>,
            {
                workflow_state?: string;
                county_id?: string;
                from_date?: string;
                to_date?: string;
                status?: string;
            }
        >({
            query: (params) => ({
                url: '',
                method: 'GET',
                params,
            }),
        }),

        getSubcountyRequisition: builder.query<
            ApiResponseWithPaginationForMOH<RequisitionSubCounty>,
            {
                workflow_state?: string;
                county_id: string;
                from_date?: string;
                to_date?: string;
                status?: string;
                page?: string;
                limit?: string;
            }
        >({
            query: (params) => ({
                url: '/sub-county',
                method: 'GET',
                params,
            }),
        }),

        addRequisitionComment: builder.mutation<
            ApiResponseWithStatus<any>,
            any
        >({
            query: (data) => ({
                url: '/comment',
                method: 'POST',
                body: data,
            }),
        }),

        getCommentsList: builder.query<any, any>({
            query: ({ id }) => ({
                url: '/comment',
                method: 'GET',
                params: { id },
            }),
        }),
    }),
});

// Re-export the hooks from the shared API
export const {
    useGetCountyRequisitionsQuery,
    useGetSubcountyRequisitionQuery,
    useAddRequisitionCommentMutation,
    useGetCommentsListQuery,
} = mohRequisitionsApi;
