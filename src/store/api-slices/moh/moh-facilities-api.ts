import { FacilityEmployee } from '@/components/features/moh/moh-facilities-employees-table';
import { Facility } from '@/components/features/moh/moh-facilities-table';
import { axiosBaseQuery } from '@/lib/api';
import {
    ApiFilterQuery,
    ApiResponse,
    ApiResponseWithPagination,
    FacilityUserRole,
} from '@/types/types';
import { createApi } from '@reduxjs/toolkit/query/react';

export const mohFacilitiesApiSlice = createApi({
    reducerPath: 'moh-facilities-api',
    baseQuery: axiosBaseQuery({ baseUrl: '/api/moh/facilities' }),
    tagTypes: ['moh-facilities', 'moh-employees'],
    endpoints: (build) => ({
        createMOHFacility: build.mutation<ApiResponse<Facility>, any>({
            query: (data) => ({
                url: `/`,
                method: 'POST',
                data,
            }),
            invalidatesTags: [{ type: 'moh-facilities', id: 'moh-facilities' }],
        }),
        getMOHFacilities: build.query<
            ApiResponseWithPagination<Facility>,
            {
                page?: string;
                limit?: number;
                search?: string;
                filters?: ApiFilterQuery<Facility>;
            }
        >({
            query: (params) => ({
                url: `/`,
                params,
            }),
            providesTags: (results) =>
                results?.data
                    ? [
                          ...results.data.map(
                              (item) =>
                                  ({
                                      type: 'moh-facilities',
                                      id: `moh-facility-${item.id}`,
                                  }) as any,
                          ),
                          { type: 'moh-facilities', id: 'moh-facilities' },
                      ]
                    : [{ type: 'moh-facilities', id: 'moh-facilities' }],
        }),
        getMOHFacility: build.query<
            ApiResponse<Facility>,
            { facilityId: number }
        >({
            query: (params) => ({
                url: `/${params.facilityId}`,
            }),
            providesTags: (_results, _args, params) => [
                {
                    type: 'moh-facilities',
                    id: `moh-facility-${params.facilityId}`,
                },
            ],
        }),

        updateMOHFacility: build.mutation<
            ApiResponse<FacilityUserRole>,
            { facilityId: number }
        >({
            query: (data) => ({
                url: `/${data.facilityId}`,
                method: 'PUT',
                data,
            }),
            invalidatesTags: ['moh-facilities'],
        }),
        deleteMOHFacility: build.mutation<ApiResponse, { facilityId: number }>({
            query: (data) => ({
                url: `/${data.facilityId}`,
                method: 'DELETE',
            }),
            invalidatesTags: ['moh-facilities'],
        }),
        getMOHEmployees: build.query<
            ApiResponseWithPagination<FacilityEmployee>,
            {
                facilityId: number;
                page?: number;
                limit?: number;
                search?: string;
                filters?: ApiFilterQuery<FacilityEmployee>;
            }
        >({
            query: (params) => ({
                url: `/${params.facilityId}/employees`,
                params: {
                    page: params.page,
                    limit: params.limit,
                    search: params.search,
                    filters: params.filters,
                },
            }),
            providesTags: (results) =>
                results?.data
                    ? [
                          ...results.data.map(
                              (item) =>
                                  ({
                                      type: 'moh-employees',
                                      id: `moh-employee-${item.id}`,
                                  }) as any,
                          ),
                          { type: 'moh-employees', id: 'moh-employees' },
                      ]
                    : [{ type: 'moh-employees', id: 'moh-employees' }],
        }),
        getMOHEmployee: build.query<
            ApiResponse<FacilityEmployee>,
            { facilityId: number; employeeId: number }
        >({
            query: (params) => ({
                url: `/${params.facilityId}/employees/${params.employeeId}`,
            }),
            providesTags: (_results, _args, params) => [
                {
                    type: 'moh-employees',
                    id: `moh-employee-${params.employeeId}`,
                },
            ],
        }),

        updateMOHEmployee: build.mutation<
            ApiResponse<FacilityEmployee>,
            Partial<FacilityEmployee>
        >({
            query: (data) => ({
                url: `/facility/management/roles`,
                method: 'PUT',
                data,
            }),
            invalidatesTags: ['moh-employees'],
        }),
        deleteMOHEmployee: build.mutation<
            ApiResponse,
            { facilityId: number; employeeId: number }
        >({
            query: (data) => ({
                url: `/facility/management/roles`,
                method: 'DELETE',
                data,
            }),
            invalidatesTags: ['moh-employees'],
        }),
    }),
});

export const {
    useCreateMOHFacilityMutation,
    useGetMOHFacilitiesQuery,
    useGetMOHFacilityQuery,
    useUpdateMOHFacilityMutation,
    useDeleteMOHFacilityMutation,

    useGetMOHEmployeesQuery,
    useGetMOHEmployeeQuery,
    useUpdateMOHEmployeeMutation,
    useDeleteMOHEmployeeMutation,
} = mohFacilitiesApiSlice;
