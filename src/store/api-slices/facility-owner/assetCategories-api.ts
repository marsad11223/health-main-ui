import { axiosBaseQuery } from '@/lib/api';
import {
    ApiResponse,
    ApiResponseWithPagination,
    AssetCategory,
} from '@/types/types';
import { createApi } from '@reduxjs/toolkit/query/react';

export const facilityOwnersAssetCategoriesApiSlice = createApi({
    reducerPath: 'facilityOwnersAssetCategoriesApi',
    baseQuery: axiosBaseQuery({
        baseUrl: '/api/facility-owner/management/assets/', // ✅ leading slash added
    }),
    tagTypes: ['assetCategories'],
    endpoints: (build) => ({
        // Create asset category
        createAssetCategory: build.mutation<
            ApiResponse<AssetCategory>,
            Partial<AssetCategory>
        >({
            query: (data) => ({
                url: 'categories',
                method: 'POST',
                data,
            }),
            invalidatesTags: ['assetCategories'],
        }),

        // Get all or single asset category (with filters support)
        getAssetCategories: build.query<
            ApiResponseWithPagination<AssetCategory>,
            {
                id?: string;
                page: number;
                limit: number;
                search?: string;
                filters?: Record<string, string | string[]>;
            }
        >({
            query: ({ id, page, limit, search, filters }) => ({
                url: 'categories',
                params: {
                    id,
                    page,
                    limit,
                    search,
                    ...(filters || {}),
                },
            }),
            providesTags: ['assetCategories'],
        }),

        // Update asset category
        updateAssetCategory: build.mutation<
            ApiResponse<AssetCategory>,
            Partial<AssetCategory>
        >({
            query: (data) => ({
                url: 'categories',
                method: 'PUT',
                data,
            }),
            invalidatesTags: ['assetCategories'],
        }),

        // Delete asset category
        deleteAssetCategory: build.mutation<ApiResponse, { id: string }>({
            query: (data) => ({
                url: 'categories',
                method: 'DELETE',
                data,
            }),
            invalidatesTags: ['assetCategories'],
        }),

        // Example for /facility-owner/management/assets/xyz
        getXYZAsset: build.query<ApiResponse<any>, void>({
            query: () => ({
                url: 'xyz',
            }),
        }),
    }),
});

export const {
    useCreateAssetCategoryMutation,
    useGetAssetCategoriesQuery,
    useUpdateAssetCategoryMutation,
    useDeleteAssetCategoryMutation,
    useGetXYZAssetQuery,
} = facilityOwnersAssetCategoriesApiSlice;
