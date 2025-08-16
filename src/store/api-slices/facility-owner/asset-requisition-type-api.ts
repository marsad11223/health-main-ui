import { axiosBaseQuery } from '@/lib/api';
import {
    ApiResponse,
    ApiResponseWithPagination,
    AssetRequisitionType,
} from '@/types/types';
import { createApi } from '@reduxjs/toolkit/query/react';

export const facilityOwnersRequisitionTypesApiSlice = createApi({
    reducerPath: 'facilityOwnersRequisitionTypesApi',
    baseQuery: axiosBaseQuery({
        baseUrl: '/api/facility-owner/management/assets/requisition-type',
    }),
    tagTypes: ['requisitionTypes'],
    endpoints: (build) => ({
        // Create requisition type
        createRequisitionType: build.mutation<
            ApiResponse<AssetRequisitionType>,
            Partial<AssetRequisitionType>
        >({
            query: (data) => ({
                url: '',
                method: 'POST',
                data,
            }),
            invalidatesTags: ['requisitionTypes'],
        }),

        // Get all or single requisition type
        getRequisitionTypes: build.query<
            ApiResponseWithPagination<AssetRequisitionType>,
            {
                id?: string;
                page: number;
                limit: number;
                search?: string;
                filters?: Record<string, string | string[]>;
            }
        >({
            query: ({ id, page, limit, search, filters }) => ({
                url: '',
                params: {
                    id,
                    page,
                    limit,
                    search,
                    ...(filters || {}),
                },
            }),
            providesTags: ['requisitionTypes'],
        }),

        // Update requisition type
        updateRequisitionType: build.mutation<
            ApiResponse<AssetRequisitionType>,
            Partial<AssetRequisitionType>
        >({
            query: (data) => ({
                url: '',
                method: 'PUT',
                data,
            }),
            invalidatesTags: ['requisitionTypes'],
        }),

        // Delete requisition type
        deleteRequisitionType: build.mutation<ApiResponse, { id: string }>({
            query: (data) => ({
                url: '',
                method: 'DELETE',
                data,
            }),
            invalidatesTags: ['requisitionTypes'],
        }),

        // requisition type detail
        getSingleRequisitionType: build.query<
            ApiResponse<AssetRequisitionType>,
            string // id
        >({
            query: (id) => ({
                url: '',
                method: 'GET',
                params: { id },
            }),
            providesTags: ['requisitionTypes'],
        }),
    }),
});

export const {
    useCreateRequisitionTypeMutation,
    useGetRequisitionTypesQuery,
    useUpdateRequisitionTypeMutation,
    useDeleteRequisitionTypeMutation,
    useGetSingleRequisitionTypeQuery,
} = facilityOwnersRequisitionTypesApiSlice;
