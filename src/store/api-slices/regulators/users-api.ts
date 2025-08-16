import { axiosBaseQuery } from '@/lib/api';
import {
    ApiResponse,
    ApiResponseWithPagination,
    FacilityUser,
} from '@/types/types';
import { createApi } from '@reduxjs/toolkit/query/react';

export const regulatorUsersApiSlice = createApi({
    reducerPath: 'regulatorUsersApi',
    baseQuery: axiosBaseQuery({ baseUrl: '/api/regulators/management/users' }),
    tagTypes: ['users'],
    endpoints: (build) => ({
        createRegulatorUser: build.mutation<
            ApiResponse<FacilityUser>,
            { user: Omit<FacilityUser, 'id' | 'createdAt'> }
        >({
            query: (data) => ({
                url: '',
                method: 'POST',
                data,
            }),
        }),
        getRegulatorUsers: build.query<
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
        updateRegulatorUser: build.mutation<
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
        deleteRegulatorUser: build.mutation<
            ApiResponse<null>,
            { userId: string }
        >({
            query: (data) => ({
                url: '',
                method: 'DELETE',
                data,
            }),
        }),
        blockRegulatorUser: build.mutation<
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
    useGetRegulatorUsersQuery,
    useCreateRegulatorUserMutation,
    useUpdateRegulatorUserMutation,
    useDeleteRegulatorUserMutation,
    useBlockRegulatorUserMutation,
} = regulatorUsersApiSlice;
