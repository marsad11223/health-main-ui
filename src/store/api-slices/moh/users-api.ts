import { axiosBaseQuery } from '@/lib/api';
import {
    ApiResponse,
    ApiResponseWithPagination,
    FacilityUser,
} from '@/types/types';
import { createApi } from '@reduxjs/toolkit/query/react';

export const mohUsersApiSlice = createApi({
    reducerPath: 'mohUsersApi',
    baseQuery: axiosBaseQuery({ baseUrl: '/api/moh/management/users' }),
    tagTypes: ['users'],
    endpoints: (build) => ({
        createMohUser: build.mutation<
            ApiResponse<FacilityUser>,
            { user: Omit<FacilityUser, 'id' | 'createdAt'> }
        >({
            query: (data) => ({
                url: '',
                method: 'POST',
                data,
            }),
        }),
        getMohUsers: build.query<
            ApiResponseWithPagination<FacilityUser>,
            { mohId: string; page: number; limit: number; search?: string }
        >({
            query: (data) => ({
                url: '',
                method: 'GET',
                params: {
                    facilityId: data.mohId,
                    page: data.page,
                    limit: data.limit,
                    search: data.search,
                },
            }),
            providesTags: ['users'],
        }),
        updateMohUser: build.mutation<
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
        deleteMohUser: build.mutation<ApiResponse<null>, { userId: string }>({
            query: (data) => ({
                url: '',
                method: 'DELETE',
                data,
            }),
        }),
        blockMohUser: build.mutation<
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
    useGetMohUsersQuery,
    useCreateMohUserMutation,
    useUpdateMohUserMutation,
    useDeleteMohUserMutation,
    useBlockMohUserMutation,
} = mohUsersApiSlice;
