import { axiosBaseQuery } from '@/lib/api';
import {
    ApiResponse,
    ApiResponseWithPagination,
    FacilityUser,
} from '@/types/types';
import { createApi } from '@reduxjs/toolkit/query/react';

export const facilityOwnerUsersApiSlice = createApi({
    reducerPath: 'facilityOwnerUsersApi',
    baseQuery: axiosBaseQuery({
        baseUrl: '/api/facility-owner/management/users',
    }),
    tagTypes: ['users'],
    endpoints: (build) => ({
        createFacilityOwnerUser: build.mutation<
            ApiResponse<FacilityUser>,
            { user: Omit<FacilityUser, 'id' | 'createdAt'> }
        >({
            query: (data) => ({
                url: '',
                method: 'POST',
                data,
            }),
        }),
        getFacilityOwnerUsers: build.query<
            ApiResponseWithPagination<FacilityUser>,
            { facilityId: string; page: number; limit: number; search?: string }
        >({
            query: (data) => ({
                url: '',
                params: {
                    facilityId: data.facilityId,
                    page: data.page,
                    limit: data.limit,
                    search: data.search,
                },
            }),
            providesTags: ['users'],
        }),
        updateFacilityOwnerUser: build.mutation<
            ApiResponse<FacilityUser>,
            { user: FacilityUser }
        >({
            query: (data) => ({
                url: '',
                method: 'PUT',
                data,
                headers: {
                    'Content-Type': 'application/json',
                },
            }),
        }),
        deleteFacilityOwnerUser: build.mutation<
            ApiResponse<null>,
            { userId: string }
        >({
            query: (data) => ({
                url: '',
                method: 'DELETE',
                data,
            }),
        }),
        blockFacilityOwnerUser: build.mutation<
            ApiResponse<FacilityUser>,
            { userId: string }
        >({
            query: (data) => ({
                url: '',
                method: 'POST',
                data,
                params: { block: true },
            }),
        }),
    }),
});

export const {
    useGetFacilityOwnerUsersQuery,
    useCreateFacilityOwnerUserMutation,
    useUpdateFacilityOwnerUserMutation,
    useDeleteFacilityOwnerUserMutation,
    useBlockFacilityOwnerUserMutation,
} = facilityOwnerUsersApiSlice;
