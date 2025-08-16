import { AssetTypes } from '@/components/features/facility-owner/assets/assets-table';
import { axiosBaseQuery } from '@/lib/api';
import { ConfigureAssetFormType } from '@/lib/constants/schema';
import {
    ApiFilterQuery,
    ApiResponse,
    ApiResponseWithPaginationAndStats,
} from '@/types/types';
import { createApi } from '@reduxjs/toolkit/query/react';

export const facilityOwnerAssetApiSlice = createApi({
    reducerPath: 'facility-owner-asset-api',
    baseQuery: axiosBaseQuery({
        baseUrl: '/api/facility-owner/management/assets',
    }),
    tagTypes: ['assets'],
    endpoints: (builder) => ({
        getAllAssets: builder.query<
            ApiResponseWithPaginationAndStats<AssetTypes>,
            {
                id?: string;
                page?: number;
                limit?: number;
                search?: string;
                filters?: ApiFilterQuery<AssetTypes>;
                currentTab?: string;
            }
        >({
            query: (params) => ({ url: `/`, params }),
            providesTags: [{ id: 'assets', type: 'assets' }],
        }),

        // configure asset
        createAsset: builder.mutation<
            ApiResponse<ConfigureAssetFormType>,
            ConfigureAssetFormType
        >({
            query: (data) => ({
                url: `/`,
                method: 'POST',
                data,
            }),
            invalidatesTags: ['assets'],
        }),
        // Add an Assets - second modal
        addAnAsset: builder.mutation<ApiResponse<any>, FormData>({
            query: (formData) => ({
                url: `/add-asset`,
                method: 'POST',
                body: formData,
                contentType: 'multipart/form-data',
            }),
        }),
        // Add an Assets Create
        updateAsset: builder.mutation<
            ApiResponse<ConfigureAssetFormType>,
            ConfigureAssetFormType
        >({
            query: (data) => ({
                url: `/`,
                method: 'PUT',
                data,
            }),
            invalidatesTags: ['assets'],
        }),

        deleteSingleAsset: builder.mutation<
            ApiResponse<ConfigureAssetFormType>,
            ConfigureAssetFormType
        >({
            query: (id) => ({
                url: `/`,
                method: 'DELETE',
                id,
            }),
        }),
    }),
});

export const {
    useGetAllAssetsQuery,
    useCreateAssetMutation,
    useUpdateAssetMutation,
    useDeleteSingleAssetMutation,
    useAddAnAssetMutation,
} = facilityOwnerAssetApiSlice;
