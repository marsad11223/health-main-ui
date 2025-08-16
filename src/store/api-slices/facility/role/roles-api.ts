import { axiosBaseQuery } from '@/lib/api';
import {
    ApiResponse,
    ApiResponseWithPagination,
    FacilityUserRole,
} from '@/types/types';
import { createApi } from '@reduxjs/toolkit/query/react';

export const facilityRolesApiSlice = createApi({
    reducerPath: 'facilityRolesApi',
    baseQuery: axiosBaseQuery({ baseUrl: '/api' }),
    tagTypes: ['roles'],
    endpoints: (build) => ({
        createFacilityRole: build.mutation<
            ApiResponse<FacilityUserRole>,
            { role: Omit<FacilityUserRole, 'id' | 'createdAt'> }
        >({
            query: (data) => ({
                url: `/facility/management/roles`,
                method: 'POST',
                data,
            }),
        }),
        getFacilityRoles: build.query<
            ApiResponseWithPagination<FacilityUserRole>,
            { facilityId: string; page: number; limit: number; search?: string }
        >({
            query: (data) => ({
                url: `/facility/management/roles`,
                params: {
                    facilityId: data.facilityId,
                    page: data.page,
                    limit: data.limit,
                    search: data.search,
                },
            }),
            providesTags: ['roles'],
        }),
        updateFacilityRole: build.mutation<
            ApiResponse<FacilityUserRole>,
            { role: FacilityUserRole }
        >({
            query: (data) => ({
                url: `/facility/management/roles`,
                method: 'PUT',
                data,
            }),
        }),
        deleteFacilityRole: build.mutation<ApiResponse, { roleId: string }>({
            query: (data) => ({
                url: `/facility/management/roles`,
                method: 'DELETE',
                data,
            }),
        }),
    }),
});

export const {
    useDeleteFacilityRoleMutation,
    useGetFacilityRolesQuery,
    useCreateFacilityRoleMutation,
    useUpdateFacilityRoleMutation,
} = facilityRolesApiSlice;
