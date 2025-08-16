import {
    ApiResponse,
    ApiResponseWithPagination,
    FacilityEmployee,
    EmployeeDetails,
    ApiFilterQuery,
    AffiliationRecord,
} from '@/types/types';
import { createApi } from '@reduxjs/toolkit/query/react';
import { axiosBaseQuery } from '@/lib/api';
import { OwnerEmployeeAssetsSchema } from '@/lib/constants/schema';

export const facilityOwnerEmployeeApiSlice = createApi({
    reducerPath: 'facilityOwnerEmployeeApi',
    baseQuery: axiosBaseQuery({ baseUrl: '/api' }),
    tagTypes: ['employee'],
    endpoints: (build) => ({
        verifyFacilityOwner: build.mutation<
            ApiResponse<EmployeeDetails>,
            { Employee: Omit<EmployeeDetails, 'licenseNumber' | 'idNumber'> }
        >({
            query: (data) => ({
                url: `/facility-owner/management/health/employee/verify`,
                method: 'POST',
                data,
            }),
        }),

        createFacilityOwnerProfessional: build.mutation<
            ApiResponse<OwnerEmployeeAssetsSchema>,
            OwnerEmployeeAssetsSchema
        >({
            query: (data) => ({
                url: `/facility-owner/management/health/employee`,
                method: 'POST',
                data,
            }),
        }),
        getFacilityOwnerEmployee: build.query<
            ApiResponseWithPagination<FacilityEmployee>,
            {
                page: number;
                limit: number;
                search?: string;
                filters?: ApiFilterQuery<FacilityEmployee>;
            }
        >({
            query: (data) => ({
                url: `/facility-owner/management/health/employee`,
                params: {
                    page: data.page,
                    limit: data.limit,
                    search: data.search,
                    filters: data.filters,
                },
            }),
        }),
        getFacilityOwnerEmployeeDetails: build.query<
            ApiResponseWithPagination<EmployeeDetails>,
            { idNumber: string }
        >({
            query: (data) => ({
                url: `/facility-owner/management/health/employee`,
                method: 'GET',
                params: {
                    idNumber: data.idNumber,
                },
            }),
        }),
        updateFacilityOwnerEmployee: build.mutation<
            ApiResponse<EmployeeDetails>,
            EmployeeDetails
        >({
            query: (data) => ({
                url: `/facility/management/employee`,
                method: 'PUT',
                data,
            }),
        }),
        deleteFacilityOwnerEmployee: build.mutation<
            ApiResponse,
            { idNumber: string }
        >({
            query: (data) => ({
                url: `/facility/management/employee`,
                method: 'DELETE',
                data,
            }),
        }),
        getFacilityOwnerAffiliationRecord: build.query<
            ApiResponseWithPagination<AffiliationRecord>,
            {
                page: number;
                limit: number;
                search?: string;
                filters?: ApiFilterQuery<AffiliationRecord>;
            }
        >({
            query: (data) => ({
                url: `/facility-owner/management/health/affiliation`,
                params: {
                    page: data.page,
                    limit: data.limit,
                    search: data.search,
                    filters: data.filters,
                },
            }),
        }),
    }),
});

export const {
    useCreateFacilityOwnerProfessionalMutation,
    useGetFacilityOwnerEmployeeQuery,
    useGetFacilityOwnerEmployeeDetailsQuery,
    useVerifyFacilityOwnerMutation,
    useDeleteFacilityOwnerEmployeeMutation,
    useUpdateFacilityOwnerEmployeeMutation,
    useGetFacilityOwnerAffiliationRecordQuery,
} = facilityOwnerEmployeeApiSlice;
