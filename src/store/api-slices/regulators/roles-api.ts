import { axiosBaseQuery } from '@/lib/api';
import {
    ApiResponse,
    ApiResponseWithPagination,
    FacilityUserRole,
} from '@/types/types';
import { createApi } from '@reduxjs/toolkit/query/react';

export const regulatorRolesApiSlice = createApi({
    reducerPath: 'regulatorRolesApi',
    baseQuery: axiosBaseQuery({ baseUrl: '/api/regulators/management/roles' }),
    tagTypes: ['roles'],
    endpoints: (build) => ({
        createRegulatorsRole: build.mutation<
            ApiResponse<FacilityUserRole>,
            { role: Omit<FacilityUserRole, 'id' | 'createdAt'> }
        >({
            query: (data) => ({
                url: '',
                method: 'POST',
                data,
            }),
        }),
        getRegulatorsRoles: build.query<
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
        updateRegulatorsRole: build.mutation<
            ApiResponse<FacilityUserRole>,
            { role: FacilityUserRole }
        >({
            query: (data) => ({
                url: '',
                method: 'PUT',
                data,
            }),
        }),
        deleteRegulatorsRole: build.mutation<ApiResponse, { roleId: string }>({
            query: (data) => ({
                url: '',
                method: 'DELETE',
                data,
            }),
        }),
    }),
});

export const {
    useDeleteRegulatorsRoleMutation,
    useGetRegulatorsRolesQuery,
    useCreateRegulatorsRoleMutation,
    useUpdateRegulatorsRoleMutation,
} = regulatorRolesApiSlice;
