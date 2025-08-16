import { Asset } from '@/components/features/facility/health/asset/asset-schemas';
import { axiosBaseQuery } from '@/lib/api';
import {
    ApiFilterQuery,
    ApiResponse,
    ApiResponseWithPagination,
} from '@/types/types';
import { createApi } from '@reduxjs/toolkit/query/react';

export const facilityOwnerAssetsApiSlice = createApi({
    reducerPath: 'facility-owner-assets-api',
    baseQuery: axiosBaseQuery({
        baseUrl: '/api/facility-owner/management/health/assets',
    }),
    tagTypes: ['assets'],
    endpoints: (builder) => ({
        getAssets: builder.query<
            ApiResponseWithPagination<Asset>,
            {
                page?: number;
                limit?: number;
                search?: string;
                filters?: ApiFilterQuery<Asset>;
            }
        >({
            query: (params) => ({ url: `/`, params }),
            providesTags: [{ id: 'assets', type: 'assets' }],
        }),
        updateAsset: builder.mutation<ApiResponse<Asset>, Asset>({
            query: (data) => ({
                url: `/${data.id}`,
                method: 'PUT',
                data,
            }),
            invalidatesTags: ['assets'],
        }),
        createAsset: builder.mutation<ApiResponse<Asset>, Asset>({
            query: (data) => ({
                url: `/`,
                method: 'POST',
                data,
            }),
            invalidatesTags: ['assets'],
        }),
        deleteAsset: builder.mutation<ApiResponse<Asset>, number>({
            query: (id) => ({
                url: `/${id}`,
                method: 'DELETE',
            }),
            invalidatesTags: ['assets'],
        }),
    }),
});

export const {
    useGetAssetsQuery,
    useCreateAssetMutation,
    useUpdateAssetMutation,
    useDeleteAssetMutation,
} = facilityOwnerAssetsApiSlice;
