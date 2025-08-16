import { axiosBaseQuery } from '@/lib/api';
import {
    ApiResponse,
    ApiResponseWithPagination,
    FacilityUserRole,
} from '@/types/types';
import { createApi } from '@reduxjs/toolkit/query/react';

export const facilityOwnerRolesApiSlice = createApi({
    reducerPath: 'facilityOwnerRolesApi',
    baseQuery: axiosBaseQuery({
        baseUrl: '/api/facility-owner/management/roles',
    }),
    tagTypes: ['roles'],
    endpoints: (build) => ({
        createFacilityOwnerRole: build.mutation<
            ApiResponse<FacilityUserRole>,
            { role: Omit<FacilityUserRole, 'id' | 'createdAt'> }
        >({
            query: (data) => ({
                url: '',
                method: 'POST',
                data,
            }),
        }),
        getFacilityOwnerRoles: build.query<
            ApiResponseWithPagination<FacilityUserRole>,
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
            providesTags: ['roles'],
        }),
        updateFacilityOwnerRole: build.mutation<
            ApiResponse<FacilityUserRole>,
            { role: FacilityUserRole }
        >({
            query: (data) => ({
                url: '',
                method: 'PUT',
                data,
            }),
        }),
        deleteFacilityOwnerRole: build.mutation<
            ApiResponse,
            { roleId: string }
        >({
            query: (data) => ({
                url: '',
                method: 'DELETE',
                data,
            }),
        }),
    }),
});

export const {
    useDeleteFacilityOwnerRoleMutation,
    useGetFacilityOwnerRolesQuery,
    useCreateFacilityOwnerRoleMutation,
    useUpdateFacilityOwnerRoleMutation,
} = facilityOwnerRolesApiSlice;
