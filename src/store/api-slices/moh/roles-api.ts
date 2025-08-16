import { axiosBaseQuery } from '@/lib/api';
import {
    ApiResponse,
    ApiResponseWithPagination,
    FacilityUserRole,
} from '@/types/types';
import { createApi } from '@reduxjs/toolkit/query/react';

export const mohRolesApiSlice = createApi({
    reducerPath: 'mohRolesApi',
    baseQuery: axiosBaseQuery({ baseUrl: '/api/moh/management/roles' }),
    tagTypes: ['roles'],
    endpoints: (build) => ({
        createMohRole: build.mutation<
            ApiResponse<FacilityUserRole>,
            { role: Omit<FacilityUserRole, 'id' | 'createdAt'> }
        >({
            query: (data) => ({
                url: '',
                method: 'POST',
                data,
            }),
        }),
        getMohRoles: build.query<
            ApiResponseWithPagination<FacilityUserRole>,
            { mohId: string; page: number; limit: number; search?: string }
        >({
            query: (data) => ({
                url: '',
                params: {
                    facilityId: data.mohId,
                    page: data.page,
                    limit: data.limit,
                    search: data.search,
                },
            }),
            providesTags: ['roles'],
        }),
        updateMohRole: build.mutation<
            ApiResponse<FacilityUserRole>,
            { role: FacilityUserRole }
        >({
            query: (data) => ({
                url: '',
                method: 'PUT',
                data,
            }),
        }),
        deleteMohRole: build.mutation<ApiResponse, { roleId: string }>({
            query: (data) => ({
                url: '',
                method: 'DELETE',
                data,
            }),
        }),
    }),
});

export const {
    useDeleteMohRoleMutation,
    useGetMohRolesQuery,
    useCreateMohRoleMutation,
    useUpdateMohRoleMutation,
} = mohRolesApiSlice;
