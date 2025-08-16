import { axiosBaseQuery } from '@/lib/api';
import {
    ApiResponse,
    ApiResponseWithPagination,
    FacilityUser,
} from '@/types/types';
import { createApi } from '@reduxjs/toolkit/query/react';

export const facilityUsersApiSlice = createApi({
    reducerPath: 'facilityUsersApi',
    baseQuery: axiosBaseQuery({ baseUrl: '/api' }),
    tagTypes: ['users'],
    endpoints: (build) => ({
        createFacilityUser: build.mutation<
            ApiResponse<FacilityUser>,
            { user: Omit<FacilityUser, 'id' | 'createdAt'> }
        >({
            query: (data) => ({
                url: `/facility/management/users`,
                method: 'POST',
                data,
            }),
        }),
        getFacilityUsers: build.query<
            ApiResponseWithPagination<FacilityUser>,
            { facilityId: string; page: number; limit: number; search?: string }
        >({
            query: (data) => ({
                url: `/facility/management/users`,
                params: {
                    facilityId: data.facilityId,
                    page: data.page,
                    limit: data.limit,
                    search: data.search,
                },
            }),
            providesTags: ['users'],
        }),
        updateFacilityUser: build.mutation<
            ApiResponse<FacilityUser>,
            { user: FacilityUser }
        >({
            query: (data) => ({
                url: `/facility/management/users`,
                method: 'PUT',
                data,
                headers: {
                    'Content-Type': 'application/json',
                },
            }),
        }),
        deleteFacilityUser: build.mutation<
            ApiResponse<null>,
            { userId: string }
        >({
            query: (data) => ({
                url: `/facility/management/users`,
                method: 'DELETE',
                data,
            }),
        }),
        blockFacilityUser: build.mutation<
            ApiResponse<FacilityUser>,
            { userId: string }
        >({
            query: (data) => ({
                url: `/facility/management/users`,
                method: 'POST',
                data,
                params: { block: true },
            }),
        }),
    }),
});

export const {
    useGetFacilityUsersQuery,
    useCreateFacilityUserMutation,
    useUpdateFacilityUserMutation,
    useDeleteFacilityUserMutation,
    useBlockFacilityUserMutation,
} = facilityUsersApiSlice;
