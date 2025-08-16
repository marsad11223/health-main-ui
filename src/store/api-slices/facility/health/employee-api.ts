import {
    ApiResponse,
    ApiResponseWithPagination,
    FacilityEmployee,
    EmployeeDetails,
    ApiFilterQuery,
} from '@/types/types';
import { createApi } from '@reduxjs/toolkit/query/react';
import { axiosBaseQuery } from '@/lib/api';

export const facilityEmployeeApiSlice = createApi({
    reducerPath: 'facilityEmployeeApi',
    baseQuery: axiosBaseQuery({ baseUrl: '/api' }),
    tagTypes: ['employee'],
    endpoints: (build) => ({
        createFacilityEmployee: build.mutation<
            ApiResponse<EmployeeDetails>,
            { Employee: Omit<EmployeeDetails, 'licenseNumber' | 'idNumber'> }
        >({
            query: (data) => ({
                url: `/facility/management/employee`,
                method: 'POST',
                data,
            }),
        }),
        getFacilityEmployee: build.query<
            ApiResponseWithPagination<FacilityEmployee>,
            {
                page: number;
                limit: number;
                search?: string;
                filters?: ApiFilterQuery<FacilityEmployee>;
            }
        >({
            query: (data) => ({
                url: `/facility/management/employee`,
                params: {
                    page: data.page,
                    limit: data.limit,
                    search: data.search,
                    filters: data.filters,
                },
            }),
        }),
        getFacilityRMA: build.query<
            ApiResponseWithPagination<FacilityEmployee>,
            {
                page: number;
                limit: number;
                search?: string;
                filters?: ApiFilterQuery<FacilityEmployee>;
            }
        >({
            query: (data) => ({
                url: `/facility-owner/management/assets/rma`,
                params: {
                    page: data.page,
                    limit: data.limit,
                    search: data.search,
                    filters: data.filters,
                },
            }),
        }),
        getFacilityEmployeeDetails: build.query<
            ApiResponseWithPagination<EmployeeDetails>,
            { idNumber: string }
        >({
            query: (data) => ({
                url: `/facility/management/employee`,
                method: 'GET',
                params: {
                    idNumber: data.idNumber,
                },
            }),
        }),
        updateFacilityEmployee: build.mutation<
            ApiResponse<EmployeeDetails>,
            { Employee: EmployeeDetails }
        >({
            query: (data) => ({
                url: `/facility/management/employee`,
                method: 'PUT',
                data,
            }),
        }),
        deleteFacilityEmployee: build.mutation<
            ApiResponse,
            { idNumber: string }
        >({
            query: (data) => ({
                url: `/facility/management/employee`,
                method: 'DELETE',
                data,
            }),
        }),
    }),
});

export const {
    useGetFacilityEmployeeQuery,
    useGetFacilityRMAQuery,
    useGetFacilityEmployeeDetailsQuery,
    useCreateFacilityEmployeeMutation,
    useDeleteFacilityEmployeeMutation,
    useUpdateFacilityEmployeeMutation,
} = facilityEmployeeApiSlice;
