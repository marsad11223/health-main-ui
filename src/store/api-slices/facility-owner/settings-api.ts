import { axiosBaseQuery } from '@/lib/api';
import {
    ApiResponse,
    ApiResponseWithPagination,
    FacilityOwnersSettings,
} from '@/types/types';
import { createApi } from '@reduxjs/toolkit/query/react';

export const facilityOwnersSettingsApiSlice = createApi({
    reducerPath: 'facilityOwnerSettingsApi',
    baseQuery: axiosBaseQuery({
        baseUrl: '/api/facility-owner/settings',
    }),
    tagTypes: ['settings'],
    endpoints: (build) => ({
        createCluster: build.mutation<
            ApiResponse<FacilityOwnersSettings>,
            { role: FacilityOwnersSettings }
        >({
            query: (data) => ({
                url: '/clusters',
                method: 'POST',
                data,
            }),
        }),
        getClusters: build.query<
            ApiResponseWithPagination<FacilityOwnersSettings>,
            { id?: string; page: number; limit: number; search?: string }
        >({
            query: (data) => ({
                url: '/clusters',
                params: {
                    id: data.id,
                    page: data.page,
                    limit: data.limit,
                    search: data.search,
                },
            }),
        }),
        getAssets: build.query<
            ApiResponseWithPagination<FacilityOwnersSettings>,
            { id?: string; page: number; limit: number; search?: string }
        >({
            query: (data) => ({
                url: '/assets',
                params: {
                    id: data.id,
                    page: data.page,
                    limit: data.limit,
                    search: data.search,
                },
            }),
        }),
        updateCluster: build.mutation<
            ApiResponse<FacilityOwnersSettings>,
            { role: FacilityOwnersSettings }
        >({
            query: (data) => ({
                url: '/clusters',
                method: 'PUT',
                data,
            }),
        }),
        deleteCluster: build.mutation<ApiResponse, { id: string }>({
            query: (data) => ({
                url: '/clusters',
                method: 'DELETE',
                data,
            }),
        }),
        deleteAsset: build.mutation<ApiResponse, { id: string }>({
            query: (data) => ({
                url: '/assets',
                method: 'DELETE',
                data,
            }),
        }),
    }),
});

export const {
    useDeleteClusterMutation,
    useGetClustersQuery,
    useGetAssetsQuery,
    useDeleteAssetMutation,
    useCreateClusterMutation,
    useUpdateClusterMutation,
} = facilityOwnersSettingsApiSlice;
