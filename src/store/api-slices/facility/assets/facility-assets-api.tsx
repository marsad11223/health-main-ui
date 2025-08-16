import { FacilityAssetTypes } from '@/app/(main)/facility/[facilityId]/management/assets/(layout)/_components/assets-table';
import { axiosBaseQuery } from '@/lib/api';
import { ConfigureAssetFormType } from '@/lib/constants/schema';
import { ApiFilterQuery, ApiResponse } from '@/types/types';
import { createApi } from '@reduxjs/toolkit/query/react';

export const facilityAssetApiSlice = createApi({
    reducerPath: 'facility-asset-api',
    baseQuery: axiosBaseQuery({
        baseUrl: '/api/facility/management/assets',
    }),
    tagTypes: ['assets'],
    endpoints: (builder) => ({
        getAllFacilityAssetsData: builder.query<
            ApiResponse<FacilityAssetTypes[]>,
            {
                id?: string;
                page?: number;
                limit?: number;
                search?: string;
                filters?: ApiFilterQuery<FacilityAssetTypes>;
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
    useGetAllFacilityAssetsDataQuery,
    useCreateAssetMutation,
    useUpdateAssetMutation,
    useDeleteSingleAssetMutation,
    useAddAnAssetMutation,
} = facilityAssetApiSlice;
