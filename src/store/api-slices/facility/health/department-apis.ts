import { axiosBaseQuery } from '@/lib/api';
import {
    ApiFilterQuery,
    ApiResponse,
    ApiResponseWithPagination,
    FacilityDepartments,
} from '@/types/types';
import { createApi } from '@reduxjs/toolkit/query/react';

export const facilityDepartmentApiSlice = createApi({
    reducerPath: 'faciityDepartmentsApiSlice',
    baseQuery: axiosBaseQuery({
        baseUrl: '/api',
    }),
    tagTypes: ['departmentsData'],
    endpoints: (builder) => ({
        // get
        getDepartmentsData: builder.query<
            ApiResponseWithPagination<FacilityDepartments>,
            {
                page?: number;
                limit?: number;
                search?: string;
                filters?: ApiFilterQuery<FacilityDepartments>;
            }
        >({
            query: (params) => ({
                url: `/facility/management/departments`,
                params,
            }),
        }),

        // post
        createDepartments: builder.mutation<
            ApiResponse<FacilityDepartments>,
            FacilityDepartments // TODO: check agina
        >({
            query: (data) => ({
                url: `/facility/management/departments`,
                method: 'POST',
                data,
            }),
        }),

        // put
        updateDepartments: builder.mutation<
            ApiResponse<FacilityDepartments>,
            FacilityDepartments // TODO: check agina
        >({
            query: (data) => ({
                url: `/facility/management/departments`,
                method: 'PUT',
                data,
            }),
        }),

        // delete
        deleteDepartment: builder.mutation<ApiResponse, { idNumber: string }>({
            query: (data) => ({
                url: `/facility/management/employee`,
                method: 'DELETE',
                data,
            }),
        }),
    }),
});

export const {
    useGetDepartmentsDataQuery,
    useCreateDepartmentsMutation,
    useUpdateDepartmentsMutation,
    useDeleteDepartmentMutation,
} = facilityDepartmentApiSlice;
