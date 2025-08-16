import {
    ApiResponseWithPagination,
    ApiFilterQuery,
    HealthFacilities,
    ApiResponse,
    EmployeeDetails,
} from '@/types/types';
import { createApi } from '@reduxjs/toolkit/query/react';
import { axiosBaseQuery } from '@/lib/api';

export const professionalsApiSlice = createApi({
    reducerPath: 'professionalsApiSlice',
    baseQuery: axiosBaseQuery({ baseUrl: '/api' }),
    tagTypes: ['employee'],
    endpoints: (build) => ({
        gethealthFacilities: build.query<
            ApiResponseWithPagination<HealthFacilities>,
            {
                page: string;
                limit: number;
                search?: string;
                filters?: ApiFilterQuery<HealthFacilities>;
            }
        >({
            query: (data) => ({
                url: `/regulators/license/health`,
                params: {
                    page: data.page,
                    limit: data.limit,
                    search: data.search,
                    filters: data.filters,
                },
            }),
        }),

        //
        createHealthProfessionals: build.mutation<
            ApiResponse<EmployeeDetails>,
            { Employee: Omit<EmployeeDetails, 'licenseNumber' | 'idNumber'> }
        >({
            query: (data) => ({
                url: `/facility/management/employee`,
                method: 'POST',
                data,
            }),
        }),
        getHealthProfessionalsDetails: build.query<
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
        updateHealthProfessionals: build.mutation<
            ApiResponse<EmployeeDetails>,
            { Employee: EmployeeDetails }
        >({
            query: (data) => ({
                url: `/facility/management/employee`,
                method: 'PUT',
                data,
            }),
        }),
    }),
});

export const {
    useGethealthFacilitiesQuery,
    useCreateHealthProfessionalsMutation,
    useGetHealthProfessionalsDetailsQuery,
    useUpdateHealthProfessionalsMutation,
} = professionalsApiSlice;
